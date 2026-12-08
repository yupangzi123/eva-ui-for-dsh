# EVA 终端 · dsh-eva-ui

DeepSeek Harness（DSH）的 NERV 风格界面插件。初号机与二号机各有独立配色和启动序列，侧栏、首页与启动舱可切换机体或驾驶员立绘。输入框上沿可显示四种像素桌宠，会话标题栏提供上下文用量与历史消息导航。

主题还覆盖输入卡、HUD 边框与 Markdown 的标题、引用、代码块和表格样式。

![NERV 装甲面板、刻度尺与 MAGI 指示灯的设计示意](docs/preview.svg)

## 安装与更新

1. 将本仓库下载到本地，或执行以下命令。

   ```sh
   git clone https://github.com/yupangzi123/eva-ui-for-dsh.git
   ```

2. 打开 DSH 的「插件」页面，添加并启用本地的 `eva-ui-for-dsh` 目录。目录根部应包含 `package.json`、`cordis.patch.yml` 和 `client.js`。
3. 刷新 DSH 界面。看到底部机体切换槽及 `ART`、`PET` 后，即可开始配置。

同一时间启用一套 DSH 皮肤即可。如果已经启用 `dsh-claude-style` 等主题，请先在插件页停用它。使用 Git 克隆的本地安装可通过 `git pull` 更新，再刷新 DSH。停用「EVA 终端」可恢复宿主界面。

## 底部状态栏

| 入口 | 用法 |
| --- | --- |
| `UNIT-01` / `UNIT-02` | 点击左侧斜切槽，在初号机紫绿和二号机红橙之间切换。默认初号机，明暗外观跟随 DSH。 |
| `ART` | 分别为两台机体选择 `Mecha`（机体）或 `Pilot`（驾驶员）。侧栏、首页和启动舱使用当前机体对应的选择。 |
| `PET` | 单独设置初号机、二号机、碇真嗣、明日香桌宠，可同时显示多个。 |
| `FX` | 切换环境粒子、扫描线、颗粒、暗角和扫光等显像管效果。 |
| `LAUNCH` | 重播当前机体的启动序列。 |
| `ALERT` | 切换红色警戒外观。在启动画面退出后也可按 `Esc` 关闭警戒。 |

状态栏还包含 MAGI 指示灯、`SYNC` 波形和本地时钟。底栏波形是视觉效果，真实上下文用量在**会话标题栏**的 `SYNC`。底栏 `ACTIVE` 从状态栏挂载时开始计时，输入框附近的 `INTERNAL POWER` 才显示当前运行过程的耗时。

### 启动序列

每个浏览器会话自动播放一次。画面依次显示 LCL 注入、MAGI 共识、A.T. Field 校准和发进准备，进度约 6.2 秒，随后退场。点击画面或按 `Esc`、`Enter`、空格可提前进入。系统启用减少动态效果时，进度缩短至约 2.2 秒。

### 桌宠与立绘

| 机体 | `ART` 驾驶员选项 | `PET` 可选角色 |
| --- | --- | --- |
| 初号机 `UNIT-01` | 碇真嗣 | `Unit-01`、`Shinji` |
| 二号机 `UNIT-02` | 明日香 | `Unit-02`、`Asuka` |

`ART` 默认显示机体。明日香立绘沿用项目初版素材的左眼眼罩、橙色长发和红色驾驶服。四个桌宠各有 `Off`（关闭）、`Still`（静态）和 `Animated`（动画）三种选项，默认只有初号机启用动画。桌宠设置独立于机体配色和立绘选择。

桌宠站在 DSH 输入框上沿。宿主提供相应状态时，桌宠会提示正在运行、等待操作或本轮结束。空闲约一分钟会休息，点击动画桌宠可唤醒或让它轻跳。系统的减少动态效果设置会停用桌宠动画。

## 会话标题栏

### SYNC · 上下文用量

标题栏百分比表示**上下文剩余比例**。打开 `SYNC` 可查看已用 token、剩余 token 和窗口上限。若宿主提供下一次请求的预估用量，面板会据此计算剩余量。

宿主提供细分数据时，面板还会列出系统提示、工具定义及消息内容的估算。工具调用、工具结果和附件计入消息内容。分类估算之和可能与总用量不同。会话尚未收到宿主用量数据时，面板会显示等待提示。

### LOG · 作战记录

打开 `LOG`，在当前会话的用户消息摘要中按关键词或轮次搜索。结果按新到旧排列，点击条目可跳到对应轮次。较早的轮次由 DSH 的历史导航加载。按 `Esc` 或点击面板外可收起。

## 偏好与显示

- 机体配色、`ART`、`PET` 和 `FX` 保存在当前浏览器的本地存储中，刷新后会恢复。警戒模式随当前页面运行。
- 窄窗口会收起部分仪表。窗口宽度为 540 CSS 像素或更窄时，底栏隐藏 `LAUNCH`，拉宽窗口即可重播。
- 桌宠只在输入区域可见时显示。如果 `LOG` 提示暂时无法跳转，切回该会话的「对话」视图再试。
- 更新后仍看到旧界面时，先刷新 DSH，再检查插件页启用的是否为刚更新的本地目录。如有需要，重启 DSH。

## 开发与调试

仓库直接由 DSH 加载，无需构建。修改后刷新 DSH，在有历史消息的会话中检查 `SYNC` 和 `LOG`，再切换两台机体测试 `ART`、`PET` 及刷新后的偏好恢复。可以运行以下命令检查 JavaScript 语法和补丁格式。

```sh
node --check client.js
node --check index.js
git diff --check
```

| 文件 | 职责 |
| --- | --- |
| [`client.js`](client.js) | 主题样式、DSH UI 席位、Canvas 效果、交互逻辑与内嵌 WebP 素材 |
| [`index.js`](index.js) | Host 插件入口，目前为空实现 |
| [`package.json`](package.json) 和 [`cordis.patch.yml`](cordis.patch.yml) | 插件元数据、加载依赖和 `ui-skin-eva-terminal` 注册项 |
| [`icon.svg`](icon.svg) 与 [`locale/`](locale/) | 插件图标及插件页中英文元数据 |
| [`docs/`](docs/) | 插件详情页和风格示意图 |

插件加载后，浏览器控制台可通过 `window.dshEvaUi` 调试。可用方法包括 `getVariant()`、`setVariant('unit01')` 或 `setVariant('unit02')`、`setAlert(true)` 或 `setAlert(false)`、`replayLaunch()` 和 `toggleFx()`。

## 设计参考

- 装甲面板、仪表和警戒样式参考 [EVA-UI-Pannel](https://github.com/Salieri4869/EVA-UI-Pannel)。
- 启动标题卡的排版参考 [EVA 标题生成器](https://media.suried.com/cn/evatitle)。
- 桌宠位置、会话状态反馈、上下文用量明细和轮次导航的交互参考 [dsh-claude-style](https://github.com/Nwflower/dsh-claude-style)。
- 早期设计取舍见 [DESIGN.md](DESIGN.md)。当前操作以本 README 为准。

本项目是 EVA 爱好者制作的非官方 DSH 插件。代码许可在 [package.json](package.json) 中声明为 MIT。
