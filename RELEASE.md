# 更新步骤

1. 优先在 Windows 上用 Chrome、Edge 验证最新版。Windows 不可用时，使用实际可用的 Chromium 浏览器并注明环境。必须验收直接打开单文件、托管打开及窄屏布局。这一步通过才替换 `docs/demo/index.html`，按原始字节复制，不另存历史版本。
2. 更新 `docs/demo/index.html` 左上角版本号、`docs/assets/release.js` 的版本号和日期，并把同一版本写入 `README.md` 和 `CHANGELOG.md`。有明确用户可见的新功能并通过验收后加次版本号；小修和文档更新并入下个实质版本，不为它们单独升号。未通过验收时不增加版本号。用 SHA-256 核对 `docs/demo/index.html` 与已验证的原始产物完全一致：
   - PowerShell：`Get-FileHash -Algorithm SHA256 -LiteralPath 'docs/demo/index.html'`
   - Linux：`sha256sum docs/demo/index.html`
3. 从仓库根目录用 `python3 -m http.server 8000 --bind 127.0.0.1 --directory docs` 预览主页，确认点击才加载演示；试玩「蝴蝶刀 → 并排对比 → B 选择变体 2」并在窄屏检查。确认「独立打开图鉴」和 HTML 下载也能正常用，且主页、独立页面及离线 HTML 显示相同版本号。原始 HTML 是 Windows-1252；托管时由浏览器按此编码打开，勿另存为 UTF-8。
4. 在已授权的 GitHub 仓库和分支提交本次变更文件，提交说明写明版本号和用户能看见的变化。需要里程碑时再创建标签；不要为了留历史复制项目或旧版 HTML。部署配置和访问权限在仓库设置中单独管理。

不要提交本机路径、凭据、浏览器测试资料或记录。发布到公开网页前，应确认图鉴内第三方游戏素材的再分发权限。

这是 CS2 独立包。更新前需确认没有其他游戏的条目、脚本或嵌入素材；并单独确认保留的第三方数据的公开权利。
