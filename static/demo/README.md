# 浏览器演示

打开任一 HTML 文件即可开始。输入由 `liwenjson.js` 在浏览器内处理，该文件由 [MoonBit 浏览器入口](../../code/examples/web/main.mbt) 编译生成。

| 文件 | 内容 |
| --- | --- |
| [index.html](index.html) | 修复工作台、工具声明校验、流式回放、规则索引、就绪曲线与 CLI |
| [live.html](live.html) | 四个流式场景、进度与重试切换，以及接入配置 |
| [mcp.html](mcp.html) | 客户端配置、拒绝与重发、JSON-RPC 往返记录 |

## 本地与线上

在仓库根目录启动静态服务：

```bash
python3 -m http.server 8000 -d static/demo
```

从 `http://127.0.0.1:8000/` 进入首页。`pages.yml` 发布整个演示目录。[线上演示](https://wenhuang2333.github.io/LIWENJSON/)

`theme.css` 定义共用配色与界面样式，各页面的脚本负责交互，样本及协议记录由独立脚本提供。`mcp-fixtures.js` 保存 CLI 配置与 JSON-RPC 样例。若修改了浏览器入口或 MoonBit 引擎，可用 `bash static/demo/build.sh` 更新 `liwenjson.js`。

## 历史记录

现有图片、GIF 和录屏记录的是重构前的页面。MCP 会话原文保留录制时的服务名和工具名。

| 记录 | 文件 |
| --- | --- |
| 控制台和接入页截图 | [控制台](screenshot.png) · [MCP](mcp-screenshot.png) · [接入面](surfaces-poster.png) |
| 流式演示录屏 | [MP4](demo.mp4) · [GIF](live-demo.gif) |
| MCP 往返 | [静态记录](mcp-demo.png) · [动图](mcp-demo.gif) |
| Claude Code 原始会话 | [事件流](mcp-claude-session.txt) · [录制说明](mcp-claude/README.md) |

媒体生成命令见 [生成器说明](../../code/tests/media/README.md)。
