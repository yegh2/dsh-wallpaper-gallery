/**
 * Host half of the wallpaper gallery.
 *
 * It discovers local Wallpaper Engine projects, serves their files to the
 * authenticated DSH page, and stores the small set of user preferences in
 * DSH's plugin-data area. No wallpaper content leaves this machine.
 */
import { createReadStream } from 'node:fs'
import { mkdir, readFile, realpath, stat, writeFile } from 'node:fs/promises'
import { randomBytes, timingSafeEqual } from 'node:crypto'
import { homedir } from 'node:os'
import path from 'node:path'
import { pipeline } from 'node:stream/promises'
import { fileURLToPath } from 'node:url'
import { scanWallpapers } from './wallpapers.js'

export const inject = ['webServer']

const ROUTE = '/dsh-wallpaper-gallery'
const API_PATH = `${ROUTE}/api`
const MEDIA_PATH = `${ROUTE}/media`
const PREVIEW_PATH = `${ROUTE}/preview`
const PROJECT_PATH = `${ROUTE}/project`
const VENDOR_PATH = `${ROUTE}/vendor/webwallgl.js`
const VENDOR_FILE = fileURLToPath(new URL('./vendor/webwallgl.js', import.meta.url))
const VENDOR_MIME = 'text/javascript; charset=utf-8'
const DEFAULT_DIM_COLOR = '#04060a'
const DEFAULT_PREFS = Object.freeze({
  enabled: false,
  wallpaperId: null,
  paused: false,
  dim: 40,
  blur: 0,
  dimColor: DEFAULT_DIM_COLOR,
  transparentPanels: false,
  panelTransparency: 60,
})
const PREF_KEYS = new Set(Object.keys(DEFAULT_PREFS))
const MIME = new Map(Object.entries({
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.m4v': 'video/x-m4v',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
  '.wav': 'audio/wav',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.wasm': 'application/wasm',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json',
  '.bin': 'application/octet-stream',
}))

class BadRequest extends Error {}

function stateFile() {
  const home = process.env.DSH_HOME || path.join(homedir(), '.dsh')
  return path.join(home, 'plugins-data', 'dsh-wallpaper-gallery', 'state.json')
}

function mimeFor(file) {
  return MIME.get(path.extname(file).toLowerCase()) || 'application/octet-stream'
}

function clonePrefs(prefs) {
  return { ...prefs }
}

function normalizeColor(value) {
  if (typeof value !== 'string') return undefined
  const text = value.trim()
  if (/^#[0-9a-fA-F]{6}$/.test(text)) return text.toLowerCase()
  if (/^#[0-9a-fA-F]{3}$/.test(text)) {
    return `#${text.slice(1).split('').map(part => part + part).join('')}`.toLowerCase()
  }
  return undefined
}

function normalizeStoredPrefs(raw) {
  const prefs = { ...DEFAULT_PREFS }
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) return prefs
  if (typeof raw.enabled === 'boolean') prefs.enabled = raw.enabled
  if (raw.wallpaperId === null || raw.wallpaperId === '') prefs.wallpaperId = null
  else if (typeof raw.wallpaperId === 'string' && raw.wallpaperId.length <= 200) prefs.wallpaperId = raw.wallpaperId
  if (typeof raw.paused === 'boolean') prefs.paused = raw.paused
  if (typeof raw.dim === 'number' && Number.isFinite(raw.dim)) prefs.dim = Math.round(Math.min(100, Math.max(0, raw.dim)))
  if (typeof raw.blur === 'number' && Number.isFinite(raw.blur)) prefs.blur = Math.round(Math.min(16, Math.max(0, raw.blur)))
  const color = normalizeColor(raw.dimColor)
  if (color !== undefined) prefs.dimColor = color
  if (typeof raw.transparentPanels === 'boolean') prefs.transparentPanels = raw.transparentPanels
  if (typeof raw.panelTransparency === 'number' && Number.isFinite(raw.panelTransparency)) {
    prefs.panelTransparency = Math.round(Math.min(100, Math.max(0, raw.panelTransparency)))
  }
  return prefs
}

function mergePrefs(current, patch) {
  if (patch === null || typeof patch !== 'object' || Array.isArray(patch)) {
    throw new BadRequest('Expected a JSON object of wallpaper preferences')
  }
  for (const key of Object.keys(patch)) {
    if (!PREF_KEYS.has(key)) throw new BadRequest(`Unknown preference: ${key}`)
  }
  const next = { ...current }
  if (Object.hasOwn(patch, 'enabled')) {
    if (typeof patch.enabled !== 'boolean') throw new BadRequest('enabled must be a boolean')
    next.enabled = patch.enabled
  }
  if (Object.hasOwn(patch, 'paused')) {
    if (typeof patch.paused !== 'boolean') throw new BadRequest('paused must be a boolean')
    next.paused = patch.paused
  }
  if (Object.hasOwn(patch, 'wallpaperId')) {
    if (patch.wallpaperId === null || patch.wallpaperId === '') next.wallpaperId = null
    else if (typeof patch.wallpaperId === 'string' && patch.wallpaperId.length <= 200) next.wallpaperId = patch.wallpaperId
    else throw new BadRequest('wallpaperId must be a string or null')
  }
  if (Object.hasOwn(patch, 'dim')) {
    if (typeof patch.dim !== 'number' || !Number.isFinite(patch.dim) || patch.dim < 0 || patch.dim > 100) {
      throw new BadRequest('dim must be a number between 0 and 100')
    }
    next.dim = Math.round(patch.dim)
  }
  if (Object.hasOwn(patch, 'blur')) {
    if (typeof patch.blur !== 'number' || !Number.isFinite(patch.blur) || patch.blur < 0 || patch.blur > 16) {
      throw new BadRequest('blur must be a number between 0 and 16')
    }
    next.blur = Math.round(patch.blur)
  }
  if (Object.hasOwn(patch, 'dimColor')) {
    const color = normalizeColor(patch.dimColor)
    if (color === undefined) throw new BadRequest('dimColor must be a hex color such as #04060a')
    next.dimColor = color
  }
  if (Object.hasOwn(patch, 'transparentPanels')) {
    if (typeof patch.transparentPanels !== 'boolean') throw new BadRequest('transparentPanels must be a boolean')
    next.transparentPanels = patch.transparentPanels
  }
  if (Object.hasOwn(patch, 'panelTransparency')) {
    if (typeof patch.panelTransparency !== 'number' || !Number.isFinite(patch.panelTransparency) || patch.panelTransparency < 0 || patch.panelTransparency > 100) {
      throw new BadRequest('panelTransparency must be a number between 0 and 100')
    }
    next.panelTransparency = Math.round(patch.panelTransparency)
  }
  return next
}

function sendJson(res, status, payload, headOnly = false, extraHeaders = {}) {
  const body = Buffer.from(JSON.stringify(payload), 'utf8')
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': String(body.length),
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...extraHeaders,
  })
  if (headOnly) res.end()
  else res.end(body)
}

function pathnameOf(req) {
  try {
    return new URL(req.url || '/', 'http://127.0.0.1').pathname
  } catch {
    return ''
  }
}

async function readJsonBody(req, limit = 32 * 1024) {
  let size = 0
  const chunks = []
  for await (const chunk of req) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)
    size += buffer.length
    if (size > limit) throw new BadRequest('Request body is too large')
    chunks.push(buffer)
  }
  if (size === 0) throw new BadRequest('Expected a JSON request body')
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'))
  } catch {
    throw new BadRequest('Request body is not valid JSON')
  }
}

async function safeProjectFile(root, rootReal, relativePath) {
  if (typeof relativePath !== 'string' || relativePath === '') return undefined
  const candidate = path.resolve(root, relativePath)
  const relative = path.relative(root, candidate)
  if (relative.startsWith('..') || path.isAbsolute(relative)) return undefined
  try {
    const real = await realpath(candidate)
    const relReal = path.relative(rootReal, real)
    if (relReal.startsWith('..') || path.isAbsolute(relReal)) return undefined
    const info = await stat(real)
    if (!info.isFile()) return undefined
    return { path: real, size: info.size }
  } catch {
    return undefined
  }
}

function decodeRelative(rest) {
  try {
    return rest.split('/').filter(part => part !== '').map(part => decodeURIComponent(part)).join('/')
  } catch {
    return null
  }
}

async function serveFile(req, res, filePath, { cacheControl = 'private, max-age=60' } = {}) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    sendJson(res, 405, { ok: false, error: 'Method not allowed' }, false, { Allow: 'GET, HEAD' })
    return
  }
  let info
  try {
    info = await stat(filePath)
  } catch {
    sendJson(res, 404, { ok: false, error: 'Not found' })
    return
  }
  if (!info.isFile()) {
    sendJson(res, 404, { ok: false, error: 'Not found' })
    return
  }
  const total = info.size
  let status = 200
  let start = 0
  let end = total === 0 ? 0 : total - 1
  let contentRange
  const rangeHeader = req.headers.range
  if (typeof rangeHeader === 'string' && rangeHeader.trim() !== '') {
    const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim())
    let valid = total > 0 && match !== null
    if (valid) {
      const [, rawStart = '', rawEnd = ''] = match
      if (rawStart === '' && rawEnd === '') valid = false
      else if (rawStart === '') {
        const suffix = Number(rawEnd)
        if (!Number.isSafeInteger(suffix) || suffix <= 0) valid = false
        else {
          start = Math.max(0, total - suffix)
          end = total - 1
        }
      } else {
        const requestedStart = Number(rawStart)
        const requestedEnd = rawEnd === '' ? total - 1 : Number(rawEnd)
        if (!Number.isSafeInteger(requestedStart) || !Number.isSafeInteger(requestedEnd)
          || requestedStart < 0 || requestedStart >= total || requestedEnd < requestedStart) valid = false
        else {
          start = requestedStart
          end = Math.min(requestedEnd, total - 1)
        }
      }
    }
    if (!valid) {
      res.writeHead(416, {
        'Content-Range': `bytes */${total}`,
        'Accept-Ranges': 'bytes',
        'Cache-Control': 'no-store',
        'Content-Type': 'application/json; charset=utf-8',
      })
      res.end(JSON.stringify({ ok: false, error: 'Requested range is not satisfiable' }))
      return
    }
    status = 206
    contentRange = `bytes ${start}-${end}/${total}`
  }
  const length = total === 0 ? 0 : end - start + 1
  const headers = {
    'Content-Type': mimeFor(filePath),
    'Content-Length': String(length),
    'Accept-Ranges': 'bytes',
    'Cache-Control': cacheControl,
    'X-Content-Type-Options': 'nosniff',
  }
  if (contentRange !== undefined) headers['Content-Range'] = contentRange
  res.writeHead(status, headers)
  if (req.method === 'HEAD' || total === 0) {
    res.end()
    return
  }
  try {
    await pipeline(createReadStream(filePath, { start, end }), res)
  } catch (error) {
    if (res.destroyed || error?.code === 'ERR_STREAM_PREMATURE_CLOSE' || error?.code === 'ECONNRESET') return
    if (!res.headersSent) throw error
    res.destroy()
  }
}

/**
 * Build the Host plugin's runtime. Exported for lightweight tests.
 * @param {any} ctx DSH Host context carrying `webServer`.
 */
export function createGalleryService(ctx) {
  const webToken = randomBytes(18).toString('base64url')
  const tokenBytes = Buffer.from(webToken)
  let prefs = { ...DEFAULT_PREFS }
  let statePromise
  let writeChain = Promise.resolve()
  let scanCache = null
  let scanInFlight = null

  async function ensureState() {
    if (statePromise === undefined) {
      statePromise = (async () => {
        try {
          const text = await readFile(stateFile(), 'utf8')
          prefs = normalizeStoredPrefs(JSON.parse(text))
        } catch (error) {
          if (error?.code !== 'ENOENT') console.warn('[wallpaper-gallery] could not read saved preferences:', error?.message || error)
        }
      })()
    }
    await statePromise
  }

  async function writeState(next) {
    const file = stateFile()
    await mkdir(path.dirname(file), { recursive: true })
    await writeFile(file, `${JSON.stringify({ version: 1, ...next }, null, 2)}\n`, 'utf8')
  }

  async function updatePrefs(patch) {
    await ensureState()
    const pending = writeChain.then(async () => {
      const candidate = mergePrefs(prefs, patch)
      await writeState(candidate)
      prefs = candidate
      return clonePrefs(prefs)
    })
    writeChain = pending.then(() => undefined, () => undefined)
    return pending
  }

  async function ensureScan(force = false) {
    if (!force && scanCache !== null && Date.now() - scanCache.at < 5000) return scanCache
    if (!force && scanInFlight !== null) return scanInFlight
    const current = (async () => {
      const result = await scanWallpapers({ webToken, env: process.env })
      scanCache = { ...result, at: Date.now() }
      return scanCache
    })()
    scanInFlight = current
    try {
      return await current
    } finally {
      if (scanInFlight === current) scanInFlight = null
    }
  }

  function buildCatalog(scan) {
    const stats = { total: scan.items.length, supported: 0, unsupported: 0, video: 0, web: 0, scene: 0, image: 0 }
    const sourceMap = new Map()
    for (const item of scan.items) {
      if (item.supported) stats.supported += 1
      else stats.unsupported += 1
      if (item.supported && Object.hasOwn(stats, item.kind)) stats[item.kind] += 1
      const bucket = sourceMap.get(item.source) ?? { source: item.source, count: 0, supported: 0 }
      bucket.count += 1
      if (item.supported) bucket.supported += 1
      sourceMap.set(item.source, bucket)
    }
    return {
      wallpapers: scan.items,
      stats,
      sources: [...sourceMap.values()],
      scannedAt: new Date(scan.at).toISOString(),
    }
  }

  async function handleApi(req, res) {
    try {
      if (req.method === 'GET' || req.method === 'HEAD') {
        await ensureState()
        const url = new URL(req.url || '/', 'http://127.0.0.1')
        const refresh = url.searchParams.get('refresh') === '1'
        const scan = await ensureScan(refresh)
        const payload = { ok: true, catalog: buildCatalog(scan), prefs: clonePrefs(prefs) }
        sendJson(res, 200, payload, req.method === 'HEAD')
        return
      }
      if (req.method === 'POST') {
        const body = await readJsonBody(req)
        const updated = await updatePrefs(body)
        sendJson(res, 200, { ok: true, prefs: updated })
        return
      }
      sendJson(res, 405, { ok: false, error: 'Method not allowed' }, false, { Allow: 'GET, HEAD, POST' })
    } catch (error) {
      if (error instanceof BadRequest) {
        sendJson(res, 400, { ok: false, error: error.message })
        return
      }
      console.warn('[wallpaper-gallery] API request failed:', error?.message || error)
      if (!res.headersSent) sendJson(res, 500, { ok: false, error: 'The wallpaper service could not complete this request.' })
      else res.destroy()
    }
  }

  async function handleMedia(req, res) {
    try {
      const pathname = pathnameOf(req)
      const rest = pathname.slice(MEDIA_PATH.length).replace(/^\/+/, '')
      if (rest === '' || rest.includes('/')) {
        sendJson(res, 404, { ok: false, error: 'Not found' })
        return
      }
      let id
      try {
        id = decodeURIComponent(rest)
      } catch {
        sendJson(res, 404, { ok: false, error: 'Not found' })
        return
      }
      const scan = await ensureScan(false)
      const item = scan.items.find(candidate => candidate.id === id)
      const record = scan.files.get(id)
      if (item === undefined || record === undefined || !item.supported || !['video', 'image'].includes(item.kind) || record.primary === undefined) {
        sendJson(res, 404, { ok: false, error: 'Not found' })
        return
      }
      await serveFile(req, res, record.primary, { cacheControl: 'private, max-age=120' })
    } catch (error) {
      console.warn('[wallpaper-gallery] media request failed:', error?.message || error)
      if (!res.headersSent) sendJson(res, 500, { ok: false, error: 'Could not read the wallpaper media file.' })
      else res.destroy()
    }
  }

  async function handlePreview(req, res) {
    try {
      const pathname = pathnameOf(req)
      const rest = pathname.slice(PREVIEW_PATH.length).replace(/^\/+/, '')
      if (rest === '' || rest.includes('/')) {
        sendJson(res, 404, { ok: false, error: 'Not found' })
        return
      }
      let id
      try {
        id = decodeURIComponent(rest)
      } catch {
        sendJson(res, 404, { ok: false, error: 'Not found' })
        return
      }
      const scan = await ensureScan(false)
      const record = scan.files.get(id)
      if (record?.preview === undefined) {
        sendJson(res, 404, { ok: false, error: 'Not found' })
        return
      }
      await serveFile(req, res, record.preview, { cacheControl: 'private, max-age=120' })
    } catch (error) {
      console.warn('[wallpaper-gallery] preview request failed:', error?.message || error)
      if (!res.headersSent) sendJson(res, 500, { ok: false, error: 'Could not read the wallpaper preview.' })
      else res.destroy()
    }
  }

  async function handleProject(req, res) {
    try {
      const pathname = pathnameOf(req)
      const rest = pathname.slice(PROJECT_PATH.length).replace(/^\/+/, '')
      if (rest === '') {
        sendJson(res, 404, { ok: false, error: 'Not found' })
        return
      }
      const parts = rest.split('/')
      if (parts.length < 3) {
        sendJson(res, 404, { ok: false, error: 'Not found' })
        return
      }
      let token
      let id
      try {
        token = decodeURIComponent(parts[0])
        id = decodeURIComponent(parts[1])
      } catch {
        sendJson(res, 404, { ok: false, error: 'Not found' })
        return
      }
      const tokenBytesCandidate = Buffer.from(token)
      if (tokenBytesCandidate.length !== tokenBytes.length || !timingSafeEqual(tokenBytesCandidate, tokenBytes)) {
        sendJson(res, 404, { ok: false, error: 'Not found' })
        return
      }
      const relative = decodeRelative(parts.slice(2).join('/'))
      if (relative === null || relative === '') {
        sendJson(res, 404, { ok: false, error: 'Not found' })
        return
      }
      const scan = await ensureScan(false)
      const item = scan.items.find(candidate => candidate.id === id)
      const record = scan.files.get(id)
      if (item === undefined || record === undefined || !item.supported || !['web', 'scene'].includes(item.kind)) {
        sendJson(res, 404, { ok: false, error: 'Not found' })
        return
      }
      let rootReal
      try {
        rootReal = await realpath(record.root)
      } catch {
        sendJson(res, 404, { ok: false, error: 'Not found' })
        return
      }
      const file = await safeProjectFile(record.root, rootReal, relative)
      if (file === undefined) {
        sendJson(res, 404, { ok: false, error: 'Not found' })
        return
      }
      await serveFile(req, res, file.path, { cacheControl: 'private, max-age=300' })
    } catch (error) {
      console.warn('[wallpaper-gallery] project asset request failed:', error?.message || error)
      if (!res.headersSent) sendJson(res, 500, { ok: false, error: 'Could not read a wallpaper project file.' })
      else res.destroy()
    }
  }

  async function handleVendor(req, res) {
    try {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        sendJson(res, 405, { ok: false, error: 'Method not allowed' }, false, { Allow: 'GET, HEAD' })
        return
      }
      await serveFile(req, res, VENDOR_FILE, { cacheControl: 'private, max-age=86400' })
    } catch (error) {
      console.warn('[wallpaper-gallery] WebWallGL runtime request failed:', error?.message || error)
      if (!res.headersSent) sendJson(res, 500, { ok: false, error: 'Could not read the wallpaper renderer.' })
      else res.destroy()
    }
  }

  function start() {
    const disposers = []
    disposers.push(ctx.webServer.register({
      kind: 'exact',
      path: API_PATH,
      handler: handleApi,
    }))
    disposers.push(ctx.webServer.register({
      kind: 'prefix',
      path: MEDIA_PATH,
      handler: handleMedia,
    }))
    disposers.push(ctx.webServer.register({
      kind: 'prefix',
      path: PREVIEW_PATH,
      handler: handlePreview,
    }))
    disposers.push(ctx.webServer.register({
      kind: 'prefix',
      path: PROJECT_PATH,
      auth: 'anonymous',
      handler: handleProject,
    }))
    disposers.push(ctx.webServer.register({
      kind: 'exact',
      path: VENDOR_PATH,
      handler: handleVendor,
    }))
    return () => {
      for (const dispose of disposers.reverse()) {
        try {
          dispose()
        } catch {
          // Disposal continues for the remaining routes.
        }
      }
    }
  }

  return { start, ensureState, ensureScan, updatePrefs, get webToken() { return webToken } }
}

/**
 * @param {any} ctx DSH Host context.
 */
export function apply(ctx) {
  const service = createGalleryService(ctx)
  ctx.effect(() => service.start(), 'wallpaper gallery routes')
}

export const __test = { normalizeStoredPrefs, normalizeColor, mergePrefs, safeProjectFile, DEFAULT_PREFS, VENDOR_MIME }
