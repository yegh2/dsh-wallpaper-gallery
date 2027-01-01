window.__ModuleLoader__.load({
  id: 'dsh-wallpaper-gallery',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const ROUTE = '/dsh-wallpaper-gallery';
    const ATTR = 'data-dsh-wallpaper-gallery';
    const LAYER_ID = 'dsh-wallpaper-gallery-layer';
    const THEME_SOURCE = 'dsh-wallpaper-gallery';
    const NS = 'wallpaperGallery';
    const SECTION_ID = 'wallpaper-gallery';

    const STRINGS = {
      zh: {
        title: '壁纸',
        description: '把本机 Wallpaper Engine 壁纸放在 DSH 背后。视频直接播放；Web 与 Scene 壁纸由 WebWallGL 在隔离层中渲染。',
        rescan: '重新扫描',
        scanning: '扫描中…',
        loading: '正在读取 Wallpaper Engine 壁纸库…',
        loadFailed: '壁纸库加载失败。',
        retry: '重试',
        library: '壁纸库',
        available: '张可用',
        projects: '个项目',
        enabled: '壁纸背景',
        enabledHint: '把所选壁纸显示在 DSH 背后。',
        on: '已开启',
        off: '已关闭',
        pause: '暂停',
        resume: '继续播放',
        useDefault: '恢复 DSH 默认背景',
        dim: '遮罩强度',
        dimColor: '遮罩颜色',
        blur: '模糊',
        unitPercent: '%',
        unitPx: 'px',
        current: '当前壁纸',
        noCurrent: '未选择壁纸',
        missingSelection: '之前选择的壁纸已不可用，请重新选择。',
        choose: '在下方选择一张壁纸即可开始。',
        dimZeroHint: '强度为 0% 时，遮罩和主界面底色完全透明；提高强度后才会显示遮罩颜色。仍有深色面板时，打开下方“让其他面板透明”。',
        dimFullHint: '强度超过 85% 后，界面底色会逐渐让位给遮罩颜色；100% 时遮罩会完全盖住壁纸。若使用很亮的遮罩，建议切换到浅色主题以保持文字可读。',
        transparentPanels: '让其他面板透明',
        transparentPanelsHint: '让输入框、设置窗口、面板、消息气泡和卡片跟随下方滑块（100% 为全透明）；菜单和提示保持可读底色。',
        panelTransparency: '面板透明度（越高越透明）',
        saveFailed: '设置没有保存成功：',
        loadErrorPrefix: '无法读取壁纸库：',
        mediaFailed: '这张壁纸无法启动，已退回预览图。',
        emptyTitle: '没有找到 Wallpaper Engine 壁纸',
        emptyBody: '请确认 Wallpaper Engine 已安装到 Steam，并已下载至少一张壁纸，然后点击“重新扫描”。',
        'kind.video': '视频',
        'kind.web': 'Web',
        'kind.scene': '场景',
        'kind.image': '图片',
        'kind.unsupported': '不可用',
        'source.workshop': '创意工坊',
        'source.builtin': '内置',
        'source.myprojects': '我的项目',
        'source.custom': '自定义',
        unsupportedHint: 'DSH 目前不支持播放这类 Wallpaper Engine 项目。',
        sceneNote: 'Web 与场景壁纸在隔离环境中渲染；场景脚本默认关闭，渲染失败时会自动显示预览图。',
      },
      en: {
        title: 'Wallpaper',
        description: 'Put your local Wallpaper Engine library behind DSH. Videos play directly; Web and Scene wallpapers render in an isolated layer through WebWallGL.',
        rescan: 'Rescan',
        scanning: 'Scanning…',
        loading: 'Reading your Wallpaper Engine library…',
        loadFailed: 'The wallpaper library could not be loaded.',
        retry: 'Retry',
        library: 'Library',
        available: 'available',
        projects: 'projects',
        enabled: 'Wallpaper background',
        enabledHint: 'Show the selected wallpaper behind DSH.',
        on: 'On',
        off: 'Off',
        pause: 'Pause',
        resume: 'Resume',
        useDefault: 'Use DSH background',
        dim: 'Overlay opacity',
        dimColor: 'Overlay color',
        blur: 'Blur',
        unitPercent: '%',
        unitPx: 'px',
        current: 'Current wallpaper',
        noCurrent: 'No wallpaper selected',
        missingSelection: 'The selected wallpaper is no longer available. Choose another one.',
        choose: 'Choose a wallpaper below to get started.',
        dimZeroHint: 'At 0% the overlay and main surfaces are fully transparent; raise the strength to see the overlay color again. If some panels remain dark, turn on “Make other panels transparent” below.',
        dimFullHint: 'Above 85% the interface fills gradually give way to the overlay color; at 100% the overlay fully covers the wallpaper. With a very bright overlay, use the light theme for readable text.',
        transparentPanels: 'Make other panels transparent',
        transparentPanelsHint: 'Let the composer, settings dialog, panels, message bubbles, and cards follow the slider below (100% is fully transparent); menus and tooltips keep their readable fill.',
        panelTransparency: 'Panel transparency (higher = clearer)',
        saveFailed: 'Settings could not be saved: ',
        loadErrorPrefix: 'Could not read the wallpaper library: ',
        mediaFailed: 'This wallpaper could not start. Showing its preview instead.',
        emptyTitle: 'No Wallpaper Engine wallpapers found',
        emptyBody: 'Make sure Wallpaper Engine is installed on Steam and that at least one wallpaper is downloaded, then choose Rescan.',
        'kind.video': 'Video',
        'kind.web': 'Web',
        'kind.scene': 'Scene',
        'kind.image': 'Image',
        'kind.unsupported': 'Unavailable',
        'source.workshop': 'Workshop',
        'source.builtin': 'Built in',
        'source.myprojects': 'My projects',
        'source.custom': 'Custom',
        unsupportedHint: 'DSH cannot play this kind of Wallpaper Engine project.',
        sceneNote: 'Web and Scene wallpapers render in an isolated layer. Scene scripts are off by default, and a preview is shown when rendering fails.',
      },
    };

    const CSS = `
.dshwg-section{display:flex;flex-direction:column;gap:18px;width:100%;min-width:0;padding:8px 0 4px;color:var(--dsw-alias-label-primary);}
.dshwg-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;}
.dshwg-heading{min-width:0;}
.dshwg-title{margin:0;font-size:18px;line-height:28px;font-weight:500;}
.dshwg-desc{margin:4px 0 0;max-width:42rem;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:20px;}
.dshwg-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;flex:none;min-height:32px;padding:0 12px;border:0.5px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-layer-2);color:inherit;font:inherit;font-size:13px;line-height:18px;cursor:pointer;}
.dshwg-btn:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover,var(--dsw-alias-bg-layer-2));}
.dshwg-btn:disabled{opacity:.48;cursor:default;}
.dshwg-btn-quiet{border-color:transparent;background:transparent;color:var(--dsw-alias-label-secondary);}
.dshwg-btn-quiet:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover,var(--dsw-alias-bg-layer-2));color:var(--dsw-alias-label-primary);}
.dshwg-btn:focus-visible,.dshwg-switch:focus-visible,.dshwg-card:focus-visible,.dshwg-range:focus-visible,.dshwg-color:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px;}
.dshwg-icon{display:block;flex:none;}
.dshwg-stats{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;}
.dshwg-stat strong{color:var(--dsw-alias-label-primary);font-weight:600;}
.dshwg-stat-sep{opacity:.45;}
.dshwg-controls{display:flex;flex-direction:column;gap:14px;padding:14px 16px;border:0.5px solid var(--dsw-alias-border-l1);border-radius:14px;background:var(--dsw-alias-bg-layer-2);}
.dshwg-enable-row{display:flex;align-items:center;justify-content:space-between;gap:16px;}
.dshwg-label{font-size:14px;line-height:20px;font-weight:500;}
.dshwg-hint{margin-top:3px;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;}
.dshwg-switch{display:inline-flex;align-items:center;gap:7px;flex:none;padding:2px;border:0;border-radius:999px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;line-height:18px;cursor:pointer;}
.dshwg-switch:disabled{opacity:.45;cursor:default;}
.dshwg-switch-track{position:relative;display:block;flex:none;width:36px;height:20px;border-radius:999px;background:var(--dsw-alias-border-l2);transition:background-color .16s ease;}
.dshwg-switch-thumb{position:absolute;top:2px;left:2px;display:block;width:16px;height:16px;border-radius:50%;background:var(--dsw-alias-switch-thumb);transition:transform .16s ease;}
.dshwg-switch[aria-checked="true"] .dshwg-switch-track{background:var(--dsw-alias-brand-primary);}
.dshwg-switch[aria-checked="true"] .dshwg-switch-thumb{background:var(--dsw-alias-label-primary-foreground);transform:translateX(16px);}
.dshwg-current{display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 8px;min-width:0;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;}
.dshwg-current strong{overflow-wrap:anywhere;color:var(--dsw-alias-label-primary);font-weight:500;}
.dshwg-actions{display:flex;flex-wrap:wrap;align-items:center;gap:6px;}
.dshwg-divider{height:1px;margin:2px 0;background:var(--dsw-alias-border-l1);}
.dshwg-sliders{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px 16px;padding-top:2px;}
.dshwg-panel-slider{width:min(100%,280px);}
.dshwg-slider{display:flex;flex-direction:column;gap:7px;min-width:0;}
.dshwg-slider-head{display:flex;align-items:baseline;justify-content:space-between;gap:12px;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;}
.dshwg-slider-value{font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-primary);}
.dshwg-range{display:block;width:100%;height:20px;margin:0;accent-color:var(--dsw-alias-brand-primary);cursor:pointer;}
.dshwg-range:disabled{opacity:.4;cursor:default;}
.dshwg-color{box-sizing:border-box;display:block;width:100%;height:28px;margin:0;padding:0;overflow:hidden;border:0.5px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-bg-layer-2);cursor:pointer;}
.dshwg-color:disabled{opacity:.4;cursor:default;}
.dshwg-color::-webkit-color-swatch-wrapper{padding:2px;}
.dshwg-color::-webkit-color-swatch{border:0;border-radius:5px;}
.dshwg-color::-moz-color-swatch{border:0;border-radius:5px;}
.dshwg-alert{display:flex;flex-direction:column;gap:4px;padding:9px 12px;border:0.5px solid var(--dsw-alias-border-l2);border-left:3px solid var(--dsw-alias-state-error-primary);border-radius:9px;background:var(--dsw-alias-bg-layer-2);font-size:13px;line-height:20px;}
.dshwg-alert-title{font-weight:500;}
.dshwg-alert-detail{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;overflow-wrap:anywhere;}
.dshwg-inline-alert{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;}
.dshwg-loading{display:flex;align-items:center;gap:9px;padding:22px 16px;border:0.5px solid var(--dsw-alias-border-l1);border-radius:14px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary);font-size:13px;line-height:20px;}
.dshwg-spinner{display:block;flex:none;width:15px;height:15px;border:2px solid var(--dsw-alias-border-l2);border-top-color:var(--dsw-alias-brand-primary);border-radius:50%;animation:dshwg-spin .8s linear infinite;}
@keyframes dshwg-spin{to{transform:rotate(360deg);}}
.dshwg-empty{padding:24px 18px;border:0.5px solid var(--dsw-alias-border-l1);border-radius:14px;background:var(--dsw-alias-bg-layer-2);}
.dshwg-empty-title{margin:0;font-size:14px;line-height:22px;font-weight:500;}
.dshwg-empty-body{margin:5px 0 0;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:20px;}
.dshwg-gallery{display:flex;flex-direction:column;gap:10px;min-width:0;}
.dshwg-gallery-head{display:flex;align-items:baseline;justify-content:space-between;gap:12px;}
.dshwg-gallery-title{margin:0;font-size:13px;line-height:22px;font-weight:500;}
.dshwg-gallery-count{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;}
.dshwg-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(136px,1fr));gap:12px 10px;align-items:start;}
.dshwg-card{display:flex;flex-direction:column;gap:5px;min-width:0;padding:0;border:0;border-radius:11px;background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer;}
.dshwg-card:disabled{cursor:not-allowed;}
.dshwg-thumb{position:relative;display:block;width:100%;aspect-ratio:16/9;overflow:hidden;border:0.5px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-layer-2);}
.dshwg-thumb img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .22s ease,opacity .16s ease;}
.dshwg-card:hover:not(:disabled) .dshwg-thumb img{transform:scale(1.035);}
.dshwg-thumb .dshwg-noart{display:flex;align-items:center;justify-content:center;width:100%;height:100%;color:var(--dsw-alias-label-secondary);}
.dshwg-card[aria-pressed="true"] .dshwg-thumb{box-shadow:0 0 0 2px var(--dsw-alias-bg-layer-2),0 0 0 4px var(--dsw-alias-brand-primary);}
.dshwg-card[aria-pressed="true"] .dshwg-thumb img{transform:none;}
.dshwg-card:disabled .dshwg-thumb img{opacity:.42;filter:grayscale(1);}
.dshwg-card:disabled .dshwg-card-title{color:var(--dsw-alias-label-secondary);}
.dshwg-kind{position:absolute;top:6px;left:6px;display:inline-flex;align-items:center;max-width:calc(100% - 40px);padding:2px 7px;overflow:hidden;border:0.5px solid var(--dsw-alias-border-l1);border-radius:999px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font-size:10px;line-height:15px;text-overflow:ellipsis;white-space:nowrap;}
.dshwg-check{position:absolute;top:7px;right:7px;display:flex;align-items:center;justify-content:center;width:19px;height:19px;border:1px solid var(--dsw-alias-brand-primary);border-radius:50%;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-brand-primary);}
.dshwg-card-title{display:-webkit-box;overflow:hidden;font-size:12px;line-height:18px;font-weight:500;overflow-wrap:anywhere;-webkit-box-orient:vertical;-webkit-line-clamp:2;}
.dshwg-card-meta{overflow:hidden;color:var(--dsw-alias-label-secondary);font-size:11px;line-height:16px;text-overflow:ellipsis;white-space:nowrap;}
.dshwg-note{margin:-3px 0 0;color:var(--dsw-alias-label-secondary);font-size:11px;line-height:17px;}
#dsh-wallpaper-gallery-layer{position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none;background:#05070b;contain:strict;}
.dshwg-bg-media-host{position:absolute;inset:0;transform-origin:center center;will-change:filter,transform;}
.dshwg-bg-media-host video,.dshwg-bg-media-host img.dshwg-bg-image{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover;}
.dshwg-bg-scrim{position:absolute;inset:0;background:var(--dshwg-scrim,rgba(4,6,10,.4));}
.dshwg-bg-poster{z-index:0;}
.dshwg-bg-mount{position:absolute;inset:0;z-index:1;width:100%;height:100%;}
.dshwg-bg-mount canvas,.dshwg-bg-mount iframe{display:block;width:100%;height:100%;border:0;}
html[${ATTR}="on"],html[${ATTR}="on"] body{background-color:transparent!important;}
html[${ATTR}="on"] #root{position:relative;z-index:1;}
@media (max-width:520px){
  .dshwg-sliders{grid-template-columns:minmax(0,1fr);}
  .dshwg-head{flex-wrap:wrap;}
  .dshwg-grid{grid-template-columns:repeat(auto-fill,minmax(122px,1fr));}
}
@media (prefers-reduced-motion:reduce){
  .dshwg-spinner{animation:none;}
  .dshwg-switch-track,.dshwg-switch-thumb,.dshwg-thumb img{transition:none;}
}
`;

    function humanError(error) {
      const text = String(error && error.message ? error.message : error || 'Unknown error');
      return text.length > 280 ? `${text.slice(0, 277)}…` : text;
    }

    function clampInt(value, low, high, fallback) {
      const number = Number(value);
      if (!Number.isFinite(number)) return fallback;
      return Math.round(Math.min(high, Math.max(low, number)));
    }

    function normalizeColor(value, fallback = '#04060a') {
      const text = typeof value === 'string' ? value.trim() : '';
      if (/^#[0-9a-fA-F]{6}$/.test(text)) return text.toLowerCase();
      if (/^#[0-9a-fA-F]{3}$/.test(text)) {
        return `#${text.slice(1).split('').map(part => part + part).join('')}`.toLowerCase();
      }
      return fallback;
    }

    function hexToRgb(hex) {
      const number = Number.parseInt(hex.slice(1), 16);
      return [(number >> 16) & 255, (number >> 8) & 255, number & 255];
    }

    function normalizePrefs(raw) {
      return {
        enabled: raw && raw.enabled === true,
        wallpaperId: raw && typeof raw.wallpaperId === 'string' && raw.wallpaperId.length > 0 ? raw.wallpaperId : null,
        paused: raw && raw.paused === true,
        dim: clampInt(raw && raw.dim, 0, 100, 40),
        blur: clampInt(raw && raw.blur, 0, 16, 0),
        dimColor: normalizeColor(raw && raw.dimColor),
        transparentPanels: raw && raw.transparentPanels === true,
        panelTransparency: clampInt(raw && raw.panelTransparency, 0, 100, 60),
      };
    }

    function createController(ctx) {
      let snapshot = {
        phase: 'loading',
        catalog: null,
        prefs: null,
        loadError: null,
        saveError: null,
        refreshing: false,
        mediaError: null,
      };
      let disposed = false;
      let loadSeq = 0;
      let saveSeq = 0;
      let loadAbort = null;
      let saveAbort = null;
      let saveTimer = 0;
      let layer = null;
      let mediaHost = null;
      let themeDispose = null;
      let themeScheme = '';
      let themeDim = -1;
      let themePanelTransparent = false;
      let themePanelTransparency = -1;
      let enginePromise = null;
      let engineScript = null;
      const failedKeys = new Set();
      const listeners = new Set();
      let media = { gen: 0, key: '', id: '', kind: '', video: null, instance: null, mountEl: null, poster: null };

      function getSnapshot() {
        return snapshot;
      }

      function subscribe(listener) {
        listeners.add(listener);
        return () => { listeners.delete(listener); };
      }

      function update(patch) {
        if (disposed) return;
        snapshot = { ...snapshot, ...patch };
        for (const listener of [...listeners]) {
          try {
            listener();
          } catch {
            // One broken consumer must not stop the other subscribers.
          }
        }
      }

      function getActive(prefs = snapshot.prefs, catalog = snapshot.catalog) {
        if (prefs === null || catalog === null || !prefs.enabled || prefs.wallpaperId === null) return null;
        const item = catalog.wallpapers.find(candidate => candidate.id === prefs.wallpaperId);
        return item !== undefined && item.supported === true ? item : null;
      }

      function shouldPause() {
        return snapshot.prefs === null || snapshot.prefs.paused === true || document.hidden;
      }

      function applyThemeTokens(scheme, dim, panelTransparent, panelTransparency) {
        // The translucent app surfaces follow the overlay strength. At zero
        // they disappear completely so only the wallpaper remains behind the
        // content. Above 85% they fade back out so the overlay color, rather
        // than the dark surface fill, is what remains at 100%. Extra panel
        // surfaces use the secondary transparency control and the same fade.
        const factor = dim / 40;
        const fadeHigh = dim <= 85 ? 1 : Math.max(0, (100 - dim) / 15);
        const alpha = (base, ceiling = 0.98) => (Math.max(0, Math.min(ceiling, base * factor)) * fadeHigh).toFixed(2);
        const light = {
          base: `rgba(244,247,251,${alpha(0.58)})`,
          layer1: `rgba(255,255,255,${alpha(0.81)})`,
          sidebar: `rgba(247,249,252,${alpha(0.70)})`,
        };
        const dark = {
          base: `rgba(7,9,13,${alpha(0.58)})`,
          layer1: `rgba(22,25,32,${alpha(0.78)})`,
          sidebar: `rgba(10,13,19,${alpha(0.64)})`,
        };
        const tokens = {
          '--dsw-alias-bg-base': { light: light.base, dark: dark.base },
          '--dsw-alias-bg-layer-1': { light: light.layer1, dark: dark.layer1 },
          '--dsw-specific-sidebar-fill': { light: light.sidebar, dark: dark.sidebar },
        };
        if (panelTransparent || fadeHigh < 1) {
          // Extra surfaces (composer, dialogs, cards, bubbles, toolbars and
          // secondary panels) get their own opacity control. Pop-up menu and
          // tooltip surfaces are left untouched so they stay readable.
          const panelOpacity = (panelTransparent ? Math.max(0, 1 - panelTransparency / 100) : 1) * fadeHigh;
          const panelAlpha = panelOpacity.toFixed(2);
          const toolbarAlpha = (base) => Math.max(0, Math.min(1, base * panelOpacity)).toFixed(2);
          Object.assign(tokens, {
            '--dsw-alias-bg-layer-2': { light: `rgba(255,255,255,${panelAlpha})`, dark: `rgba(44,44,46,${panelAlpha})` },
            '--dsw-alias-bg-layer-3': { light: `rgba(255,255,255,${panelAlpha})`, dark: `rgba(53,54,56,${panelAlpha})` },
            '--dsw-specific-input-major': { light: `rgba(255,255,255,${panelAlpha})`, dark: `rgba(44,44,46,${panelAlpha})` },
            '--dsw-alias-card-fill': { light: `rgba(250,250,250,${panelAlpha})`, dark: `rgba(33,33,35,${panelAlpha})` },
            '--dsw-alias-card-fill-hover': { light: `rgba(245,245,245,${panelAlpha})`, dark: `rgba(41,41,41,${panelAlpha})` },
            '--dsw-alias-bg-overlay': { light: `rgba(233,236,242,${panelAlpha})`, dark: `rgba(97,102,107,${panelAlpha})` },
            '--dsw-alias-bg-module-platform': { light: `rgba(245,246,247,${panelAlpha})`, dark: `rgba(53,54,56,${panelAlpha})` },
            '--dsw-alias-bg-multi-select': { light: `rgba(249,250,251,${panelAlpha})`, dark: `rgba(33,33,35,${panelAlpha})` },
            '--dsw-specific-selector': { light: `rgba(245,246,247,${panelAlpha})`, dark: `rgba(53,54,56,${panelAlpha})` },
            '--dsw-specific-bubble': { light: `rgba(237,243,254,${panelAlpha})`, dark: `rgba(44,44,46,${panelAlpha})` },
            '--dsw-specific-bubble-highlight': { light: `rgba(211,226,255,${panelAlpha})`, dark: `rgba(67,69,74,${panelAlpha})` },
            '--dsw-specific-tip': { light: `rgba(249,250,251,${panelAlpha})`, dark: `rgba(53,54,56,${panelAlpha})` },
            '--dsw-alias-button-tool-bar-fill': { light: `rgba(84,85,87,${toolbarAlpha(0.5)})`, dark: `rgba(84,85,87,${toolbarAlpha(0.5)})` },
            '--dsw-alias-button-tool-bar-hover': { light: `rgba(84,85,87,${toolbarAlpha(0.6)})`, dark: `rgba(84,85,87,${toolbarAlpha(0.6)})` },
            '--dsw-alias-button-tool-bar-fill-invisible': { light: `rgba(31,31,31,${toolbarAlpha(0.36)})`, dark: `rgba(31,31,31,${toolbarAlpha(0.36)})` },
          });
        }
        themeDispose = ctx.theme.overrideTokens(THEME_SOURCE, tokens);
        themeScheme = scheme;
        themeDim = dim;
        themePanelTransparent = panelTransparent;
        themePanelTransparency = panelTransparency;
      }

      function ensureThemeTokens() {
        const scheme = ctx.theme.getTheme().active.colorScheme === 'light' ? 'light' : 'dark';
        const dim = snapshot.prefs ? snapshot.prefs.dim : 0;
        const panelTransparent = snapshot.prefs ? snapshot.prefs.transparentPanels === true : false;
        const panelTransparency = snapshot.prefs ? snapshot.prefs.panelTransparency : 60;
        if (themeDispose !== null && themeScheme === scheme && themeDim === dim
          && themePanelTransparent === panelTransparent && themePanelTransparency === panelTransparency) return;
        applyThemeTokens(scheme, dim, panelTransparent, panelTransparency);
      }

      function clearThemeTokens() {
        if (themeDispose !== null) {
          try {
            themeDispose();
          } catch {
            // The theme owner may already be disposing during reload.
          }
        }
        themeDispose = null;
        themeScheme = '';
        themeDim = -1;
        themePanelTransparent = false;
        themePanelTransparency = -1;
      }

      function removeLayer() {
        if (layer !== null) {
          const host = layer;
          layer = null;
          mediaHost = null;
          host.remove();
        }
        document.documentElement.removeAttribute(ATTR);
      }

      function destroyMedia() {
        const previous = media;
        media = { gen: previous.gen + 1, key: '', id: '', kind: '', video: null, instance: null, mountEl: null, poster: null };
        if (previous.video !== null) {
          try {
            previous.video.pause();
            previous.video.removeAttribute('src');
            previous.video.load();
          } catch {
            // A removed media element may already be inert.
          }
        }
        if (previous.instance !== null) {
          try {
            previous.instance.destroy({ releasePkgCache: true });
          } catch {
            // WebWallGL may have already torn its instance down after an error.
          }
        }
        if (mediaHost !== null) {
          try {
            mediaHost.replaceChildren();
          } catch {
            // The host was removed with the layer.
          }
        }
      }

      function ensureLayer() {
        if (layer !== null && layer.isConnected) return;
        const orphan = document.getElementById(LAYER_ID);
        if (orphan !== null) orphan.remove();
        layer = document.createElement('div');
        layer.id = LAYER_ID;
        layer.setAttribute('aria-hidden', 'true');
        mediaHost = document.createElement('div');
        mediaHost.className = 'dshwg-bg-media-host';
        const scrim = document.createElement('div');
        scrim.className = 'dshwg-bg-scrim';
        layer.append(mediaHost, scrim);
        document.body.prepend(layer);
        document.documentElement.setAttribute(ATTR, 'on');
      }

      function updateLayerStyle() {
        if (layer === null || snapshot.prefs === null) return;
        layer.style.setProperty('--dshwg-dim', String(snapshot.prefs.dim / 100));
        const [red, green, blue] = hexToRgb(snapshot.prefs.dimColor);
        layer.style.setProperty('--dshwg-scrim', `rgba(${red}, ${green}, ${blue}, ${(snapshot.prefs.dim / 100).toFixed(2)})`);
        if (mediaHost !== null) {
          const blur = snapshot.prefs.blur;
          mediaHost.style.filter = blur > 0 ? `blur(${blur}px)` : '';
          mediaHost.style.transform = blur > 0 ? `scale(${1 + blur * 0.012})` : '';
        }
      }

      function addPoster(item, className) {
        if (mediaHost === null || item.previewUrl === null) return null;
        const poster = document.createElement('img');
        poster.className = className;
        poster.src = item.previewUrl;
        poster.alt = '';
        poster.draggable = false;
        poster.decoding = 'async';
        mediaHost.appendChild(poster);
        return poster;
      }

      function ensureEngine() {
        if (typeof window.WebWallGL === 'object' && window.WebWallGL !== null && typeof window.WebWallGL.mount === 'function') {
          return Promise.resolve(window.WebWallGL);
        }
        if (enginePromise !== null) return enginePromise;
        enginePromise = new Promise((resolve, reject) => {
          const script = document.createElement('script');
          script.src = `${ROUTE}/vendor/webwallgl.js`;
          script.async = true;
          script.dataset.dshWallpaperGallery = 'engine';
          script.onload = () => {
            if (typeof window.WebWallGL === 'object' && window.WebWallGL !== null && typeof window.WebWallGL.mount === 'function') {
              resolve(window.WebWallGL);
            } else {
              enginePromise = null;
              reject(new Error('WebWallGL did not initialize.'));
            }
          };
          script.onerror = () => {
            enginePromise = null;
            script.remove();
            reject(new Error('WebWallGL script failed to load.'));
          };
          engineScript = script;
          document.head.appendChild(script);
        });
        return enginePromise;
      }

      function failMedia(gen, key, itemId, message) {
        if (disposed || media.gen !== gen || media.key !== key) return;
        failedKeys.add(key);
        update({ mediaError: { wallpaperId: itemId, message: humanError(message) } });
        media.key = `failed:${key}`;
        applyAll();
      }

      function syncPlayback() {
        if (disposed) return;
        const pause = shouldPause();
        if (media.video !== null) {
          if (pause) {
            media.video.pause();
          } else {
            const playing = media.video.play();
            if (playing && typeof playing.catch === 'function') {
              playing.catch(error => {
                if (error && (error.name === 'AbortError' || error.name === 'NotAllowedError')) return;
                // The video's error event owns the visible failure state.
              });
            }
          }
        }
        if (media.instance !== null) {
          try {
            if (pause) {
              if (!media.instance.paused) media.instance.pause();
            } else if (media.instance.paused) {
              media.instance.resume();
            }
          } catch {
            // A later WebWallGL error event, if any, reports the real failure.
          }
        }
      }

      async function mountEngine(item, state) {
        const gen = state.gen;
        try {
          const engine = await ensureEngine();
          if (disposed || media.gen !== gen) return;
          const instance = await engine.mount(state.mountEl, {
            source: engine.httpSource(item.projectUrl),
            fit: 'cover',
            scripts: false,
            webSandbox: 'strict',
            volume: 0,
            autoplay: !shouldPause(),
            mountTimeoutMs: 45000,
            autoQuality: true,
            localAssets: 'off',
            onError: error => {
              if (media.gen === gen) failMedia(gen, state.key, item.id, `WebWallGL: ${error && error.message ? error.message : error}`);
            },
          });
          if (disposed || media.gen !== gen) {
            try {
              instance.destroy({ releasePkgCache: true });
            } catch {
              // It never became the visible instance.
            }
            return;
          }
          state.instance = instance;
          media.instance = instance;
          if (state.poster !== null) {
            state.poster.remove();
            state.poster = null;
            media.poster = null;
          }
          if (snapshot.mediaError !== null && snapshot.mediaError.wallpaperId === item.id) {
            update({ mediaError: null });
          }
          syncPlayback();
        } catch (error) {
          if (disposed || media.gen !== gen) return;
          failMedia(gen, state.key, item.id, `WebWallGL: ${humanError(error)}`);
        }
      }

      function ensureMedia(item) {
        const key = `${item.id}|${item.kind}`;
        if (media.key === key) return;
        destroyMedia();
        const gen = media.gen;
        const state = {
          gen,
          key,
          id: item.id,
          kind: item.kind,
          video: null,
          instance: null,
          mountEl: null,
          poster: null,
        };
        media = state;
        if (failedKeys.has(key)) {
          addPoster(item, 'dshwg-bg-image dshwg-bg-poster');
          return;
        }
        if (item.kind === 'video') {
          const video = document.createElement('video');
          video.className = 'dshwg-bg-video';
          video.muted = true;
          video.defaultMuted = true;
          video.loop = true;
          video.playsInline = true;
          video.preload = 'auto';
          video.disablePictureInPicture = true;
          video.setAttribute('aria-hidden', 'true');
          video.poster = item.previewUrl || '';
          video.addEventListener('error', () => {
            failMedia(gen, key, item.id, 'The browser could not decode this video.');
          });
          state.video = video;
          media.video = video;
          video.src = item.mediaUrl;
          mediaHost.appendChild(video);
          return;
        }
        if (item.kind === 'image') {
          const image = document.createElement('img');
          image.className = 'dshwg-bg-image';
          image.alt = '';
          image.draggable = false;
          image.decoding = 'async';
          image.src = item.mediaUrl;
          image.addEventListener('error', () => {
            failMedia(gen, key, item.id, 'The browser could not decode this image.');
          });
          mediaHost.appendChild(image);
          return;
        }
        if (item.kind === 'web' || item.kind === 'scene') {
          state.poster = addPoster(item, 'dshwg-bg-image dshwg-bg-poster');
          media.poster = state.poster;
          const mountEl = document.createElement('div');
          mountEl.className = 'dshwg-bg-mount';
          state.mountEl = mountEl;
          media.mountEl = mountEl;
          mediaHost.appendChild(mountEl);
          void mountEngine(item, state);
        }
      }

      function applyAll() {
        if (disposed) return;
        try {
          const active = getActive();
          if (active === null) {
            destroyMedia();
            removeLayer();
            clearThemeTokens();
            return;
          }
          ensureLayer();
          updateLayerStyle();
          ensureThemeTokens();
          ensureMedia(active);
          syncPlayback();
        } catch (error) {
          const message = humanError(error);
          update({
            mediaError: {
              wallpaperId: snapshot.prefs && snapshot.prefs.wallpaperId ? snapshot.prefs.wallpaperId : '',
              message: `Background could not start: ${message}`,
            },
          });
        }
      }

      function onVisibilityChange() {
        if (!disposed) syncPlayback();
      }

      function schedulePersist() {
        if (disposed) return;
        if (saveTimer !== 0) window.clearTimeout(saveTimer);
        saveTimer = window.setTimeout(() => {
          saveTimer = 0;
          void persist();
        }, 160);
      }

      async function persist() {
        if (disposed || snapshot.prefs === null) return;
        const payload = snapshot.prefs;
        const seq = ++saveSeq;
        if (saveAbort !== null) saveAbort.abort();
        const abort = new AbortController();
        saveAbort = abort;
        try {
          const response = await fetch(`${ROUTE}/api`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
            signal: abort.signal,
          });
          let data = null;
          try {
            data = await response.json();
          } catch {
            // The status below still gives the useful failure.
          }
          if (!response.ok) throw new Error(data && data.error ? data.error : `HTTP ${response.status}`);
          if (disposed || seq !== saveSeq) return;
          update({ saveError: null });
        } catch (error) {
          if (disposed || seq !== saveSeq || (error && error.name === 'AbortError')) return;
          update({ saveError: humanError(error) });
        }
      }

      async function load(force) {
        const seq = ++loadSeq;
        if (force) update({ refreshing: true, loadError: null });
        else update({ phase: snapshot.catalog === null ? 'loading' : snapshot.phase, loadError: null });
        if (loadAbort !== null) loadAbort.abort();
        const abort = new AbortController();
        loadAbort = abort;
        try {
          const response = await fetch(`${ROUTE}/api${force ? '?refresh=1' : ''}`, {
            cache: 'no-store',
            headers: { Accept: 'application/json' },
            signal: abort.signal,
          });
          let data = null;
          try {
            data = await response.json();
          } catch {
            // A gateway HTML page or empty response is reported below.
          }
          if (!response.ok) throw new Error(data && data.error ? data.error : `HTTP ${response.status}`);
          if (data === null || typeof data !== 'object' || data.catalog === null || typeof data.catalog !== 'object' || !Array.isArray(data.catalog.wallpapers)) {
            throw new Error('The wallpaper service returned an invalid catalog.');
          }
          if (data.prefs === null || typeof data.prefs !== 'object') {
            throw new Error('The wallpaper service returned invalid saved settings.');
          }
          if (disposed || seq !== loadSeq) return;
          const prefs = normalizePrefs(data.prefs);
          if (force) failedKeys.clear();
          update({
            phase: 'ready',
            catalog: data.catalog,
            prefs,
            loadError: null,
            refreshing: false,
          });
          applyAll();
        } catch (error) {
          if (disposed || seq !== loadSeq || (error && error.name === 'AbortError')) return;
          update({
            phase: snapshot.catalog === null ? 'error' : 'ready',
            loadError: humanError(error),
            refreshing: false,
          });
          applyAll();
        }
      }

      function mutate(patch) {
        if (snapshot.prefs === null || disposed) return;
        const beforeId = snapshot.prefs.wallpaperId;
        const next = normalizePrefs({ ...snapshot.prefs, ...patch });
        if (next.wallpaperId !== beforeId) {
          failedKeys.delete(`${next.wallpaperId}|${(snapshot.catalog?.wallpapers.find(item => item.id === next.wallpaperId) || {}).kind}`);
        }
        update({ prefs: next });
        applyAll();
        schedulePersist();
      }

      function selectWallpaper(id) {
        const item = snapshot.catalog?.wallpapers.find(candidate => candidate.id === id);
        if (item === undefined || !item.supported) return;
        failedKeys.delete(`${item.id}|${item.kind}`);
        if (snapshot.mediaError !== null && snapshot.mediaError.wallpaperId === id) update({ mediaError: null });
        mutate({ wallpaperId: id, enabled: true, paused: false });
      }

      function setEnabled(enabled) {
        if (snapshot.prefs === null) return;
        if (!enabled) {
          mutate({ enabled: false });
          return;
        }
        if (getActive({ ...snapshot.prefs, enabled: true }, snapshot.catalog) !== null) {
          mutate({ enabled: true });
          return;
        }
        const first = snapshot.catalog?.wallpapers.find(item => item.supported);
        if (first === undefined) return;
        selectWallpaper(first.id);
      }

      function togglePaused() {
        if (snapshot.prefs === null || getActive() === null) return;
        mutate({ paused: !snapshot.prefs.paused });
      }

      function setDim(value) {
        mutate({ dim: clampInt(value, 0, 100, snapshot.prefs ? snapshot.prefs.dim : 40) });
      }

      function setBlur(value) {
        mutate({ blur: clampInt(value, 0, 16, snapshot.prefs ? snapshot.prefs.blur : 0) });
      }

      function setDimColor(value) {
        mutate({ dimColor: normalizeColor(value, snapshot.prefs ? snapshot.prefs.dimColor : '#04060a') });
      }

      function setTransparentPanels(value) {
        mutate({ transparentPanels: value === true });
      }

      function setPanelTransparency(value) {
        mutate({ panelTransparency: clampInt(value, 0, 100, snapshot.prefs ? snapshot.prefs.panelTransparency : 60) });
      }

      function refresh() {
        if (disposed || snapshot.refreshing || snapshot.phase === 'loading') return;
        void (async () => {
          if (saveTimer !== 0) {
            window.clearTimeout(saveTimer);
            saveTimer = 0;
            await persist();
          }
          await load(true);
        })();
      }

      function start() {
        document.addEventListener('visibilitychange', onVisibilityChange);
        void load(false);
      }

      function dispose() {
        if (disposed) return;
        disposed = true;
        if (saveTimer !== 0) window.clearTimeout(saveTimer);
        saveTimer = 0;
        if (loadAbort !== null) loadAbort.abort();
        if (saveAbort !== null) saveAbort.abort();
        document.removeEventListener('visibilitychange', onVisibilityChange);
        destroyMedia();
        removeLayer();
        clearThemeTokens();
        if (engineScript !== null) engineScript.remove();
        engineScript = null;
        enginePromise = null;
        listeners.clear();
      }

      return {
        getSnapshot,
        subscribe,
        getActive,
        start,
        dispose,
        refresh,
        selectWallpaper,
        setEnabled,
        togglePaused,
        setDim,
        setBlur,
        setDimColor,
        setTransparentPanels,
        setPanelTransparency,
      };
    }

    function Icon({ size = 16, children }) {
      return h('svg', {
        className: 'dshwg-icon',
        viewBox: '0 0 24 24',
        width: size,
        height: size,
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.8,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': 'true',
        focusable: 'false',
      }, children);
    }

    function ImageIcon({ size }) {
      return h(Icon, { size },
        h('rect', { x: 3, y: 4, width: 18, height: 16, rx: 2.5 }),
        h('circle', { cx: 8.2, cy: 9.3, r: 1.4 }),
        h('path', { d: 'M4 17l4.7-4.5 3.4 3.1 2.6-2.4L20 18' }));
    }

    function CheckIcon({ size }) {
      return h(Icon, { size }, h('path', { d: 'M5.5 12.5l4.1 4 8.9-9' }));
    }

    function RefreshIcon({ size }) {
      return h(Icon, { size },
        h('path', { d: 'M20 11a8 8 0 0 0-14.6-4.5L4 8' }),
        h('path', { d: 'M4 4v4h4' }),
        h('path', { d: 'M4 13a8 8 0 0 0 14.6 4.5L20 16' }),
        h('path', { d: 'M20 20v-4h-4' }));
    }

    function Switch({ checked, disabled, onChange, t, label, describedBy, controls }) {
      return h('button', {
        type: 'button',
        role: 'switch',
        'aria-checked': checked,
        'aria-label': label || t('enabled'),
        'aria-describedby': describedBy,
        'aria-controls': controls,
        className: 'dshwg-switch',
        disabled,
        onClick: () => { if (!disabled) onChange(!checked); },
      },
      h('span', { className: 'dshwg-switch-track', 'aria-hidden': 'true' },
        h('span', { className: 'dshwg-switch-thumb' })),
      h('span', null, checked ? t('on') : t('off')));
    }

    function Slider({ label, value, min, max, unit, disabled, onChange }) {
      return h('label', { className: 'dshwg-slider' },
        h('span', { className: 'dshwg-slider-head' },
          h('span', null, label),
          h('span', { className: 'dshwg-slider-value' }, `${value}${unit}`)),
        h('input', {
          className: 'dshwg-range',
          type: 'range',
          min,
          max,
          step: 1,
          value,
          disabled,
          'aria-label': label,
          onChange: event => onChange(Number(event.currentTarget.value)),
        }));
    }

    function ColorField({ label, value, disabled, onChange }) {
      return h('label', { className: 'dshwg-slider' },
        h('span', { className: 'dshwg-slider-head' },
          h('span', null, label),
          h('span', { className: 'dshwg-slider-value' }, String(value).toUpperCase())),
        h('input', {
          className: 'dshwg-color',
          type: 'color',
          value,
          disabled,
          'aria-label': label,
          onChange: event => onChange(event.currentTarget.value),
        }));
    }

    function safeT(t) {
      return (key) => {
        try {
          return t(key);
        } catch {
          return key;
        }
      };
    }

    function makeSection(controller) {
      return function WallpaperSection(props) {
        const t = safeT(props.t);
        const state = React.useSyncExternalStore(controller.subscribe, controller.getSnapshot, controller.getSnapshot);
        const panelHintId = React.useId();
        const panelSliderId = React.useId();
        const { phase, catalog, prefs, loadError, saveError, refreshing, mediaError } = state;
        const items = catalog && Array.isArray(catalog.wallpapers) ? catalog.wallpapers : [];
        const stats = catalog && catalog.stats ? catalog.stats : { total: items.length, supported: 0, unsupported: 0 };
        const active = controller.getActive();
        const anySupported = items.some(item => item.supported);

        const header = h('div', { className: 'dshwg-head' },
          h('div', { className: 'dshwg-heading' },
            h('h2', { className: 'dshwg-title' }, t('title')),
            h('p', { className: 'dshwg-desc' }, t('description'))),
          h('button', {
            type: 'button',
            className: 'dshwg-btn',
            disabled: refreshing || phase === 'loading',
            onClick: controller.refresh,
          },
          h(RefreshIcon, { size: 14 }),
          h('span', null, refreshing ? t('scanning') : t('rescan'))));

        const blocks = [header];

        if (loadError !== null) {
          blocks.push(h('div', { className: 'dshwg-alert', role: 'alert' },
            h('span', { className: 'dshwg-alert-title' }, t('loadFailed')),
            h('span', { className: 'dshwg-alert-detail' }, `${t('loadErrorPrefix')}${loadError}`),
            catalog === null && h('div', null,
              h('button', { type: 'button', className: 'dshwg-btn', disabled: refreshing, onClick: controller.refresh }, t('retry')))));
        }

        if (catalog === null) {
          if (phase === 'loading' || refreshing) {
            blocks.push(h('div', { className: 'dshwg-loading', role: 'status', 'aria-live': 'polite' },
              h('span', { className: 'dshwg-spinner', 'aria-hidden': 'true' }),
              h('span', null, t('loading'))));
          }
          return h('div', { className: 'dshwg-section' }, blocks);
        }

        const sources = [];
        if (Array.isArray(catalog.sources)) {
          for (const source of catalog.sources) {
            if (!source || typeof source.source !== 'string') continue;
            if (sources.length > 0) sources.push(h('span', { key: `sep-${source.source}`, className: 'dshwg-stat-sep', 'aria-hidden': 'true' }, '·'));
            sources.push(h('span', { key: `src-${source.source}`, className: 'dshwg-stat' },
              h('strong', null, String(source.count)), ` ${t(`source.${source.source}`)}`));
          }
        }
        blocks.push(h('div', {
          className: 'dshwg-stats',
          'aria-label': `${stats.supported} ${t('available')}, ${stats.total} ${t('projects')}`,
        },
          h('span', { className: 'dshwg-stat' }, h('strong', null, String(stats.supported)), ` ${t('available')}`),
          stats.unsupported > 0 && h('span', { className: 'dshwg-stat' },
            h('strong', null, String(stats.unsupported)), ` ${t('kind.unsupported')}`),
          sources.length > 0 && h('span', { className: 'dshwg-stat-sep', 'aria-hidden': 'true' }, '·'),
          ...sources));

        const chosen = prefs !== null && prefs.wallpaperId !== null
          ? items.find(item => item.id === prefs.wallpaperId)
          : undefined;
        const currentText = active !== null
          ? active.title
          : chosen !== undefined && chosen.supported
            ? chosen.title
            : chosen !== undefined
              ? t('missingSelection')
              : t('noCurrent');
        const enabledChecked = prefs !== null && prefs.enabled === true;
        const hasActive = active !== null;
        const panelTransparent = prefs !== null && prefs.transparentPanels === true;

        blocks.push(h('div', { className: 'dshwg-controls' },
          h('div', { className: 'dshwg-enable-row' },
            h('div', null,
              h('div', { className: 'dshwg-label' }, t('enabled')),
              h('div', { className: 'dshwg-hint' }, t('enabledHint'))),
            h(Switch, {
              checked: enabledChecked,
              disabled: !anySupported && !enabledChecked,
              onChange: controller.setEnabled,
              t,
            })),
          h('div', { className: 'dshwg-current' },
            h('span', null, `${t('current')}:`),
            h('strong', null, currentText)),
          (!prefs || prefs.wallpaperId === null) && h('div', { className: 'dshwg-hint' }, t('choose')),
          h('div', { className: 'dshwg-actions' },
            h('button', {
              type: 'button',
              className: 'dshwg-btn',
              disabled: !hasActive,
              onClick: controller.togglePaused,
            }, prefs && prefs.paused ? t('resume') : t('pause')),
            enabledChecked && h('button', {
              type: 'button',
              className: 'dshwg-btn dshwg-btn-quiet',
              onClick: () => controller.setEnabled(false),
            }, t('useDefault'))),
          h('div', { className: 'dshwg-sliders' },
            h(Slider, {
              label: t('dim'),
              value: prefs ? prefs.dim : 40,
              min: 0,
              max: 100,
              unit: t('unitPercent'),
              disabled: !hasActive,
              onChange: controller.setDim,
            }),
            h(ColorField, {
              label: t('dimColor'),
              value: prefs ? prefs.dimColor : '#04060a',
              disabled: !hasActive,
              onChange: controller.setDimColor,
            }),
            h(Slider, {
              label: t('blur'),
              value: prefs ? prefs.blur : 0,
              min: 0,
              max: 16,
              unit: t('unitPx'),
              disabled: !hasActive,
              onChange: controller.setBlur,
            })),
          prefs && active !== null && prefs.dim === 0 && h('div', { className: 'dshwg-hint' }, t('dimZeroHint')),
          prefs && active !== null && prefs.dim > 85 && h('div', { className: 'dshwg-hint' }, t('dimFullHint')),
          h('div', { className: 'dshwg-divider', 'aria-hidden': 'true' }),
          h('div', { className: 'dshwg-enable-row' },
            h('div', null,
              h('div', { className: 'dshwg-label' }, t('transparentPanels')),
              h('div', { className: 'dshwg-hint', id: panelHintId }, t('transparentPanelsHint'))),
            h(Switch, {
              checked: panelTransparent,
              disabled: !hasActive,
              onChange: controller.setTransparentPanels,
              t,
              label: t('transparentPanels'),
              describedBy: panelHintId,
              controls: panelTransparent ? panelSliderId : undefined,
            })),
          panelTransparent && h('div', { className: 'dshwg-panel-slider', id: panelSliderId },
            h(Slider, {
              label: t('panelTransparency'),
              value: prefs ? prefs.panelTransparency : 60,
              min: 0,
              max: 100,
              unit: t('unitPercent'),
              disabled: !hasActive,
              onChange: controller.setPanelTransparency,
            }))));

        if (saveError !== null) {
          blocks.push(h('div', { className: 'dshwg-alert', role: 'alert' },
            h('span', { className: 'dshwg-alert-title' }, t('saveFailed')),
            h('span', { className: 'dshwg-alert-detail' }, saveError)));
        }
        if (mediaError !== null && active !== null && mediaError.wallpaperId === active.id) {
          blocks.push(h('div', { className: 'dshwg-alert', role: 'status' },
            h('span', { className: 'dshwg-alert-title' }, t('mediaFailed')),
            h('span', { className: 'dshwg-alert-detail' }, mediaError.message)));
        }

        if (items.length === 0) {
          blocks.push(h('div', { className: 'dshwg-empty' },
            h('h3', { className: 'dshwg-empty-title' }, t('emptyTitle')),
            h('p', { className: 'dshwg-empty-body' }, t('emptyBody'))));
        } else {
          const galleryCards = items.map(item => {
            const selected = prefs !== null && prefs.wallpaperId === item.id && item.supported;
            const kindLabel = t(`kind.${item.kind}`);
            return h('button', {
              key: item.id,
              type: 'button',
              className: 'dshwg-card',
              disabled: !item.supported,
              'aria-pressed': item.supported ? selected : undefined,
              'aria-label': item.supported ? `${item.title}, ${kindLabel}, ${t(`source.${item.source}`)}` : `${item.title}, ${kindLabel}`,
              title: item.supported ? item.title : t('unsupportedHint'),
              onClick: () => { if (item.supported) controller.selectWallpaper(item.id); },
            },
            h('span', { className: 'dshwg-thumb' },
              item.previewUrl !== null
                ? h('img', { src: item.previewUrl, alt: '', loading: 'lazy', decoding: 'async', draggable: false })
                : h('span', { className: 'dshwg-noart' }, h(ImageIcon, { size: 28 })),
              h('span', { className: 'dshwg-kind' }, kindLabel),
              selected && h('span', { className: 'dshwg-check' }, h(CheckIcon, { size: 12 }))),
            h('span', { className: 'dshwg-card-title' }, item.title),
            h('span', { className: 'dshwg-card-meta' }, t(`source.${item.source}`)));
          });

          blocks.push(h('div', { className: 'dshwg-gallery' },
            h('div', { className: 'dshwg-gallery-head' },
              h('h3', { className: 'dshwg-gallery-title' }, t('library')),
              h('span', { className: 'dshwg-gallery-count' }, `${stats.supported} / ${stats.total}`)),
            h('div', { className: 'dshwg-grid', role: 'group', 'aria-label': t('library') }, ...galleryCards)));
        }

        blocks.push(h('p', { className: 'dshwg-note' }, t('sceneNote')));
        return h('div', { className: 'dshwg-section' }, blocks);
      };
    }

    function WallpaperNavIcon({ size = 16 }) {
      return h(ImageIcon, { size });
    }

    return {
      inject: ['slots', 'locale', 'theme'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, STRINGS), 'wallpaper-gallery locale');
        ctx.effect(() => {
          const style = document.createElement('style');
          style.id = 'dsh-wallpaper-gallery-style';
          style.textContent = CSS;
          document.head.appendChild(style);
          return () => style.remove();
        }, 'wallpaper-gallery styles');

        const controller = createController(ctx);
        ctx.effect(() => {
          controller.start();
          return () => controller.dispose();
        }, 'wallpaper-gallery controller');

        const t = ctx.locale.bind(NS);
        ctx.slots.inject('settings.section', () => ctx.slots.register({
          name: 'settings.section',
          id: SECTION_ID,
          order: 85,
          label: () => t('title'),
          locale: NS,
        }, makeSection(controller)));

        ctx.slots.inject('settings.section.icon', () => ctx.slots.register({
          name: 'settings.section.icon',
          id: SECTION_ID,
          order: 85,
        }, WallpaperNavIcon));
      },
    };
  },
});
