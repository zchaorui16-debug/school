# school
帮助太原学院去解决新生问题

## 太原学院汾东校区 · 3D 数字校园 V0.25

[打开数字校园](https://zchaorui16-debug.github.io/school/)

手机左下角摇杆控制行走，推到底跑步，滑动画面转向。可用「快速到达」跳转到 17 个地点，或点「3D 模型」查看全校。电脑上可使用 WASD 移动，按住 Shift 跑步，按 M 切换视角。

首次打开需下载约 25 MB，建议使用支持 WebGL 2 的新版浏览器。部分建筑、台阶与绿化为示意，实际通行请以现场为准。

网页已构建，可通过 HTTP 静态服务器运行。修改 src 下的代码后，在仓库根目录执行 `npm install` 和 `npm run build`，同步提交生成的 walk.js 和 viewer.js。assets 目录中的 bin 文件为 gzip 压缩的模型、通行数据和全校查看器。
