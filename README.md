# DSH Wallpaper Gallery

在 DSH 内使用本机 Wallpaper Engine 壁纸的轻量插件。它不修改 Wallpaper Engine 的设置，也不会把壁纸或截图上传到网络。

## 安装

需要 DSH Desktop / Web 0.3.x 或 0.4.x（已在 `0.3.0-rc.5` 与 `0.4.0-rc.2` 验证）和本机已安装的 Wallpaper Engine。

### 在 DSH 内直接安装（推荐）

1. 打开 DSH 左侧的「插件」页面，点击右上角「添加插件」（英文界面为 **Plugins → Add plugin**）。
2. 输入包名：

   ```text
   dsh-wallpaper-gallery
   ```

3. 点击安装并等待完成，插件会自动启用。打开 **设置 → 壁纸** 选择一张壁纸即可。

包会从 npm registry（或 DSH 配置的镜像）下载，不需要 Git，也不需要先克隆仓库。

### 通过 Git 地址安装

1. 打开 DSH 左侧的「插件」页面，点击右上角「添加插件」（英文界面为 **Plugins → Add plugin**）。
2. 在主题/包名输入框里粘贴 Git 地址：

   ```text
   git+ssh://git@github.com/yegh2/dsh-wallpaper-gallery.git
   ```

   也可以尝试 HTTPS 形式（取决于当前网络能否访问 `github.com`）：

   ```text
   git+https://github.com/yegh2/dsh-wallpaper-gallery.git
   ```

3. 点击安装并等待完成，插件会自动启用。打开 **设置 → 壁纸** 选择一张壁纸即可。

DSH 的「添加插件」也支持 Git 地址。SSH 地址要求本机已配置 GitHub SSH 密钥；如果网络能正常访问 GitHub，直接使用 HTTPS 地址即可。

### 从本地目录安装

1. 克隆本仓库到本地任意目录：

   ```powershell
   git clone https://github.com/yegh2/dsh-wallpaper-gallery.git
   ```

2. 在 DSH 中打开「插件」页面，点击「添加插件」（英文界面为 **Plugins → Add plugin**），选择刚克隆的 `dsh-wallpaper-gallery` 目录。
3. 插件安装后会自动启用。打开 **设置 → 壁纸** 选择一张壁纸即可。

这是本地 bundle，不需要构建，也不需要 `npm install`。

## 使用方法

1. 打开 DSH 的 **设置 → 壁纸**（英文界面为 **Settings → Wallpaper**）。
2. 从壁纸库中选择一张壁纸。选中后动态背景会自动开启。
3. 可以关闭“壁纸背景”开关、暂停/继续播放、调整遮罩强度（0%–100%）、遮罩颜色与模糊，或点击“恢复 DSH 默认背景”。主界面不再叠加 DSH 的深色/浅色底色，遮罩直接覆盖在壁纸上。
4. 输入框、设置窗口、消息气泡、卡片等保持原来的主题底色；需要让它们更透明时，打开“让其他面板透明”，再用“面板透明度”滑块调节（100% 为完全透明）。
5. 新增或移除 Wallpaper Engine 壁纸后，点击“重新扫描”。

遮罩强度为 **0%** 时不会显示遮罩，主界面保持透明，只留下壁纸和界面文字/控件；滑块直接控制遮罩层的不透明度，看到的背景就是遮罩颜色叠加在壁纸上的结果。强度接近或达到 **100%** 时遮罩会完全盖住壁纸。主界面不使用 DSH 的底色；输入框、设置窗口、面板、消息气泡和卡片保持 DSH 原来的深色/浅色底色，不受遮罩强度影响。未开启“让其他面板透明”时这些面板保持原来的底色；开启后由“面板透明度”滑块控制（100% 为完全透明）。菜单和悬浮提示等浮层保持可读底色。使用很亮的遮罩颜色（尤其是接近或达到 100%）时，建议同时把 DSH 切换到浅色主题，避免深色主题的浅色文字对比不足。

关闭“壁纸背景”或点击“恢复 DSH 默认背景”只会停用背景并保留上次选择；之后重新打开开关会恢复这张壁纸。

设置会保存在 `$DSH_HOME/plugins-data/dsh-wallpaper-gallery/state.json`；一般位于 `C:\Users\<用户名>\.dsh\plugins-data\dsh-wallpaper-gallery\state.json`。因此重启 DSH 或更换本机端口后仍会保留。

## 支持的壁纸

| Wallpaper Engine 项目类型 | 显示方式 |
| --- | --- |
| Video（MP4 / WebM / M4V） | 使用浏览器原生 `<video>` 静音循环播放 |
| Image / GIF | 静态图片直接显示 |
| Web | 由内置的 WebWallGL 在隔离层中加载 |
| Scene（`scene.json`、`scene.pkg`） | 由 WebWallGL 实时渲染；如渲染失败则退回预览图 |
| Application 等其它类型 | 不执行，只在壁纸库中显示预览 |

Web 和场景壁纸由 [WebWallGL](https://github.com/oneincase/webwallgl) 3.3.0 渲染（MIT 许可证，许可证原文在 `vendor/WEBWALLGL-LICENSE.txt`）。本插件调用它时关闭了 SceneScript（`scripts: false`），并使用 `webSandbox: 'strict'`；依赖场景脚本或同源 `localStorage` 的壁纸可能表现不完整。为保证界面可读，建议保留默认的遮罩值。

## 自动发现位置

插件启动后会用当前用户的环境读取 Steam 注册表路径和 `libraryfolders.vdf`，并扫描：

- 所有 Steam 库中的 `steamapps/workshop/content/431960`（Wallpaper Engine 创意工坊项目）；
- Wallpaper Engine 安装目录的 `projects/defaultprojects`（内置项目）；
- Wallpaper Engine 安装目录的 `projects/myprojects`（用户自己的项目）。

如果需要加入非 Steam 位置的壁纸，可在启动 DSH 前设置环境变量 `DSH_WALLPAPER_GALLERY_DIRS`，用 Windows 分号分隔多个项目目录或项目集合目录，例如 `D:\Wallpapers;E:\MoreWallpapers`。插件只会读取其中的 `project.json`、入口文件和预览图，不会写入这些目录。

## 安全与清理

- 壁纸库、媒体与 WebWallGL 脚本通过 DSH 的 HTTP 服务提供；媒体与 API 使用 DSH 的正常认证。
- WebWallGL 所需的项目资源使用每次启动随机生成的 URL 能力令牌，并在沙箱中加载。
- 关闭“壁纸背景”会立即移除背景层与主题覆盖层；卸载或停用插件时还会移除注入的样式与事件监听器。
- 壁纸只在本机由 DSH 前端读取；此插件没有上传或联网下载壁纸的功能。

## 已知限制

- 场景渲染的兼容性取决于 WebWallGL 3.3.0 与显卡的 WebGL2 支持；个别场景可能只能显示预览图。
- SceneScript 被默认关闭。打开不可信壁纸的脚本不是本插件提供的选项。
- 壁纸会保持静音；网页/场景壁纸内部的音频也通过 WebWallGL 的音量设置保持静音。
- 仅面向 DSH Desktop / Web 的浏览器页面，不适用于无浏览器界面的 Headless DSH。

## 许可证

本插件自身代码以 [MIT License](LICENSE) 发布。内置的 WebWallGL 3.3.0 版权归其作者所有，许可证见 [vendor/WEBWALLGL-LICENSE.txt](vendor/WEBWALLGL-LICENSE.txt)。

本项目是社区插件，与 Wallpaper Engine 或 DeepSeek 官方无关。
