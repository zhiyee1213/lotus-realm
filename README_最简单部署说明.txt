莲境多人公共世界｜Replit 部署包

这是为 Replit ZIP 导入准备的 Node.js + Express + Socket.IO 项目。
不需要 GitHub，也不需要 Cloudflare。

操作：
1. 打开 https://replit.com/import
2. 登录/注册 Replit。
3. 选择 ZIP 导入（Import from ZIP），上传本 ZIP。
4. 导入后点击 Run，等待依赖安装和服务器启动。
5. 预览正常后，在 Replit 的 Publishing 工具中选择 Autoscale 或 Reserved VM，按页面提示发布。
6. 发布成功后复制 *.replit.app 公共网址给朋友。

注意：
- Replit 发布/运行可能产生费用；发布前请检查页面显示的价格和用量，不要确认不清楚的付费项目。
- 不要选择 Static，因为本游戏需要 Socket.IO 实时多人后端。
- 这是初步多人版本：同步玩家位置、方向、在线人数和部分互动事件；还不是完整商业级多人游戏。
- 聊天 UI 不提供。
- 当前服务器内存保存在线玩家状态；服务器重启后不会保留玩家状态。
