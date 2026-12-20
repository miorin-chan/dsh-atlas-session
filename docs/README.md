# 项目文档

- [产品设计](../DESIGN.md)：主题定位、成员范围与成功标准。
- [中文使用说明](../README.zh.md) · [English README](../README.md)

## 使用

- [下一步提示](../../dsh-next-actions/README.zh.md)。
  点回复下方的建议，把它填入输入框继续编辑。
- [结语笔记](../../dsh-session-caesura/README.zh.md)。
  一轮结束后，点发送按钮旁的 `𝄽`，把草稿存为当前浏览器里的私人笔记。
- [切换智能体预设](../../dsh-agent-preset-switch/README.zh.md)。
  会话空闲时，从标题栏或用 `/agent-preset-switch` 选择预设。
- [模型预设](../../dsh-model-presets/README.zh.md)。
  从输入框的模型菜单中保存或选用模型和推理等级。
  展开「插件 → 会话模块化改良计划 → 模型预设」，可以从最近 50 个主对话用过的组合中添加预设。
  添加后保留当前会话的选择。
- [会话声音提醒](../../dsh-session-sounds/README.zh.md)。
  在 macOS 桌面端，回复完成或会话等你响应时播放提示音。
- [持久未读会话](../../dsh-session-unread/README.zh.md)。
  重启 DSH 后保留未读会话标记，并可在成员设置中选择滚到底部、窗口内连续停留指定秒数、回复或仅手动标记后才清除未读。
- [会话标题历史](../../dsh-session-title-history/README.zh.md)。
  在侧栏打开会话行的 `⋯` 菜单，选择 **标题历史**，查看标题何时生成或修改；点过去标题右侧的 `↗` 可把它设回当前标题，
  对话里的 Agent 也能用 `session_title_history` 工具设回。

- [君子未言](../../dsh-session-rewind/README.zh.md)。
  在普通用户消息的复制按钮左侧点回退图标，可将该轮消息放回输入框并归档原对话。

- [引用到新对话](../../dsh-session-mention/README.zh.md)。
  在任一已完成的助手回复下方，点 **Fork** 左侧带引号的分支图标，
  将当前会话的原生标题引用追加到同一工作区的新对话草稿末尾，并打开新对话。
  要收集多个对话，按住 ⌘（非 Mac 用 Ctrl）点击，追加引用后会留在当前页。
  在同一工作区的其他对话中重复操作，最后松开按键再点一次，或直接打开新对话。
  引用指向整个会话。同一会话只添加一次，草稿不会自动发送。

- [查看归档会话](../../dsh-archived-session-viewer/README.zh.md)。
  在侧栏显示归档会话后，可查看的归档行会在悬浮卡片中提示「已归档 · 可只读查看」。
  单击该行，或在该行获得焦点后按 Enter 或空格键。
  也可在 `⋯` 菜单中选「查看归档会话」。会话在 DSH 主区域以只读方式打开，保持归档。
  点返回箭头或在只读面板内按 Esc 可回到原页面，原对话和草稿保留。
  启用「引用到新对话」时，点 ↙ 可回看归档的原会话，点「↗ 被引用于」可回看归档的后续对话。
  如果还启用了「工作区切换」，可在平铺列表或工作区树中点击归档行，或选中后按回车。
  停用查看器后，指向归档会话的引用链接会隐藏，两个列表中的归档行仅高亮。

- [消息翻译](../../dsh-message-translate/README.zh.md)。
  在用户消息或助手回复的操作行点翻译图标，用 DSH 已配置的 LLM 流式翻译该条消息并在下方以 Markdown 显示译文，
  支持切换目标语言和模型。

- [排队发送提示](../../dsh-composer-queue-indicator/README.zh.md)。
  会话忙碌时，若 Enter 会将草稿加入队列，按钮就显示排队图标。
  按住 Cmd 或 Ctrl 时预览 Mod+Enter 的互补动作，点击和快捷键行为不变。

- [入木三分](../../dsh-auto-pin-session/README.zh.md)。
  发出首条消息时，新会话才会自动加入侧栏置顶区。
  手动取消置顶后，继续发送或重开会话都不会重新置顶。

- [会话提炼](../../dsh-session-distill/README.zh.md)。
  在已完成回复的 **Fork** 旁点击 **提炼** 图标，或执行 `/distill`，按骨架、
  摘要或详细档位将对话截至任一已完成轮次提炼为同工作区的结构化新会话，不调用模型且原会话保持不变。

## 兼容条件

需要 DeepSeek Harness `>=0.3.0-rc.4 <0.3.1-0` 的 Web 界面或桌面端。

## 安装

1. 从工作区根运行 `node tools/dsh-plugin-ts/prepare.mts plugins/dsh-atlas-session`，构建聚合包和本地成员。
2. 如果目标 profile 已单独安装任何成员，记下开关状态，再移除独立安装的包，避免行 ID 重复。
3. 在 **插件 → 添加插件** 选择聚合包目录，然后在新卡片恢复各成员的开关状态。

[聚合清单](../aggregate.yml)声明源插件的顺序和来源。
「持久未读会话」「引用到新对话」「查看归档会话」「入木三分」与「会话提炼」通过 `link:` 使用同工作区源码，
其余九个成员固定为注册表版本。
查看归档会话无需安装「工作区模块化改良计划」。
「切换智能体预设」沿用行 ID `dsh-preset-switch`，已有的开关设置继续生效。
本地开发快照可以单独切换成员来源。生成器复制源插件的行 ID 与初始配置。
卡片的启停由 profile 的 bundle 选择管理，卡内开关按行 ID 管理。

## 维护

在 `package.json` 声明的 Node.js 版本上运行 `pnpm install`。
`npm run build` 调用 `@miorin/dsh-aggregate` 生成成员列表、聚合入口与 patch，再构建运行文件。
`npm test` 重新生成并校验，`npm run check` 校验清单、测试、类型、产物和宿主版本。
新增或升级成员时，先更新[聚合清单](../aggregate.yml)。
对注册表成员，用 `pnpm add --save-exact --ignore-scripts <包名>@<版本>` 装齐新版本。
对 `link:` 成员，先构建该成员的本地源码。
再执行 `npm run build` 与 `pnpm install`，同步提交依赖清单、锁文件和 patch。

联调本地成员时，先在各成员的检出目录构建，再用聚合包 `node_modules` 里的本地链接，成员版本须匹配固定版本。
`npm pack --dry-run --json` 会重新生成 patch 并列出包内文件，可使用版本匹配的本地链接。
发布从独立干净检出执行 `pnpm install --frozen-lockfile`，检查生成的改动并运行 `npm test`。
发布检查要求成员来自该检出的注册表依赖树。
发布前需将所有本地 `link:` 成员改为可从 npm 安装的固定版本。
可用 `pnpm exec dsh-aggregate verify-release .` 检查发布条件。

在一次性 Web profile 中核对整卡、逐行启停和各功能的独立使用。
迁移现有 profile 时，先记下各成员的开关状态，移除独立 bundle，再安装聚合卡并核对各行。
如果要改回独立安装，先移除聚合卡。

## 验证记录

2026-12-18 在 DSH `0.3.0-rc.4` 的一次性 Web 环境验证了十个本地成员的快照。
展开「模型预设」可见四个离线对话提供的三种组合。
逐项添加后，关掉该成员，模型菜单恢复原生布局，其他开关保持不变。
重新启用后仍有三项，方向键与回车能跨提供方切换，拖动排序后重新打开菜单可见新顺序。
本轮没有逐一触发其他九项功能。独立插件的验证范围见[模型预设验证记录](../../dsh-model-presets/docs/VERIFICATION.md)。

2026-11-21 在 DSH `0.2.2-rc.5` 上与 Mobile Atlas 同装至一次性 Web profile，隔离服务器成功监听回环端口。
合成配置中的三个成员行各出现一次，行 ID 和初始配置与源插件一致。
通过 `--patch` 逐行覆盖停用和启用状态，并用一次性 profile 的 CLI 移除及恢复整包。
每次操作后核对其他成员行。骨架检查、清单漂移检查和打包内容检查均通过。

`--dump-config-schema` 在没有安装聚合包的同版本 Web profile 中也会报告四处 `unrecognized Loader tree carrier`，
本次使用能成功导出的 `--dump-config` 核对加载配置。
浏览器插件页的视觉和点击结果尚未验证。
真实回复后的建议卡、结语展示和切换 preset 后的首轮仍需交互验证。

2026-11-24 在 DSH `0.2.2-rc.5` 的一次性 Web profile 中用 `--dump-config` 核对了八个成员行。
用 `--patch` 单独停用和恢复排队发送提示时，其他七行保持不变；移除和重新添加聚合包后，八行一并移除和恢复。
这项验证只覆盖配置合成，不覆盖浏览器里的图标和发送行为。

2026-11-25 在相同版本的一次性 profile 中用真实 Host 创建、恢复会话并检查持久化置顶列表。
Atlas 新增的第九行可独立停用，停用后新会话不再自动置顶，其他成员配置不变。
没有启动 Web 监听器，未检查浏览器渲染。

## Usage

- [Next actions](../../dsh-next-actions/README.md).
  Click a suggestion below a reply to put it in the composer for editing.
- [Closing note](../../dsh-session-caesura/README.md).
  After a turn, click `𝄽` beside Send to save the draft as a private note in this browser.
- [Agent preset switch](../../dsh-agent-preset-switch/README.md).
  When the session is idle, choose a preset from the header or use `/agent-preset-switch`.
- [Model presets](../../dsh-model-presets/README.md).
  Save and select models with reasoning efforts in the composer’s model menu.
  Expand **Model presets** in this bundle’s settings to add combinations from up to 50 recent chats.
- [Session sounds](../../dsh-session-sounds/README.md).
  On macOS Desktop, hear a cue when a reply finishes or the session needs your response.
- [Persistent unread](../../dsh-session-unread/README.md).
  Persist unread session reminders across DSH restarts and configure whether clearing them requires reaching the bottom,
  staying continuously focused for a set duration, replying, or manual marking.
- [Session title history](../../dsh-session-title-history/README.md).
  In the sidebar, open the session row’s `⋯` menu and select **Title history** to see
  when titles were generated or edited; click `↗` beside a past title to make it current again,
  or let the conversation’s Agent restore one with the `session_title_history` tool.

- [Left Unsaid](../../dsh-session-rewind/README.md).
  Click the rewind icon beside **Copy** on an ordinary user message to return it to the composer
  and archive the original conversation.

- [Reference in new chat](../../dsh-session-mention/README.md).
  Under any completed assistant reply, click the branch icon with quotation marks to the left of **Fork**.
  This appends a native reference to the end of the new chat draft in the same workspace and opens the new chat.
  The reference shows the title and points to the entire conversation.
  To add a reference and stay on the page, ⌘-click on Mac or Ctrl-click on other platforms.
  Repeat across chats in the same workspace, then click normally or open the new chat directly.
  Each chat is added only once. Nothing is sent automatically.

- [View archived chats](../../dsh-archived-session-viewer/README.md).
  Show archived chats in the sidebar.
  Hover over a row to see whether you can open the chat in read-only mode.
  Click the row, press Enter or Space while it has focus, or choose **View archived chat** from the `⋯` menu.
  The chat opens in a read-only view in DSH’s main area and stays archived.
  Click the back arrow or press Esc within the panel to return to the previous screen.
  Your chat and draft are preserved.
  With **Reference in new chat** enabled, click ↙ to read an archived source chat or ↗ to read an archived follow-up.
  If you also use **Workspace Switcher**, click an archived chat in the flat list
  or workspace tree, or press Enter on it.
  With the viewer off, links to archived chats disappear.
  Selecting an archived chat in either list only highlights it.

- [Message translation](../../dsh-message-translate/README.md).
  Click the translate icon in a user or assistant message’s action row
  to stream a Markdown translation using the LLM configured in DSH, with target-language and model selection.

- [Queue send indicator](../../dsh-composer-queue-indicator/README.md).
  While the session is busy, Send shows a queue icon when Enter would queue the draft.
  Hold Cmd or Ctrl to preview Mod+Enter.
  Clicking and both shortcuts work as before.

- [Autopin](../../dsh-auto-pin-session/README.md).
  A new session is pinned in the sidebar when you send its first message.
  After you unpin it, sending more messages or reopening it does not pin it again.

## Compatibility

Requires the DeepSeek Harness Web interface or Desktop on `>=0.3.0-rc.4 <0.3.1-0`.

## Install

1. From the workspace root, run `node tools/dsh-plugin-ts/prepare.mts plugins/dsh-atlas-session`
   to build the bundle and its linked members.
2. If any member is installed separately in the target profile, note its switch state and remove its bundle
   to avoid duplicate row IDs.
3. In **Plugins → Add plugin**, select the bundle directory.
   Restore the saved switch states on the new card.

**Persistent unread**, **Reference in new chat**, **View archived chats**, **Autopin**,
and **Session distill** use local `link:` dependencies in this workspace.
The other nine members use pinned registry versions.
The viewer works without **Workspace Modular Improvement Plan**.
