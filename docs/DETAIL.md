# Dreamirror

在 DeepSeek Harness 中生成 AI 图片和视频，并查询任务状态与账户余额。

## 能力

- 生成图片、图生图、参考图生图
- 文生视频、图生视频、参考视频生成
- 查询、取消生成任务
- 查询当前可用模型和账户余额

## 使用

1. 安装并启用 Dreamirror 插件。
2. 打开 **设置 → Dreamirror**，填写 Dreamirror 整站 API Key 并保存；也可以通过 DeepSeek Harness 的凭据文件设置 `DREAMIRROR_API_KEY`。
3. 在会话中直接描述要生成的图片或视频，例如：

```text
请调用 Dreamirror 生成一张 16:9 的图片：雨夜窗台上的一只橘猫。
```

```text
请调用 Dreamirror 让上面这张图片里的这只柯基生成 2 秒、480P 的跑动视频，完成后把视频链接发给我。
```

## 凭据

API Key 通过 DeepSeek Harness 的 credentials 服务解析，不会写入本插件。默认凭据文件为 `$DSH_HOME/.credentials.yaml`，也可以使用启动环境变量 `DREAMIRROR_API_KEY`。

## 限制

- 本地视频/音频文件需要先变成可公开访问的 HTTPS URL。
- 生成会消耗 Dreamirror 账户余额。
- 当前插件不提供 Dreamirror 网页界面，只提供 MCP 工具和技能说明。
