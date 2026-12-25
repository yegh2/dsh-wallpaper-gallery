/**
 * Read-only discovery of local Wallpaper Engine projects.
 *
 * This module intentionally uses only Node built-ins: the bundle is installed
 * from a local directory and must not need an extra build or dependency pass.
 */
import { createHash } from 'node:crypto'
import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { readdir, readFile, realpath, stat } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'

const ROUTE = '/dsh-wallpaper-gallery'
const SOURCE_ORDER = { workshop: 0, builtin: 1, myprojects: 2, custom: 3 }
const VIDEO_EXT = new Set(['.mp4', '.webm', '.m4v'])
const IMAGE_EXT = new Set(['.jpg', '.jpeg', '.png', '.gif', '.webp', '.avif'])
const WEB_EXT = new Set(['.html', '.htm'])
const PREVIEW_GUESSES = ['preview.gif', 'preview.jpg', 'preview.jpeg', 'preview.png', 'preview.webp']

function normalizePath(value) {
  return path.normalize(String(value).replace(/^"(.*)"$/, '$1'))
}

function inside(root, candidate) {
  const rel = path.relative(root, candidate)
  return rel === '' || (!rel.startsWith('..') && !path.isAbsolute(rel))
}

function readText(file) {
  return readFileSync(file, 'utf8').replace(/^\uFEFF/, '')
}

function vdfPaths(text) {
  const found = []
  const pattern = /"path"\s+"((?:\\.|[^"\\])*)"/g
  for (const match of text.matchAll(pattern)) {
    if (match[1] !== undefined) found.push(normalizePath(match[1].replace(/\\\\/g, '\\')))
  }
  return found
}

function steamPathFromRegistry() {
  if (process.platform !== 'win32') return undefined
  const queries = [
    ['query', 'HKCU\\Software\\Valve\\Steam', '/v', 'SteamPath'],
    ['query', 'HKLM\\SOFTWARE\\WOW6432Node\\Valve\\Steam', '/v', 'InstallPath'],
  ]
  for (const args of queries) {
    try {
      const result = spawnSync('reg.exe', args, { encoding: 'utf8', windowsHide: true, timeout: 3000 })
      if (result.status !== 0) continue
      const line = result.stdout.split(/\r?\n/).find(value => /\bREG_SZ\b/i.test(value))
      if (line === undefined) continue
      const value = line.replace(/^.*?\bREG_SZ\s+/i, '').trim()
      if (value.length > 1) return value
    } catch {
      // A missing reg.exe or a blocked registry lookup falls through to the
      // conventional Steam directories below.
    }
  }
  return undefined
}

function addDirectory(target, directory, source) {
  const resolved = path.resolve(normalizePath(directory))
  const key = resolved.toLowerCase()
  if (target.seenRoots.has(key)) return
  try {
    if (!statSync(resolved).isDirectory()) return
  } catch {
    return
  }
  target.seenRoots.add(key)
  target.roots.push({ root: resolved, source })
}

/**
 * Find the Steam libraries and Wallpaper Engine project folders.
 * @param {NodeJS.ProcessEnv} env Process environment, useful for tests.
 * @returns {{root: string, source: 'workshop' | 'builtin' | 'myprojects' | 'custom'}[]}
 */
export function discoverProjectRoots(env = process.env) {
  const target = { roots: [], seenRoots: new Set() }
  const steamRoots = new Set()
  const addSteam = (value) => {
    if (typeof value !== 'string' || value.trim() === '') return
    const normalized = normalizePath(value.trim())
    try {
      if (statSync(normalized).isDirectory()) steamRoots.add(normalized)
    } catch {
      // Convenience locations do not have to exist.
    }
  }

  addSteam(steamPathFromRegistry())
  addSteam(env.STEAM_PATH)
  if (process.platform === 'win32') {
    addSteam(path.join(env['ProgramFiles(x86)'] || 'C:\\Program Files (x86)', 'Steam'))
    addSteam(path.join(env.ProgramFiles || 'C:\\Program Files', 'Steam'))
  } else {
    addSteam(path.join(os.homedir(), '.steam', 'steam'))
    addSteam(path.join(os.homedir(), '.local', 'share', 'Steam'))
  }

  const libraries = new Set()
  for (const steam of [...steamRoots]) {
    libraries.add(steam)
    const vdf = path.join(steam, 'steamapps', 'libraryfolders.vdf')
    if (!existsSync(vdf)) continue
    try {
      for (const library of vdfPaths(readText(vdf))) {
        try {
          if (statSync(library).isDirectory()) libraries.add(library)
        } catch {
          // A library can be on a disconnected drive.
        }
      }
    } catch {
      // A malformed library file should not hide Steam's default library.
    }
  }

  for (const library of libraries) {
    addDirectory(target, path.join(library, 'steamapps', 'workshop', 'content', '431960'), 'workshop')
    const common = path.join(library, 'steamapps', 'common')
    let entries = []
    try {
      entries = readdirSync(common, { withFileTypes: true })
    } catch {
      continue
    }
    for (const entry of entries) {
      if (!entry.isDirectory() || !/^wallpaper[\s_-]*engine$/i.test(entry.name)) continue
      const install = path.join(common, entry.name)
      addDirectory(target, path.join(install, 'projects', 'defaultprojects'), 'builtin')
      addDirectory(target, path.join(install, 'projects', 'myprojects'), 'myprojects')
    }
  }

  const custom = typeof env.DSH_WALLPAPER_GALLERY_DIRS === 'string' ? env.DSH_WALLPAPER_GALLERY_DIRS : ''
  const separator = process.platform === 'win32' ? /[;\r\n]+/ : /[:\r\n]+/
  for (const raw of custom.split(separator)) {
    const value = raw.trim().replace(/^"(.*)"$/, '$1')
    if (value === '') continue
    addDirectory(target, value, 'custom')
  }

  const sourceOrder = (source) => SOURCE_ORDER[source] ?? 99
  return target.roots.sort((a, b) => sourceOrder(a.source) - sourceOrder(b.source) || a.root.localeCompare(b.root))
}

async function projectDirectories(root) {
  const direct = path.join(root, 'project.json')
  try {
    if ((await stat(direct)).isFile()) return [root]
  } catch {
    // A collection root normally has no project.json of its own.
  }
  let entries
  try {
    entries = await readdir(root, { withFileTypes: true })
  } catch {
    return []
  }
  const result = []
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    if (!entry.isDirectory() || entry.name.startsWith('.')) continue
    const directory = path.join(root, entry.name)
    try {
      if ((await stat(path.join(directory, 'project.json'))).isFile()) result.push(directory)
    } catch {
      // Not a project folder.
    }
  }
  return result
}

function cleanText(value, fallback = '') {
  const text = typeof value === 'string' ? value : ''
  const cleaned = text.replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 180)
  return cleaned || fallback
}

async function resolveProjectFile(root, rootReal, relativePath) {
  if (typeof relativePath !== 'string' || relativePath.trim() === '') return undefined
  const candidate = path.resolve(root, relativePath.replace(/\\/g, '/'))
  if (!inside(root, candidate)) return undefined
  try {
    const info = await stat(candidate)
    if (!info.isFile()) return undefined
    const real = await realpath(candidate)
    if (!inside(rootReal, real)) return undefined
    return { path: real, relative: path.relative(root, candidate).split(path.sep).join('/'), size: info.size }
  } catch {
    return undefined
  }
}

async function choosePrimary(root, rootReal, json, type, wantedName) {
  const fromProject = await resolveProjectFile(root, rootReal, typeof json.file === 'string' ? json.file : '')
  if (fromProject !== undefined) return fromProject

  let names = []
  try {
    names = (await readdir(root, { withFileTypes: true })).filter(entry => entry.isFile()).map(entry => entry.name)
  } catch {
    return undefined
  }
  for (const guess of [wantedName, 'index.html', 'scene.json', 'scene.pkg']) {
    if (typeof guess !== 'string' || guess === '') continue
    const found = await resolveProjectFile(root, rootReal, guess)
    if (found !== undefined) return found
  }
  const preferred = type === 'video'
    ? names.find(name => VIDEO_EXT.has(path.extname(name).toLowerCase()))
    : type === 'web'
      ? names.find(name => WEB_EXT.has(path.extname(name).toLowerCase()))
      : names.find(name => /\.(pkg|json)$/i.test(name) && name !== 'project.json')
  return preferred === undefined ? undefined : resolveProjectFile(root, rootReal, preferred)
}

async function choosePreview(root, rootReal, json) {
  const candidates = []
  if (typeof json.preview === 'string' && json.preview.trim() !== '') candidates.push(json.preview)
  for (const guess of PREVIEW_GUESSES) candidates.push(guess)
  const seen = new Set()
  for (const candidate of candidates) {
    const key = candidate.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    const found = await resolveProjectFile(root, rootReal, candidate)
    if (found !== undefined) return found
  }
  return undefined
}

function inferKind(rawType, extension, fileKnown) {
  const type = rawType.trim().toLowerCase()
  if (type === 'web' || (type === '' && WEB_EXT.has(extension))) {
    return WEB_EXT.has(extension) ? 'web' : 'unsupported'
  }
  if (type === 'scene' || (type === '' && extension === '.json')) {
    return fileKnown ? 'scene' : 'unsupported'
  }
  if ((type === 'video' || type === '') && VIDEO_EXT.has(extension)) return 'video'
  if (type === 'video' && IMAGE_EXT.has(extension)) return 'image'
  if (type === 'image' || type === 'picture' || type === 'gif' || IMAGE_EXT.has(extension)) return 'image'
  return 'unsupported'
}

function makeId(source, directory, taken) {
  const basename = path.basename(directory).replace(/[^A-Za-z0-9_-]/g, '').slice(0, 32) || 'wallpaper'
  const hash = createHash('sha1').update(directory.toLowerCase()).digest('hex').slice(0, 10)
  const base = source === 'workshop' ? `workshop-${basename}`
    : source === 'builtin' ? `builtin-${basename}`
      : source === 'myprojects' ? `local-${basename}`
        : `custom-${hash}`
  let id = base
  let suffix = 2
  while (taken.has(id)) {
    id = `${base}-${suffix}`
    suffix += 1
  }
  return id
}

async function buildItem(directory, source, id, webToken) {
  let json
  try {
    const projectFile = path.join(directory, 'project.json')
    const info = await stat(projectFile)
    if (info.size > 4 * 1024 * 1024) throw new Error('project.json is too large')
    json = JSON.parse((await readFile(projectFile, 'utf8')).replace(/^\uFEFF/, ''))
    if (json === null || typeof json !== 'object' || Array.isArray(json)) throw new Error('project.json is not an object')
  } catch (error) {
    return { item: undefined, files: undefined, warning: cleanText(error instanceof Error ? error.message : String(error)) }
  }

  const rootReal = await realpath(directory)
  const rawType = typeof json.type === 'string' ? json.type.trim().toLowerCase() : ''
  const declaredName = typeof json.file === 'string' ? json.file.replace(/\\/g, '/') : ''
  const declaredExt = path.extname(declaredName).toLowerCase()
  const initialType = inferKind(rawType, declaredExt, VIDEO_EXT.has(declaredExt) || WEB_EXT.has(declaredExt) || declaredExt === '.json' || declaredExt === '.pkg' || IMAGE_EXT.has(declaredExt))
  const primary = await choosePrimary(directory, rootReal, json, initialType, rawType === 'web' ? 'index.html' : '')
  const preview = await choosePreview(directory, rootReal, json)
  const extension = primary === undefined ? declaredExt : path.extname(primary.relative).toLowerCase()
  let kind = primary === undefined ? 'unsupported' : inferKind(rawType, extension, true)
  // A scene project declared with no type is common in the shipped stock
  // projects. A JSON entry file confirms the loose-scene shape.
  if (kind === 'unsupported' && rawType === '' && extension === '.json') kind = 'scene'
  const supported = primary !== undefined && kind !== 'unsupported'
  const title = cleanText(json.title, path.basename(directory))
  const item = {
    id,
    title,
    source,
    kind: supported ? kind : 'unsupported',
    projectType: rawType || 'unknown',
    supported,
    previewUrl: preview === undefined ? null : `${ROUTE}/preview/${encodeURIComponent(id)}`,
  }
  if (supported && (kind === 'video' || kind === 'image')) {
    item.mediaUrl = `${ROUTE}/media/${encodeURIComponent(id)}`
  }
  if (supported && (kind === 'web' || kind === 'scene')) {
    item.projectUrl = `${ROUTE}/project/${webToken}/${encodeURIComponent(id)}`
  }
  if (!supported) {
    item.reason = primary === undefined ? 'missing-file' : rawType === 'application' || extension === '.exe' ? 'application' : 'unsupported-type'
  }
  return {
    item,
    files: primary === undefined ? { root: rootReal, preview: preview?.path } : { root: rootReal, primary: primary.path, preview: preview?.path },
  }
}

/**
 * Scan all discoverable project collections.
 * @param {{webToken: string, env?: NodeJS.ProcessEnv}} options A per-run URL capability and discovery overrides.
 * @returns {Promise<{items: object[], files: Map<string, object>, warnings: string[], sourceCounts: Record<string, number>}>}
 */
export async function scanWallpapers({ webToken, env = process.env }) {
  const roots = discoverProjectRoots(env)
  const items = []
  const files = new Map()
  const warnings = []
  const taken = new Set()
  const seenDirectories = new Set()
  const sourceCounts = {}
  for (const { root, source } of roots) {
    const directories = await projectDirectories(root)
    if (directories.length === 0) continue
    sourceCounts[source] = sourceCounts[source] ?? 0
    for (const directory of directories) {
      const directoryKey = path.resolve(directory).toLowerCase()
      if (seenDirectories.has(directoryKey)) continue
      seenDirectories.add(directoryKey)
      const id = makeId(source, directory, taken)
      taken.add(id)
      let built
      try {
        built = await buildItem(directory, source, id, webToken)
      } catch (error) {
        warnings.push(`${source}: ${cleanText(error instanceof Error ? error.message : String(error))}`)
        continue
      }
      if (built.warning !== undefined) {
        warnings.push(`${source}: ${built.warning}`)
        continue
      }
      if (built.item === undefined) continue
      sourceCounts[source] = (sourceCounts[source] ?? 0) + 1
      items.push(built.item)
      files.set(id, built.files)
    }
  }
  const order = (item) => SOURCE_ORDER[item.source] ?? 99
  items.sort((a, b) => Number(b.supported) - Number(a.supported)
    || order(a) - order(b)
    || a.title.localeCompare(b.title, 'zh-CN', { numeric: true, sensitivity: 'base' }))
  return { items, files, warnings, sourceCounts }
}
