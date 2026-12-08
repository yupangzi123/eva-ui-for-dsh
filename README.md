# EVA 终端 · dsh-eva-ui

把 DeepSeek Harness 的网页界面换成 NERV 作战终端：装甲面板、显像管底纹、
标题卡式开场、MAGI 状态条，以及一套三配色切换。

设计语言与取舍见 [DESIGN.md](DESIGN.md)。

## 做了什么

| 位置 | 效果 |
|---|---|
| 底部状态条（全宽，独立占位） | `PALETTE` + 斜纹斜切配色槽、`NERV`、MAGI 三贤人指示格（`M-1 / B-2 / C-3`）、`SYNC` 实时同步率示波器波形、`CRT` 显像管开关、`CARD` 标题卡重播、`ALERT` 紧急警戒红模式、`ACTIVE` 会话计时、`LOCAL` 实时时钟与真实 GMT 偏移 |
| 全屏浮层（不可交互） | NERV 蜂巢六边形边缘网格、四角发光 L 框线、顶部双短线校准标尺、左右双缘刻度尺、右下遥测角标、扫描线/颗粒/暗角、EVA-05 边缘网点底纹、缓慢下扫光带；`ALERT` 模式下亮起顶部红黑警戒斜纹与红脉冲暗角 |
| 开场 | 5.2 秒分阶段 MAGI 自检 + Gainax 标题卡（旋转八角形 A.T. Field 几何锁 + 三贤人共识芯片 + `scaleX(0.78)` 紧排衬线大标题；支持点击或按 `Esc` 随时跳过，可点状态条 `CARD` 重播） |
| 侧栏品牌位 | 原创六边徽记（带四向瞄准刻度）+ `DEEPSEEK HARNESS` / `NERV // 汎用対話端末 TYPE-D` |
| 首页标记位 | 同心旋转八角形 A.T. Field 准星 + 六边徽记（48px） |
| 输入卡 | `ENTRY PLUG // CMD-LINK` 斜切标签、顶部斜纹警戒细带、四角 L 角标 + 底部微刻度，聚焦时点亮 |
| Markdown | h1 渐变底线、h2 左侧 4px 强调竖线与渐变底带、引用块警戒红斜纹面板、代码块 3px 强调边、表格等宽大写表头与斑马纹、校准分隔线 |

## 用法

- **切换配色**：点状态条最左边的斜切槽。默认 **初号机 `UNIT-01`**（黑紫装甲 + 荧光绿 + 拘束具橙），按 `UNIT-01 → EOE → ROE → EVA-05` 循环，
  选择记在 `localStorage["dsh-eva-ui/variant-v2"]`。
- **开机启动画面**：每个浏览器会话播放一次 6 秒分阶段初号机启动序列（LCL 注入 + MAGI 共识 + 同步率充能条 + 初号机双瞳点亮 + Gainax 标题卡），支持点击或按 `Esc` 立即进入，可随时点状态条 `CARD` 重播。
- **深浅主题**：深色=黑底白字标题卡，浅色=白底黑字标题卡，跟随宿主主题自动切换。
- **关掉**：设置 → 插件，停用 **EVA terminal**，界面立即回到宿主默认。

## 配色

| 变体 | 强调 | 警戒 | 数据 | 底色（深色） |
|---|---|---|---|---|
| EOE（TV） | `#ffac1e` | `#ff3b24` | `#58d9f2` | `#060606` |
| ROE（新剧场版） | `#b17cff` | `#ff5a7a` | `#8fb6ff` | `#04041a` |
| EVA-05（暂设机） | `#ffd44a` | `#ff5a2a` | `#e6e88a` | `#0a0703` |

浅色主题统一为纸白 `#e8e4d9` / 墨黑 `#14130f` + 加深后的强调色。
承载文字的填充（按钮、选中块、错误横幅）用更深的 `accent-fill`，保证前景对比度 ≥ 5.3:1；
亮色只用于线条和刻度。

## 安装

本地目录安装（开发态，改完文件刷新页面即可）：

```bash
# 在 DSH 的插件页「添加插件」里选择本目录；
# 或由 agent 调用 plugin_manager install_bundle，target 填本目录绝对路径。
```

发布态：`package.json` 已声明 `dsh.bundle.patch` 与 `dsh.client`，可直接作为 profile bundle 安装。

## 文件

```
index.js             Host 半边（空实现，渲染全在 Client）
client.js            Client 模块：样式表 + 五个席位 + 配色状态
cordis.patch.yml     bundle 补丁，插入 ui-skin-eva-terminal 行
locale/{zh,en}.json  插件页标题、说明、详情文档路径
icon.svg             插件图标（原创六边徽记）
docs/DETAIL*.md      插件详情页（单图）
docs/preview.svg     功能图（无文字，深浅主题都可读）
DESIGN.md            设计语言与实现约束
```

## 已知限制

- 没有引入 EVA-Matisse / Helvetica Neue：闭源商业字体不随包分发，
  标题卡用系统衬线（Songti SC / Noto Serif SC）近似，字形不会与原作完全一致。
- 这是**皮肤**：同一时间只应启用一个皮肤插件。启用本插件时请停用其他皮肤
  （例如 `dsh-claude-style`、`dsh-client-ui-skin-maid-atelier`），否则两套 token 会互相覆盖。
- 浮层只做不可交互的底纹；唯一可点的控件在底部状态条里，避免遮挡宿主按钮。
- 当前版本的视觉效果未在真实浏览器中逐像素核对（本机无浏览器控制通道），
  已做的验证是：模块加载、五个席位注册、渲染无异常、配色切换与状态持久化、卸载清理。