# EVA terminal — design language for DeepSeek Harness

> 把 DSH 的网页界面当成一台 NERV 作战终端来设计：装甲面板、刻度尺、标题卡、
> MAGI 状态条，以及一套只在状态切换时才动的动效纪律。

参考来源：

- [Salieri4869/EVA-UI-Pannel](https://github.com/Salieri4869/EVA-UI-Pannel) —— 装甲 HUD 倒计时，
  三主题（EOE / ROE / ROE EVA-05）、供电状态机、数码管、刻度尺、斜切槽、警戒红。
- [EVA 标题生成器](https://media.suried.com/cn/evatitle) —— 标题卡版式（编号在左上、标题分行左对齐、
  字宽 75%、衬线黑体）、配色矩阵（黑底白字 / 白底黑字 / 初号机紫底绿字 / 警报橙底黑字 …）、
  光晕 / 标清 / 模糊 / 颗粒四种显像管效果。

这两个参考其实是一套语言的两面：**标题卡**负责「叙事」，**HUD** 负责「状态」。
DSH 的界面同样只有这两类内容——会话内容是叙事，会话状态是仪表——所以整套皮肤就按这两层来组织。

---

## 1. 从参考里抽出来的九条规则

| # | 观察到的做法 | 在 DSH 里的转译 |
|---|---|---|
| 1 | 大标题是衬线黑体、行距极紧、字宽压到 75% | 标题卡组件；`line-height: 0.86`、`scaleX(0.78)`、`Songti SC / Noto Serif SC` 兜底，暗色带轻荧光辉光，EVA-05 走空心描边字 |
| 2 | 小标签全是等宽大写、字距 .16–.3em | 状态条、纹章副标题、表头全部走 mono + uppercase + tracking |
| 3 | 一套界面只有一个强调色，红只留给警戒 | 强调色 `--eva-accent`，警戒 `--eva-alert` 只用于错误、告警、标题卡编号、引用竖线 |
| 4 | 面板是 1px 细线 + 极少圆角 + 切角 | 圆角压到 2 / 4 / 8；输入卡用四角 L 形角标 + 顶部微刻度而不是大阴影 |
| 5 | 有双刻度标尺、有编号、有「ACTIVE TIME」这类仪表读数 | 顶部双短线标尺 + 左缘刻度尺、MAGI 三贤人指示格（`M-1 / B-2 / C-3`）、`ACTIVE` 会话计时 + `LOCAL` 实时时钟与真实 GMT 偏移 |
| 6 | 主题切换是一个斜切槽，不是下拉菜单 | 状态条左侧斜切槽（带右缘斜纹尾标），点一下 EOE → ROE → EVA-05；EVA-05 暗色额外透出边缘圆点网纹 |
| 7 | 黑底白字和白底黑字都是「正典」标题卡 | 深色主题=黑卡，浅色主题=白卡，同一套 token 两个方向 |
| 8 | 扫描线、颗粒、暗角只做很轻的一层且可切换 | 全屏 overlay，全部 `pointer-events:none`，状态条提供 `CRT` 开关持久化到 `localStorage` |
| 9 | 动效只服务于状态变化（通电、告警、獣化） | 开场标题卡 2.75s 后自动退场（每会话一次，可点状态条 `CARD` 重播）；切配色时状态条顶边走一次「充电扫掠」；`prefers-reduced-motion` 全部降级 |

## 2. 颜色系统

### 2.1 五个语义色

所有颜色都由这五个变量派生，组件里不写死任何色值：

| 变量 | 含义 | EOE（TV） | ROE（新剧场版） | EVA-05（暂设机） |
|---|---|---|---|---|
| `--eva-paper` | 底色 / 装甲暗部 | `#060606` | `#04041a` | `#0a0703` |
| `--eva-ink` | 主文字 | `#f4efe4` | `#eef1ff` | `#f7eed6` |
| `--eva-accent` | 强调 / 仪表 | `#ffac1e` 琥珀 | `#b17cff` 紫罗兰 | `#ffd44a` 黄 |
| `--eva-alert` | 警戒 | `#ff3b24` | `#ff5a7a` | `#ff5a2a` |
| `--eva-data` | 数据 / 链接 | `#58d9f2` 青 | `#8fb6ff` 蓝 | `#e6e88a` 黄绿 |

浅色主题把 paper/ink 换成纸白与墨黑（`#e8e4d9` / `#14130f`），
三套配色的强调色整体压深保证 4.5:1 对比度——这就是参考里的「白底黑字」标题卡。

### 2.2 版式与配色对照（来自标题生成器）

| 原作配色 | 本插件里的用途 |
|---|---|
| 黑底白字 | 深色主题默认（EOE） |
| 白底黑字 | 浅色主题 |
| 初号机 紫底绿字 | ROE 变体（紫罗兰强调 + 冷白文字） |
| 二号机 红底黄字 | 只保留红色给警戒态，不做整屏红底 |
| 警报 橙底黑字 | 状态条斜切槽的选中块（橙底黑字） |
| MAGI 黑底橙字 | 标题卡脚注与状态条仪表读数 |

### 2.3 映射到宿主 token

皮肤不直接给宿主组件写颜色，只重写 `--dsw-alias-*`：

- 结构面：`bg-base / bg-layer-1..3 / bg-overlay / bg-module-platform`
- 线与面：`border-l1..l4 / border-selected / card-fill / settings-card-*`
- 文字：`label-primary / secondary / tertiary / caption / primary-foreground`
- 动作：`brand-primary / button-primary-fill / button-*-hover / interactive-bg-*`
- 语义：`state-error-* / state-warn-* / state-success-* / state-done-primary`
- 内容：`markdown-code-block* / markdown-inline-code / link / scrollbar-*`
- 图表：`chart-messages / chart-tools / chart-system`

再补一层 `--dsw-static-{amber,red,blue,green,deepseek,violet}-*`
把散落在组件里的固定色也拉回 EVA 色相。token 被改名时最多掉色，不会白屏。

强调色故意分成两个：`--eva-accent` 只做线条、刻度、描边这类**非文字**装饰；
真正承载文字的填充（主按钮、选中块、错误横幅）用更深的 `--eva-accent-fill`，
配 `--eva-accent-on` 作为前景色。浅色主题下这条规则尤其重要：亮琥珀当文字只有 2.4:1，
而深琥珀配纸白是 5.6:1。宿主的错误横幅就是「红色填充 + `label-primary-foreground` 文字」，
所以那个 token 必须跟着填充走，而不是固定成某个颜色。

## 3. 字体

| 角色 | 字体栈 | 用法 |
|---|---|---|
| 展示（标题卡 / markdown 标题） | `Songti SC, Noto Serif SC, Source Han Serif SC, Hiragino Mincho ProN, Times New Roman, STSong, SimSun, serif` | 标题卡 46–168px，`line-height .9`，`scaleX(.94)` 模拟 75% 字宽 |
| 仪表（标签 / 状态 / 数字） | `SF Mono, JetBrains Mono, Cascadia Mono, Menlo, Consolas` | 10–11px，`letter-spacing .16–.42em`，`font-variant-numeric: tabular-nums` |
| 正文 | 宿主自带无衬线 | 不改，保证中文长文与代码的可读性 |

刻意不引入 EVA-Matisse / Helvetica Neue：两者是闭源商业字体，
标题卡的味道靠**字号对比、紧行距、横向压缩和衬线**复现，而不是靠字体文件。

## 4. 版式与结构

- **网格**：沿用宿主布局，只做「贴边」处理——框线 inset 6px、角标 10px、刻度尺贴左缘。
- **圆角**：宿主默认偏圆（12–28px），皮肤压到 2 / 4 / 10px；输入卡是唯一允许 10px 的容器。
- **边框**：1px；强调用角标（两条 2px 短边）而不是整圈发光。
- **留白**：状态条 27px 固定高度，标题卡内边距 `clamp(28px, 7vw, 120px)`。
- **层级**：overlay（底纹/框线）→ 内容 → 标题卡（开场）→ 宿主模态框。

## 5. 组件与席位映射

| DSH 席位 | EVA 对应物 | 内容 |
|---|---|---|
| `shell.overlay` | 装甲框 / 显像管 | 四角 L 框线、顶部双短线刻度尺、左缘刻度尺、扫描线、颗粒、暗角、EVA-05 边缘网点底纹、缓慢下移扫掠带、Gainax 比例开场标题卡 |
| `shell.bottom` | MAGI 作战状态条 | 斜切配色槽（带斜纹尾标）、`NERV`、`M-1 / B-2 / C-3` 三贤人指示格、`CRT` 显像管开关、`CARD` 标题卡重播、`ACTIVE` 会话耗时计时、`LOCAL` 实时时钟与真实 GMT 偏移；顶边为三主题渐变分隔线，切色时触发充电扫掠 |
| `sidebar.brand.mark` | 纹章 | 原创六边徽记（六边形 + 四向瞄准刻度 + 两枚对咬梭形眼 + 红核） |
| `sidebar.brand.name` | 题名牌 | `DEEPSEEK HARNESS` + `NERV // 汎用対話端末 TYPE-D` |
| `conversation.hero.brand.mark` | 首页纹章 | 同徽记，34px |
| `[data-composer-card]` | 入口栓 | 1px 硬边 + 四角 L 角标 + 顶部微刻度线，聚焦时角标与荧光晕点亮 |
| markdown | 标题卡 / 档案排版 | h1 渐变底线、h2 左侧 3px 强调竖线与渐变底带、h3 细竖线、引用块警戒红竖线、代码块 3px 强调边、表格等宽大写表头与斑马纹、校准分隔线 `hr` |
| 用户消息 | 操作员记录 | 1px 细框 + 左侧 3px 强调竖线 + 轻微强调底色 |

**为什么状态条放在 `shell.bottom`**：这个席位是真·分配空间（全宽、独立高度、把三列往上推），
不是浮层，所以永远不会压住输入框或侧栏按钮；浮层只放不可交互的底纹。

## 6. 交互与状态

- **配色切换**：状态条最左侧的斜切按钮，前缀 `PALETTE`、后缀 `▸` 表示可循环。点击 → `EOE → ROE → EVA-05 → EOE`，
  写入 `localStorage["dsh-eva-ui/variant"]`，同时把 `data-eva-variant` 写到 `<body>`。
- **开场**：每个浏览器会话播一次标题卡（2.75s，最后 18% 淡出），刷新不重播，避免盖住正在看的内容。
- **切配色的反馈**：状态条顶边做一次从左到右的「充电扫掠」，斜切槽闪一下亮度；不重播全屏标题卡，因为切换的目的正是要看清新配色。
- **减少动效**：`prefers-reduced-motion: reduce` 时关闭扫掠带与呼吸灯，标题卡压到 1.4s 且不做位移。
- **仪表只报真实读数**：`LOCAL` 显示本机时钟，右边的 `GMT±N` 由 `getTimezoneOffset()` 现算，
  不写死 JST；`MAGI SYSTEM`、三枚灯、`PALETTE` 是氛围文案，不再伪造 `SYNC 100.0%` 这类数值。
- **键盘**：斜切槽是真 `<button>`，Tab 可达、Enter/Space 触发、带 `aria-label` 播报当前配色。
- **卸载**：停用插件时移除 `<style>`、还原 `data-dsh-eva` 与 `data-eva-variant`，界面回到宿主默认。

## 7. 实现约束（为什么这样做）

1. **只用 token 上色**，不 import 任何 `@deepseek-ai/dsh-client-ui-*` 模块——宿主组件升级不会崩我的 slot。
2. **只用宿主公开的 `data-*` 钩子**（`data-slot`、`data-composer-card`、`data-conversation-scroll`、
   `data-phase`、`class*="markdown"`），不用 CSS Module 的哈希类名。
3. **不替换 root、不改 document.body 结构**，纹章/状态条都是往已分配席位里注册。
4. **浮层全部 click-through**，唯一可点的是状态条里的真按钮。
5. **所有资源在 `ctx.effect` 里注册并返回清理**，热重载不会叠加 `<style>`。

## 8. 还没做的（下一版可以接）

- **獣化（Beast）**：把「模型思考中 / 长任务」映射成红滤镜 + 花屏，退出时淡回。
- **数码管**：`5:00.00` 式上下文余量 / 本轮耗时，用等宽 tabular 数字 + 段码字形近似。
- **MAGI 三贤人**：三路并行 agent（BALTHASAR / CASPER / MELCHIOR）各一盏灯，接 `agent-team` 状态。
- **会话标题 → 标题卡**：把会话标题按「编号 + 分行 + 字宽 75%」渲成一张可导出的卡。
- **声音**：参考里的开机自检音；默认关闭，需要用户显式打开。