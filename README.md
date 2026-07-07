# Space Apps — Galaxy Explorer + Math Pup
双模式版本：**有网直接访问，访问过一次后无网也能用** (online URL + full offline after first visit)

## 文件 Files
- `index.html` — Galaxy Explorer 银河/太阳系/地月教学
- `math-pup.html` — Math Pup 儿童数学 + 造句
- `sw.js` — Service Worker（离线缓存核心）
- `manifest.webmanifest` + `icons/` — 主屏图标与 PWA 配置

## 一、发布到网上（一次性，5 分钟）Deploy once

### 方式 A：GitHub Pages（推荐，免费永久）
1. 在 github.com 新建一个仓库，例如 `space-apps`（Public）
2. 把本文件夹里的所有文件上传到仓库根目录（网页端 Add file → Upload files 即可）
3. 仓库 Settings → Pages → Source 选 `main` 分支 `/ (root)` → Save
4. 一分钟后得到网址：`https://你的用户名.github.io/space-apps/`

### 方式 B：Netlify Drop（最快，拖拽即完成）
打开 https://app.netlify.com/drop ，把整个文件夹拖进去，立刻得到一个 https 网址。

> 必须是 **https** 网址（以上两种都是），Service Worker 才会生效。

## 二、装到 iPad 上 Install on iPad

**有网环境（推荐路径）：**
1. iPad Safari 打开你的网址
2. 首次打开时 Service Worker 自动把整个应用（含全部图片、语音、序列帧）缓存到本机
3. 点分享按钮 □↑ → **添加到主屏幕 Add to Home Screen**
4. 完成。之后**开飞行模式照常使用**，星星/贴纸进度也会保存
5. Math Pup 同理：打开 `你的网址/math-pup.html` → 添加到主屏幕（图标是小狗爪印）

**完全无网环境（备用路径）：**
AirDrop 单个 html 文件到 iPad → 存到"文件" → 点开即可运行（走"文件"预览，无主屏图标）。
适合临时应急；长期使用推荐上面的 PWA 路径。

## 三、联网更新（自动）Updating
本包采用「页面网络优先」策略：
- **有网时打开 App = 自动获取最新版**（同时静默刷新本机缓存），无需用户做任何事
- **无网时打开 = 3 秒内回落到缓存版**，照常离线运行
发布新版只需一步：**替换仓库里的 html 文件并提交**（GitHub 网页端 Upload files 覆盖即可）。
只有当你增删了文件（如新图标）才需要顺手把 `sw.js` 的 `VERSION` +1。
GitHub Pages 生效约 1 分钟；iPad 端下次联网打开即为新版。

## 常见问题
- **中文语音没声音？** iPad 设置 → 辅助功能 → 朗读内容 → 声音 → 中文，下载一次即可（之后离线可用）。
- **图标没显示？** 添加主屏幕时 iOS 会读取 `apple-touch-icon`，确认 icons 文件夹已一起上传。
