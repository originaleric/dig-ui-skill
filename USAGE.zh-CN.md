# Dig UI Skill: 设计系统维护与使用指南

[English](./USAGE.md) · [中文首页](./README.zh-CN.md) · [中文安装指南](./INSTALL.zh-CN.md)

本文档说明了如何维护和更新 `dig-ui-skill` 中的设计系统资产，包括 Dig Read、Anti-Tells、Preflight、Workflow、Catalog 视觉 token（尺寸、颜色、排版和组件映射）、Layout 结构 recipe（页面区域、slot、grid、响应式顺序和 QA）、Block Library（组件/模块协议）与 Render Ops 预览。
本系统采用 **"Prompt-as-Code" (AI 驱动设计系统)** 的核心理念，即：

- **HTML (`renders/`)** 是用于人类视觉验证、结构检查、block contract 阅读和兼容性检查的运维界面。
- **Markdown (`references/catalogs/`、`references/layouts/`、`references/blocks/`)** 是提供给 AI 的系统规则、语法词典、结构 recipe 和模块协议。
- **Catalog (`references/catalogs/`)** 是以成熟产品 UI 语言为入口的基础 catalog。每个页面或组件组只选择一个基础 catalog。
- **Palette (`references/catalogs/palettes/` + `~/.config/dig-ui-skill/palettes/`)** 是以整体配色为入口的 catalog 线。内置 palette 属于仓库资产，用户从 Palette Lab 导入的 custom palette 属于仓库外个人资产。
- **Style (`references/catalogs/styles/` + `~/.config/dig-ui-skill/styles/`)** 是以完整视觉语法为入口的 catalog 线。内置 style 属于仓库资产，用户从 Style Lab 导入的 custom style 属于仓库外个人资产。
- **Effects (`references/effects/`)** 配置可选的 Shaders 组件组合、主题绑定、挂载和降级，配合现有 catalog 使用；recipe JSON 是特效配置真源。
- **Dig Read / Anti-Tells / Preflight / Workflows** 是参照 taste-skill 落地的 agent 执行纪律：先判断任务，再选择资产，最后过滤反模式并通过校验收口。

当你需要微调设计系统（例如：把 Hero Title 放大，调整主按钮圆角，或新增一个运行态详情页协议）时，优先先判断任务语义，再选择 layout/catalog/block，而不是直接从视觉皮肤或组件开始。

---

<a name="architecture-workflow"></a>

## 🧭 架构优先工作流

这次架构优化借鉴 `taste-skill` 的做法，把 agent 执行过程固定为一条可复查链路：

1. **Dig Read**：读取 `references/dig-read.md`，判断 `task_type`、目标用户/任务、候选 layout、catalog、block，并给出四个 dials：
   - `INFORMATION_DENSITY`
   - `BRAND_EXPRESSIVENESS`
   - `INTERACTION_ENERGY`
   - `OPERATIONAL_CRITICALITY`
1. **Layout**：读取 `references/layouts/README.md` 与最接近的 layout。layout 只负责结构、slot、响应式顺序和 QA，不负责品牌色。
1. **Catalog**：读取选中的 catalog。catalog 负责视觉语言、token、字体、surface、组件映射，不改变 layout 的信息架构。
1. **Block**：涉及可复用组件或产品模块时，读取 `references/blocks/README.md` 和相关 block。block 负责 slots、states、responsive rules、accessibility、anti-patterns。
1. **可选 Shaders 特效**：需要动态背景、图案或指针反馈时，按[使用指南](#shaders-effects)选择 recipe 或组合组件，绑定当前主题并保持业务 DOM 可用。
1. **Anti-Tells**：读取 `references/anti-tells.md`，过滤泛 AI SaaS、假 terminal、所有内容塞 card、runtime landing 化等坏味道。
1. **Preflight**：读取 `references/preflight.md`，按交付 gate 做最终检查。
1. **Render Ops**：如果改了 catalog/layout/block，运行同步和校验。

可直接给 agent 的 prompt：

```text
使用 dig-ui。请先按 references/dig-read.md 判断任务语义，
再选择合适的 layout、catalog 和 blocks。
交付前使用 references/anti-tells.md 与 references/preflight.md 复查。
如果修改了设计资产，请同步 render ops 并运行 validate:renders。
```

---

<a id="preview" name="preview"></a>

## 本地预览

在浏览器打开 `renders/index.html` 即可搜索设计、试色和复制 Prompt。GitHub 和 Grip 中的 HTML 链接只显示源码，请按你的安装方式打开本地文件。

### 已通过 npm 安装

用文件管理器打开所用工具的 Skill 目录，再打开里面的 `renders/index.html`。无需另外下载仓库。

**Codex**　`~/.codex/skills/dig-ui`<br>
**Cursor**　`~/.cursor/skills/dig-ui`<br>
**Claude Code**　`~/.claude/skills/dig-ui`

`~` 代表你的用户主目录。找不到新预览或 Prompt 时，请检查[安装和更新说明](./INSTALL.zh-CN.md#installation)。如果要体验尚未发布的功能，请使用仓库里的预览。

### 已下载仓库

打开仓库中的 `renders/index.html`。保留同级的 `assets/` 和 `renders/` 目录，确保图片和控件正常加载。

### 选择和复制 Prompt

在预览首页搜索名称，打开对应卡片，按目标展开一个选项，再点「复制 Prompt」。

- **保留布局**　选「使用此品牌风格」「使用此风格」或「使用此配色」。其中「使用此配色」只改颜色。
- **参考样张设计新页面**　选「使用此设计」，让 AI 参考样张的排版和构图。

把 Prompt 粘贴到已启用 Dig UI 的项目对话中，补充需求。调色后请同时[附上导出文件](./README.zh-CN.md#lab-exports)。

<a id="preview-composer" name="preview-composer"></a>

### 试色与配色组合

在预览首页点「Catalog ＋ Palette」，或打开 `renders/palettes/compose.html`。选择一套内置双主题配色即可使用 Prompt。「自定义配色」草稿用于从头试色。[默认系统蓝](#try-palette01)有单独的试色页。

<a id="preview-extras" name="preview-extras"></a>

### Effect Lab 和 Earth Atlas 演示

要体验动效或工具栏折射，在上面的 Skill 目录或仓库根目录运行以下命令。保持终端开启，复制相应地址到浏览器。用完按 Ctrl+C 停止。

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory .
```

- 预览首页　`http://127.0.0.1:8000/renders/`
- Palette Composer　`http://127.0.0.1:8000/renders/palettes/compose.html`
- Effect Lab　`http://127.0.0.1:8000/renders/effects/`
- Earth Atlas　`http://127.0.0.1:8000/assets/demos/liquid-glass/`

在 Earth Atlas 中选择照片背景，切换「工具栏折射」查看效果。要使用液态玻璃的 Prompt，请回到预览首页搜索「液态玻璃」。

### 风格速查

在[本地预览](#preview)中搜索下表的风格名称，打开对应页面即可复制 Prompt 或在 Style Lab 中试色。

| 预览名称 | 适合的效果 |
| :--- | :--- |
| <a id="try-paper-infographic" name="try-paper-infographic"></a>**纸面图解** | 用方格纸和批注讲清注册流程。 |
| <a id="try-liquid-glass" name="try-liquid-glass"></a>**液态玻璃** | 让半透明工具栏浮在照片上方。 |
| <a id="try-monochrome" name="try-monochrome"></a>**单色** | 用黑白灰和字重区分信息层级。 |
| <a id="try-cozy-arcade" name="try-cozy-arcade"></a>**软萌街机** | 用角色和奖励展示打卡进度。 |
| <a id="try-brick-builder" name="try-brick-builder"></a>**积木搭建** | 把学习路径拆成可逐步搭建的模块。 |
| <a id="try-hologram-moire" name="try-hologram-moire"></a>**珠光全息** | 用柔和的全息光纹点亮创作空间。 |
| <a id="try-research-lab" name="try-research-lab"></a>**科研实验室** | 并排查看实验参数和结果。 |
| <a id="try-archive-dotmatrix" name="try-archive-dotmatrix"></a>**档案点阵** | 用索引和批注整理个人知识库。 |
| <a id="try-quant-signal-console" name="try-quant-signal-console"></a>**量化信号控制台** | 用紧凑的图表追踪实时变化。 |
| <a id="try-business-editorial" name="try-business-editorial"></a>**商业编辑** | 用编辑式排版呈现市场分析。 |
| <a id="try-torn-editorial-collage" name="try-torn-editorial-collage"></a>**手撕编辑拼贴** | 用撕纸拼贴制作活动海报。 |
| <a id="try-midcentury-noir" name="try-midcentury-noir"></a>**中世纪黑色现代主义** | 用明暗对比突出产品故事。 |
| <a id="try-concept-minimal" name="try-concept-minimal"></a>**概念极简** | 用一幅主图和留白突出产品卖点。 |
| <a id="try-semantic-translation" name="try-semantic-translation"></a>**语义转译** | 用交互场景解释抽象概念。 |
| <a id="try-cyberpunk-neon" name="try-cyberpunk-neon"></a>**赛博霓虹** | 用霓虹灯光营造新品发布氛围。 |
| <a id="try-strategy-report" name="try-strategy-report"></a>**战略报告** | 把目标、进度和决策整理成报告。 |
| <a id="try-cel-sci-fi" name="try-cel-sci-fi"></a>**复古科幻动画** | 用复古科幻插画介绍开发工具。 |

### 配色速查

在[本地预览](#preview)中搜索配色名称。除默认系统蓝外，其余七套配色也可以在 [Palette Composer](#preview-composer) 中搭配品牌或风格使用。

| 预览名称 | 适合的效果 |
| :--- | :--- |
| <a id="try-palette01" name="try-palette01"></a>**默认系统蓝** | 用蓝色标记工作台的主要操作。 |
| <a id="try-palette02" name="try-palette02"></a>**电光冰川** | 用深蓝和冰川青衬托橙色高光。 |
| <a id="try-palette03" name="try-palette03"></a>**午夜霓虹** | 用钴蓝和洋红突出深色背景上的设备。 |
| <a id="try-palette04" name="try-palette04"></a>**炭墨焰火** | 用焰火橙表现深色画面中的运动轨迹。 |
| <a id="try-palette05" name="try-palette05"></a>**鼠尾草与柠檬** | 用亚麻白和鼠尾草灰铺底，以柠檬黄点缀。 |
| <a id="try-palette06" name="try-palette06"></a>**蓝调疾影** | 用蓝紫色和亮橙色表现速度。 |
| <a id="try-palette07" name="try-palette07"></a>**天青落日** | 用天青蓝和云白衬托珊瑚色主体。 |
| <a id="try-palette08" name="try-palette08"></a>**炭墨余焰** | 用暖橙色轮廓光和青蓝色背景突出产品细节。 |

<a id="marketing-landing-page" name="marketing-landing-page"></a>

## Marketing 与 Landing Page

Marketing 是 Dig UI 内的营销领域通则，负责受众、价值主张、主要动作、证明和顾虑；Landing Page 是其中按需加载的专项模块，负责访问承诺、长短页编排和转化路径。用户直接说 landing page、landing-page、落地页或着陆页即可表达需求，无需先提 marketing。

先读 [Marketing](./references/workflows/marketing.md)，落地页再读 [专项模块](./references/workflows/marketing/landing-page.md)，共用一次上下文和 Dig Read。普通官网与功能页只用通则；用户把官网称为 landing page 时按实际多入口目标处理。legacy `page_type: marketing` 不会把登录、404、已登录账单或控制台自动变成营销任务。

所有 brand、palette、style、custompalette、customstyle 入口继续可选，每页仍只用一个 base catalog，并保留场景适配、Use/Avoid 和 block 兼容约束。模块不固定视觉，也不新增 catalog。事实、价格和承诺在切换视觉时保持。

可直接使用的请求：

```text
使用 Dig UI，为现有产品做一个 landing page，目标是预约演示，使用 dig catalog。
先读项目资料；没有客户和指标时省略背书，不编造免费条款。
```

```text
使用 Dig UI，用 editorial catalog 重构现有 landing page。
保留产品事实与预约目标，按访客已知信息选择内容深度，再完成页面实现。
```

```text
只修改这个落地页的 Hero 标题，复用现有受众、主要动作和 customstyle，不重做整页。
```

```text
Review 这个 landing page 的信息结构、CTA 和证明材料；只报告有依据的问题与方向。
```

同一预约目标也可选择 apple、palette 或本地 customstyle；用户明确指定的资产优先，未指定则按 layout 推荐与适配选择。数据缺失时省略可选 proof，复杂产品可解释机制，简单下载页不强制 FAQ 或 tagline。

实现按范围验证真实路径与表单状态；原型说明未接入事项。公开站点按本次集成范围检查元信息、真实链接和返回路径，不自动安装 analytics 或发布。对搜索策略可按可用性使用 dig-seo-geo，保持 Dig UI 独立可用。

## 📦 多工具安装与更新

`dig-ui-skill` 提供统一 CLI，可将当前 skill 安装到 Codex、Cursor、Claude Code 的个人 skill 目录。日常使用优先通过 CLI 安装，避免手动复制时漏掉 `references/`、`assets/`、`renders/` 或适配模板。

```bash
npx dig-ui-skill install codex
npx dig-ui-skill install cursor
npx dig-ui-skill install claude-code
npx dig-ui-skill status
```

默认安装路径：

| 工具 | 安装目录 |
| ---- | -------- |
| Codex | `~/.codex/skills/dig-ui` |
| Cursor | `~/.cursor/skills/dig-ui` |
| Claude Code | `~/.claude/skills/dig-ui` |

本仓库开发调试时建议从当前目录安装：

```bash
node bin/dig-ui-skill.mjs install cursor --source .
node bin/dig-ui-skill.mjs install --all --source .
node bin/dig-ui-skill.mjs install codex --source . --lang zh-CN
node bin/dig-ui-skill.mjs install codex --source . --lang en
```

需要持续跟随本地仓库改动时，可使用 symlink 模式：

```bash
node bin/dig-ui-skill.mjs install cursor --link --source .
```

更新已安装的 skill：

```bash
npx dig-ui-skill update cursor
npx dig-ui-skill update --all
```

`update` 会刷新标准资产，但会保留目标目录中已有的 `references/global-rules.local.md`。如果还没有 local rules，CLI 只会提示运行 `local init` / `local sync`，不会自动生成个人偏好。

`update` 也会保留用户 palette / style 资产。用户自定义 palette 的真源在 `~/.config/dig-ui-skill/palettes/`，用户自定义 style 的真源在 `~/.config/dig-ui-skill/styles/`；已安装 skill 中的 `references/local/palettes/` 与 `references/local/styles/` 只是同步副本。

个人 Palette 按实际保存的 ID 组合。大小写不同但内容相同的重复导入会复用原 ID。同步 Palette 失败时，上一次成功同步的副本仍可用于读取。

### WorkBuddy 导出

为 WorkBuddy 的「技能 → 添加技能 → 上传技能」流程生成一个自包含 ZIP：

```bash
npx dig-ui-skill export workbuddy
npx dig-ui-skill export workbuddy --output ~/Downloads/dig-ui-workbuddy.zip --lang en
```

导出的 ZIP 包含所选语言的 Skill，以及本机已有的个人规则、配色、风格和特效。上传前请检查包内内容。

默认输出路径是 `~/.config/dig-ui-skill/dig-ui-workbuddy.zip`；再次运行会直接覆盖该 ZIP，或覆盖 `--output` 指定的路径。

<a id="local-rules" name="local-rules"></a>

### 个人定制与 Global Rules

你可以直接告诉 Agent 希望长期保留的 UI 判断。它会按 `references/local-rules-builder.md` 将偏好写入用户资产，不需要 fork 官方 catalog，也不需要额外配置 AI API key：

```text
使用 dig-ui。把这条加入我的 local rules：
Dashboard toolbar 的 filter 保持在左侧，primary action 保持在右侧，默认使用紧凑密度。
```

个人 Global Rules 推荐放在仓库外配置中心，再同步到各工具：

仓库内的 [`references/global-rules.local.example.md`](./references/global-rules.local.example.md) 可直接用来了解规则写法。`local init` 会将它复制到用户配置中心；仓库示例仅供参考，个人修改应写入配置中心。

```bash
# 创建 ~/.config/dig-ui-skill/global-rules.local.md（已存在则不覆盖）
npx dig-ui-skill local init

# 首次同步到 Codex / Cursor / Claude Code
npx dig-ui-skill local sync --all

# 编辑配置中心后，显式推送覆盖各端副本
npx dig-ui-skill local sync --all --from-config

# 更新标准资产后一并同步个人规则
npx dig-ui-skill update --all --with-local --from-config
```

当配置中心与目标工具目录的 local 文件内容不一致时，默认不覆盖并报告冲突；使用 `--from-config` 覆盖目标，或使用 `local import --from <target> --force` 导入目标。

Cursor 个人 skill 安装到 `~/.cursor/skills/dig-ui`。如果某个业务仓库需要更稳定地触发 Dig UI，可额外安装项目 rule：

```bash
npx dig-ui-skill install cursor --project /path/to/your/repo
```

该命令会写入 `<repo>/.cursor/rules/dig-ui.mdc`，指向个人 skill 目录。Cursor 内置托管目录 `~/.cursor/skills-cursor` 不应手动写入，也不是本 CLI 的目标目录。

更多安装细节见 [INSTALL.zh-CN.md](./INSTALL.zh-CN.md)。

---

<a id="palette" name="palette"></a>

## 🎨 Color Palette Catalog 与 Palette Lab

当用户不是从品牌切入，而是从「整体配色」「网站 palette」「视觉 mood」切入时，优先选择 `paletteXX` catalog，例如 `references/catalogs/palettes/palette01.md`。Palette catalog 与品牌 catalog 并列，不替代 `dig`、`mono`、`editorial` 等视觉语言。

Palette catalog 的 source of truth 仍是 Markdown：

- `## Palette Contract` 的 fenced YAML block 定义 anchors、derived roles、site roles 和候选色。
- `## Dig UI CSS Tokens` 的 fenced CSS block 定义实际 Dig token。
- `renders/palettes/*.html` 只是运维预览和试色界面，不自动写回 Markdown。

Palette Lab 支持临时调整 `canvas`、`ink`、`primary`、`support`、`primary strong`、`support strong`，也可以点击候选第二强调色实时预览。确认后有两条路径：

1. 内置 catalog 维护：把确认后的 token 回写到对应 palette Markdown，再运行 render/validate。
2. 用户个人资产：点击 Palette Lab 的导出 ZIP，再通过 CLI 导入到用户配置中心。

用户 palette CLI：

```bash
# 导入导出的 JSON 或 ZIP，并同步到 Codex
npx dig-ui-skill palette import ~/Downloads/palette01.custompalette-20260710-120000.zip codex

# 查看用户 palette
npx dig-ui-skill palette list
npx dig-ui-skill palette show palette01.custompalette-20260710-120000

# 同步到所有已安装工具
npx dig-ui-skill palette sync --all
```

导入的 custom palette 只属于用户资产，不写回内置 `references/catalogs/palettes/`。CLI 会校验 `schema`、`token_contract`、anchors/roles 与 `--dig-*` token 的一致性；不一致的 JSON 会被拒绝。

---

<a id="style" name="style"></a>

## 🧩 Style Catalog 与 Style Lab

当用户不是从品牌或单纯配色切入，而是从「截图风格」「完整界面气质」「材质/形态/插画/组件语言」切入时，优先选择 `style-catalog`，例如 `references/catalogs/styles/cozy-arcade.md` 或 `references/catalogs/styles/quant-signal-console.md`。Style catalog 与 brand catalog、color palette catalog 并列，不替代它们。

选择内置 style 前，先读 [references/catalogs/styles/README.md](references/catalogs/styles/README.md)：它用任务、avoid 边界和预览 archetype 路由 17 个 style；一次任务只选择其中一条基础 style 线。

说「用液态玻璃风格」直接选用顶层 [Liquid Glass](references/catalogs/styles/liquid-glass.md)，底部导航和浮动工具栏使用玻璃，正文使用实底。

以角色为中心的任务、奖励和轻量移动交互，可以选**软萌街机（Cozy Arcade）**。玩法教学、规则图解和短说明，可以选它的子风格**纸面图解（Paper Infographic）**。纸面图解保留暖墨描边、药丸控件和短硬阴影，并用方格稿纸和批注组织信息，适合游戏规则手册、新手指引和普通产品的流程说明。[软萌街机定义](./references/catalogs/styles/cozy-arcade.md) · [纸面图解定义](./references/catalogs/styles/paper-infographic.md)

说「用 paper infographic 效果」或「用纸面图解风格」，或直接指定 `paper-infographic`，即可选中纸面图解。父子风格都能独立选用、预览、调参和导出。导出保存所选风格当时的完整亮暗主题。[软萌街机使用说明](#try-cozy-arcade) · [纸面图解使用说明](#try-paper-infographic)

Style catalog 的 source of truth 仍是 Markdown：

- `## Style Contract` 的 fenced YAML block 定义适用场景、避免场景、mood、shape、surface、illustration、component mapping 和 motion。
- `render.archetype` 必须显式声明；没有专属样张时使用 `token-sheet`。
- `## Dig UI CSS Tokens` 与 `## Dig UI Dark Tokens` 的 fenced CSS block 分别定义 light/dark token；两套都必须完整覆盖 surface、text、border、control 与 semantic-state token。
- `renders/styles/*.html` 只是运维预览和导出界面，不自动写回 Markdown。

Style Lab 支持在当前 Light / Dark mode 临时调整 `canvas`、`surface`、`ink`、`primary`、`support` 与 `border`；两个 mode 独立保留。导出时会把当前 `Style Contract`、`render.archetype` 和最终 `--dig-*` token 写入 `dig.style.export.v1` 的 customstyle，其中 `theme_tokens.light` / `theme_tokens.dark` 与对应两份 CSS 会同时打包。确认后有两条路径：

1. 维护内置 catalog 时，顶层风格更新对应的 Catalog Markdown，子风格更新 `references/style-sources/` 下的作者源稿。运行 `dig-ui-skill render all` 重建完整 Catalog 和预览，再用 `dig-ui-skill validate renders` 校验。[风格构建与校验](./references/render-ops.md#style-render-integrity)。
2. 用户个人资产：点击 Style Lab 的导出 ZIP，再通过 CLI 导入到用户配置中心。

用户 style CLI：

```bash
# 导入导出的 JSON、Markdown 或 ZIP，并同步到 Codex
npx dig-ui-skill style import ~/Downloads/quant-signal-console.customstyle-20260712-120000.zip codex

# 查看用户 style
npx dig-ui-skill style list
npx dig-ui-skill style show quant-signal-console

# 同步到所有已安装工具
npx dig-ui-skill style sync --all
```

导入的 customstyle 只属于用户资产，不写回内置 `references/catalogs/styles/`，也不进入内置 manifest。CLI 会校验 `schema`、`token_contract`、`render.archetype`、Style Contract 和 required `--dig-*` token；带双主题的资产还会逐项校验两个 mode。缺少核心 token 或使用不可用占位值会被拒绝；旧版没有 `theme_tokens` 的资产仍可导入，但不能作为双主题 source of truth。

品牌 catalog 页面同样提供 Brand Lab：临时调整核心颜色角色并导出 `custompalette`。它复用 Palette CLI 的 import / sync，不引入另一套不兼容的品牌资产格式。

---

<a id="palette-composition" name="palette-composition"></a>

## 组合 Catalog 和 Palette

打开[配色组合预览](#preview-composer)，选择基础 Catalog。选择「Catalog 原色」查看原有主题，或选择「自定义配色」，从 Dig 的浅深主题草稿开始。点击「编辑配色」，分别调整两种主题的颜色，再点击「应用到预览」检查对比度。切换 Catalog 可以比较同一配色在不同字体和组件上的效果。

下载 CSS 和 Palette JSON。将 CSS 放在基础 Catalog 样式之后，在目标区域设置 `data-dig-palette`，值取 JSON 的 `export_id`。最近的 `data-dig-theme="light"` 或 `data-dig-theme="dark"` 决定主题。用「导入 Palette JSON」把双主题文件保存到浏览器的个人配色库。

命令行使用独立的个人配色库。先导入下载的文件，再用返回的 ID 替换下例的 `my-colors`。

```bash
node bin/dig-ui-skill.mjs palette import ./my-colors.json
node bin/dig-ui-skill.mjs palette compose dig my-colors
```

设计桥接可同时传入 `"catalog": "dig", "palette": "my-colors"`。旧版单主题 Palette Lab 文件仍可导入和同步，组合时需要双主题文件。

<a id="shaders-effects" name="shaders-effects"></a>
<a name="独立-effects-能力"></a>

## 在 Dig UI 中使用 Shaders 特效

Shaders 为页面提供渐变、图案、噪声和鼠标反馈。先选择 layout、一个基础 catalog 和 blocks，再按区域用途添加 Effects recipe。当前接入使用 Shaders 4.0.4，支持原生 JavaScript 和 React。

以下示例从当前仓库执行。使用 `dig-ui-skill` 1.1.0 或更高版本时，可用 `npx dig-ui-skill` 替换 `node bin/dig-ui-skill.mjs`。生成的预览与导出包包含本地 provider；React 接入使用宿主应用的 React 依赖。

### 1. 使用现成 recipe 并预览

| Recipe | 组件 | 适合作为起点的区域 |
| --- | --- | --- |
| `flowing-ribbon` | FlowingGradient | 动态首屏或背景 |
| `dot-field` | DotGrid | 图案背景或局部插画 |
| `cursor-ripples` | FlowingGradient + CursorRipples | 局部区域的指针反馈 |
| `soft-grain` | SimplexNoise | 轻量纹理 |
| `radial-halo` | RadialGradient | 局部色彩光晕 |

```bash
node bin/dig-ui-skill.mjs effect list
node bin/dig-ui-skill.mjs effect show flowing-ribbon
node bin/dig-ui-skill.mjs effect preview flowing-ribbon --output ./effect-lab.html
```

通过项目 localhost/HTTPS 开发服务打开 effect-lab.html。在 Effect Lab 中调整 recipe 声明的参数，选择基础主题或导入自定义 palette/style，切换浅色/深色，检查挂载区域、宽度、暂停或静态预览。点击“导出特效”保存，再通过“打开特效 JSON / ZIP”继续编辑。草稿、撤销重做和恢复默认按资产基线管理；不匹配的旧草稿会保留并显示提示。

Lab 支持选择 recipe 和调整已声明控件。新组件树通过 JSON 编写后导入预览。

### 2. 组合 Shaders 组件

从完整合法 recipe 开始：

```bash
node bin/dig-ui-skill.mjs effect show flowing-ribbon > ./my-effect.json
```

将 id 改为 `my-effect`，填写中英文名称并记录自己的来源。例如，将 composition 数组替换为 FlowingGradient 加一层半透明 SimplexNoise。保留 `ribbon` 图层 ID，让已有速度、扰动和形态控件继续指向正确图层：

```json
[
  {
    "id": "ribbon",
    "type": "FlowingGradient",
    "props": {
      "colorA": { "token": "--dig-bg" },
      "colorB": { "token": "--dig-accent" },
      "colorC": { "token": "--dig-accent-2" },
      "colorD": { "token": "--dig-bg-soft" },
      "speed": 0.2, "distortion": 0.4, "seed": 12,
      "colorSpace": "oklch"
    }
  },
  {
    "id": "grain", "type": "SimplexNoise",
    "props": { "opacity": 0.12, "blendMode": "softLight" }
  }
]
```

这是 **composition 片段**，不能单独作为完整 recipe 导入。保留原 JSON 的 schema、provider、parameters、mount、runtime、fallback 和 assets。图层顺序决定组合顺序；使用 `Group` 的 children 嵌套，用 `maskSource` / `maskType` 引用遮罩图层。固定 SDK 支持 20 种混合模式和四种遮罩：alpha、alphaInverted、luminance、luminanceInverted。

组件名称与参数查阅生成的 [registry](./assets/effects/components.mjs)、[原始 recipes](./references/effects/) 和 [Effects 协议](./references/effects/README.md)。每个参数控件需绑定合法 layer/prop，并匹配其范围或选项。实时 DOM/摄像头捕获不在当前接入范围。未知组件、参数、枚举、缺失引用或循环引用会被拒绝。

```bash
node bin/dig-ui-skill.mjs effect import ./my-effect.json
node bin/dig-ui-skill.mjs effect preview my-effect --output ./my-effect-lab.html
```

### 3. 绑定主题并保留内容可用性

在 recipe 中使用 `{ "token": "--dig-accent" }` 等语义色；adapter 从宿主读取并解析成真实颜色后传给 Shaders。页面先应用所选 catalog 的 `--dig-*` token。需要显式覆写时使用 `theme_bindings.light` / `.dark` 的 layer.prop 映射；自定义 token 来源可传入 `tokens: () => resolvedTokenMap`。切换时先更新 token，再调用 `refreshTheme('dark')` 或改变 React 的 `theme` prop。

宿主容器需有尺寸、定位和隔离层级，正文及原生控件位于装饰层之上。按用途选择 background、hero-background、illustration 或 local-container。SDK 按 canvas bounds 跟踪指针事件，装饰层保留 DOM 输入、焦点和滚动。

减少动态效果、暂停/静态预览、页面隐藏/离屏或高密度/关键场景会采用静态降级。GPU 失败时内容仍可用。按任务与区域选择强度，并在实际目标设备上检查。

### 4. 接入 JavaScript 或 React 页面

将 recipe 安装到已有应用：

```bash
node bin/dig-ui-skill.mjs effect install flowing-ribbon --project ./my-app
```

生成目录为 `my-app/components/dig-effects/flowing-ribbon/`，包含 effect.json、preview.html、mount.mjs、Effect.jsx、runtime、资源和许可证。JS 模块与 JSON 通过 localhost/HTTPS 服务；React 使用支持 JSON/JSX 的宿主 bundler。

应用根目录的 JavaScript 页面先建立宿主：

```html
<section id="hero" style="position:relative;isolation:isolate;min-height:320px">
  <div style="position:relative;z-index:1">
    <h1>你的内容</h1>
    <button type="button">主要操作</button>
  </div>
</section>
```

应用 catalog token 后，在模块中挂载：

```js
import { mount } from './components/dig-effects/flowing-ribbon/mount.mjs';

const effect = mount(document.querySelector('#hero'), { mode: 'light' });
await effect.ready;
// 在宿主页面或组件卸载时调用 effect.destroy()。
```

React 从源文件的相对路径导入生成组件：

```jsx
'use client';
import Effect from './components/dig-effects/flowing-ribbon/Effect.jsx';

export default function Hero() {
  return (
    <Effect theme="light" style={{ minHeight: 320 }}>
      <h1>你的内容</h1>
      <button type="button">主要操作</button>
    </Effect>
  );
}
```

React wrapper 负责生命周期清理和 StrictMode，另支持 `paused`、`staticPreview` 和 `context`。自定义 recipe 更新使用协议中的共享 `mountEffect` / `DigEffect` adapter。更新采用完整配置替换：删除 transform 内部字段会恢复默认值，不继承前一次配置。provider 默认值仅用于运行时派生，存储与导出的原始 recipe JSON 保持不变。

### 5. 导出、同步、更新与恢复

```bash
# 导出、重开并同步个人 recipe 到已安装工具
node bin/dig-ui-skill.mjs effect export flowing-ribbon --output ./ribbon.zip
node bin/dig-ui-skill.mjs effect import ./ribbon.zip --all
node bin/dig-ui-skill.mjs effect sync --all

# 检查并维护应用中安装的特效
node bin/dig-ui-skill.mjs effect check --project ./my-app
node bin/dig-ui-skill.mjs effect diff flowing-ribbon --project ./my-app
node bin/dig-ui-skill.mjs effect update flowing-ribbon --project ./my-app
node bin/dig-ui-skill.mjs effect restore flowing-ribbon --project ./my-app
```

个人真源位于 `~/.config/dig-ui-skill/effects/`（或 `DIG_UI_CONFIG_HOME/effects`）；`references/local/effects/` 是工具安装副本。应用的 `.dig-ui-effects.json` 记录来源、修订、生成文件 hash 与历史。skill 更新与项目特效更新分别执行，见[安装说明](./INSTALL.zh-CN.md#effects-installation)。

相同内容导入/更新保持幂等。内容变化需要更高 revision；降级或相同 revision 替换需显式 `--force`。按 ID 执行项目 update/diff 会遵循安装记录的来源（资产 ID、JSON 或 ZIP），更新前先刷新该来源。项目 update 默认保留本地修改，force 替换会留下快照；restore 返回上一份不同状态，也能恢复快照中的本地编辑。restore 需要已有历史；首次安装或无变化更新不会产生上一版本。ZIP 包含可编辑 JSON、嵌入资源、预览、JS/React 入口、provider 代码和许可证；打包前记录资源来源及授权。CLI 支持 stored Dig 导出包，遇到不支持的压缩 ZIP 会给出诊断。

预览保持静态时，检查减少动态效果设置、暂停/静态控件、场景 dials 和 GPU 支持。导入/更新被拒绝时，先检查 schema/引用/revision 或本地修改诊断，再决定是否显式 force。草稿不匹配时重新打开对应原 JSON/ZIP；旧草稿会保留，不会自动覆盖不同基线。

---

## 🤖 方式一：AI 辅助极速工作流 (推荐)

这是最高效的现代工程师工作流，让 AI 帮你处理文件之间的同步。

### Step 1: 在 HTML 中直观调试 (Visual Tweaking)

不要在脑海里想象数值，**先在浏览器里调到满意为止**。

1. 在浏览器中打开对应的渲染页，例如 `renders/saas/intercom.html`。
2. 打开浏览器的 **审查元素 (DevTools)**，直接修改界面的 CSS。或者在代码编辑器里修改 HTML 顶部的 `<style>` 区块。
3. 反复调整数值（字号、留白、颜色等），直到视觉达到完美效果，并**记住你修改了哪些关键数值**。

### Step 2: 告诉 AI 你的诉求

回到你的 AI 编辑器（Cursor / Windsurf 等），直接用自然语言向 AI 提要求，让它帮你同步更新。

**Prompt 示例：**

> “我在预览 intercom 时觉得标题太小，所以我决定把 Hero Title 改大到 64px，并且我希望 primary button 的 padding 变厚一点变成 16px 32px。请帮我同时更新 `renders/saas/intercom.html` 里的 CSS，以及 `references/catalogs/saas/intercom.md` 中的 YAML 映射规范。”

AI 会自动去解析 HTML 修改代码，并把规矩准确地写入 `.md` 文件中。

---

## ✍️ 方式二：纯人工介入工作流 (SOP)

如果不希望依赖 AI，或者需要手动控制底层的每一个细节，你需要确保 HTML 和 Markdown 两头的数据严格对齐。完整的人工闭环包含以下 4 个步骤。

（假设任务：将 Sentry 风格的 `Hero Title` 字号从 `56px` 改为 `64px`）

### Step 1: 在 HTML 中验证视觉（改代码）

在纯静态 HTML 文件中修改并预览效果。

1. 打开预览文件：`renders/devops/sentry.html`。
2. 找到顶部的 `<style>` 标签。
3. 找到对应的基础变量（如 `:root` 下的 `--dig-text-5xl: 56px;`），将其手动修改为 `64px`，保存并刷新浏览器查看效果。

### Step 2: 在 Markdown 中更新基础变量（改词典）

将底层的尺寸变量更新到 Markdown 文档里，这决定了 AI 生成代码时的全局配置。

1. 打开文件：`references/catalogs/devops/sentry.md`。
2. 找到 `## 字号与行高`（或对应的基础定义区）的代码块。
3. 手动修改对应变量：

   ```diff
   - --dig-text-5xl: 56px;
   + --dig-text-5xl: 64px;
   ```

### Step 3: 在 Markdown 中更新 YAML 映射关系（改语法）

基础变量改了，还需要确认“排版角色”或“组件”有没有正确指向这个变量。

1. 继续在 `references/catalogs/devops/sentry.md` 中。
2. 找到 `typography:` 或 `components:` 这两个 YAML 块，找到对应的 `hero-title`。
3. 确认或修改它的绑定：

   ```yaml
   typography:
     hero-title:
       # 如果这里已经绑定了 var(--dig-text-5xl)，则不需要修改
       fontSize: "var(--dig-text-5xl)"
       # 如果你想强行写死特定值，可以改为：fontSize: "64px"
   ```

### Step 4: 动态 Token 说明书免维护特性

**💡 重点提示**：由于我们引入了 **Dynamic Token 运行时绑定** 技术，您修改了 `:root` 变量后，预览页面底部的“颜色色块”、“Hero 侧栏参数板”以及“Token 对照表”**不需要再手动修改**！
它们会自动通过原生的 JS 动态渲染器在运行时读取最新数据，实现免维护。

---

## 🛠 下一代 Python 自动化编译同步引擎

系统提供了一个高性能、 warning-free 的 **Python 自动化编译同步引擎**。它由 `sync-renders.sh` 统一调度入口，并在后台通过 `sync_renders.py` 执行核心逻辑。它可以**一键提取 Markdown 中的基础 CSS 变量、品牌显示名称、以及原厂设计描述，同步注入到对应的 HTML 渲染页中**。

### 核心自动化特性

1. **原厂描述与标题注入**：自动解析 Markdown Frontmatter 中的 `name` 和 `description` 元数据，将其动态写入 HTML 预览页的 Hero 区域。
2. **免维护动态 Swatches**：自动将静态色块绑定到 `style="background: var(--dig-accent)"` 变量，并注入 Token 运行时读取 JS，确保数值 100% 同步。
3. **智能路径深度校正**：根据各二级分类子目录的层级深度，自动对齐 relative resource paths（如 `../../assets/`），杜绝 CSS 无法解析问题。

### 使用指南

1. **直接修改 Markdown (改词典)**
   打开需要调整的 `.md` 文件（如 `references/catalogs/fintech/stripe.md`），直接修改代码块里以 `--dig-` 开头的 CSS 变量。

2. **在终端执行同步命令**
   在项目根目录下运行脚本。支持编译指定模块，或一次性编译全部模块：

   ```bash
   # 仅编译/同步指定的模块 (推荐，效率最高。模块名带不带 .md 后缀均可)
   ./sync-renders.sh stripe
   ./sync-renders.sh claude.md

   # 不加参数，一键同步所有 catalog 预览
   ./sync-renders.sh
   ```

3. **刷新浏览器预览**
   脚本会在毫秒级内完成同步更新。刷新浏览器中的 HTML 文件，即可看到最新效果！

---

<a name="layouts-blocks"></a>

## 📐 Layout 结构资产（与 Catalog 平级）

除 catalog 视觉 token 外，系统提供 **layout recipe** 层，负责页面区域划分、slot、响应式与信息密度。另有 **global rules** 层（`references/global-rules.md`，英文主规范；`references/global-rules.zh-CN.md` 为中文翻译）规定 i18n、dark/light、控件形态、一致性、React 组件化 select 等跨 catalog 行为；默认参与 AI 生成，可在对话中声明「不使用 global」关闭。

| 资产链 | 源文件 | 维护方式 |
| ------ | ------ | -------- |
| Global Rules | `references/global-rules.md` canonical（+ `references/global-rules.zh-CN.md` 翻译 + 用户配置中心 `global-rules.local.md`） | Agent 读取规则；validator 检查双语资产 |
| Dig Read / Anti-Tells / Preflight / Workflows | `references/dig-read.md`、`references/anti-tells.md`、`references/preflight.md`、`references/workflows/` | Agent 执行纪律与交付 gate |
| Catalog | `references/catalogs/**/*.md` | `renders/<category>/<slug>.html` |
| Layout | `references/layouts/<slug>.md` | Markdown contract + QA Notes |
| Block | `references/blocks/**/*.md` | Markdown contract + manifest 校验 |
| Local Extensions | `references/local/` | `extends` / overrides / synced user palettes and styles 文档化维护 |

当前内置 20 个 layout，覆盖 marketing、docs、workspace、dashboard、settings、runtime 等常见 Dig 产品界面。索引入口：

- 源文件索引：`references/layouts/README.md`

### 同步命令

```bash
# 同步 catalog render
./sync-renders.sh --all
dig-ui-skill render all

# Render Ops 总校验：catalog render + 双语资产 + layout/block 协议完整性
dig-ui-skill validate renders
npm run validate:renders
```

### Layout Markdown 协议

每个 layout 文件都应包含这些部分：

1. **Frontmatter**：`name`、`name_zh`、`slug`、`page_type`、`default_catalog`、`status`、`recommended_catalogs`、`description_zh`、`description_en`。
1. **Slots**：用 YAML 定义结构区域。需要强校验的区域设为 `required: true`。
1. **Applicable Scenarios**：写清楚适用页面，例如 dashboard 首页、单次 run 详情、设置表单。
1. **Avoid When**：写清楚不该使用的情况，并指向更合适的 layout。
1. **Recommended Catalogs**：列出推荐 catalog，例如 `dig, mono, wise`，并说明原因。
1. **Layout Rules**：只写结构规则，不写品牌色。例如“主内容占 8 栏，辅助区占 4 栏”“不允许卡片套卡片”。
1. **Responsive Rules**：写 desktop / tablet / mobile 的顺序、折叠、降密度策略。
1. **QA Notes**：写人工验收问题，例如首屏是否能 5 秒读懂、移动端是否横向滚动、操作按钮是否贴近对象。

### 用新版流程生成页面

如果你已经写好了一个页面的基础 layout，以前常见做法是直接告诉 LLM “把这个页面改成 PayPal 风格”。新版建议把这件事拆成两步：先稳定结构，再应用视觉。

```text
页面需求 / 已有页面实现
→ 选择或对齐一个 layout recipe
→ 选择一个 catalog
→ 结合 primitive 规则生成页面
→ 用 layout QA / catalog 规则 / validator 复查
```

三层职责要保持清楚：

- **Global rules = 跨 catalog 行为**：i18n、dark/light、控件形态、一致性、React 组件化 select、交互纪律。`references/global-rules.md` 是英文主规范，`references/global-rules.zh-CN.md` 是中文翻译。
- **Layout recipe = 骨架**：决定 slot、grid、信息密度、响应式顺序。
- **Catalog = 皮肤 / 品牌气质**：决定颜色、字体、圆角、surface、按钮和组件视觉。
- **Block library = 模块协议**：决定可复用 primitive 和 product module 的 slots、states、responsive rules 与 anti-patterns。
- **Local extensions = 项目沉淀**：通过 `references/local/` 扩展项目自己的 layout / block。
- **Primitive = 底层纪律**：决定 shell、grid、间距、focus、触控高度、基础 class。

**规则优先级**：用户 prompt > `global-rules.local.md` > `references/local/` > 当前安装语言资产 > `references/shared/` manifest。用户说「不使用 global」时跳过 global rules。

## 🧩 Block Library

Block Library 位于 `references/blocks/`，是这次架构优化的一部分：它补齐可复用界面协议，但不替代 layout 或 catalog。

它包含两类资产：

- `primitives/`：button、input、select、form-row、toast、modal、tooltip、tabs。
- `product/`：table-toolbar、runtime-log-stream、run-status-header、step-timeline、settings-row、empty-state、notification-item、search-result-row。

每个 block 必须包含 Use When、Avoid When、Slots、Token Binding、States、Responsive Rules、Accessibility、Anti-Patterns、QA Notes。

源码按 domain 组织语言资产：例如 `references/blocks/primitives/input.en.md` 与 `references/blocks/primitives/input.zh-CN.md` 是同一个 block 的两种语言说明。安装时 CLI 会按 `--lang` 抽取其中一种，生成无后缀的 `references/blocks/primitives/input.md`。

修改 block 后运行：

```bash
npm run validate:renders
```

## 🧱 Local Layout / Block Extensions

项目级扩展位于 `references/local/`。不要直接复制官方 layout/block 后静默修改，优先使用 `extends`：

```yaml
slug: project-agent-run-detail
extends: agent-run-detail
owner: ops-platform
status: active
task_type: execution
```

真正替换官方行为时放入 `references/local/overrides/`，并写明 `replacement_target`、`owner`、`reason`、`reviewed_at`。

### 个人本地 Global Rules

如果你希望长期保留个人生成偏好，推荐通过 CLI 创建仓库外配置中心：

```bash
npx dig-ui-skill local init
npx dig-ui-skill local sync --all
```

个人规则的唯一真源是 `~/.config/dig-ui-skill/global-rules.local.md`；各工具目录里的 `references/global-rules.local.md` 只是同步副本或软链接，不进入仓库提交。适合写入这类个人默认规则：

- 所有界面必须支持 i18n，默认至少有中文 / 英文（`zh-CN` / `en`）。
- 所有界面必须支持 dark / light 主题切换，并通过 token 或主题变量实现。
- 所有按钮默认使用药丸形态，保持 `44px` 以上可点击高度。
- React 表单中的 select / option 默认使用项目内 React 组件（例如 `Select`、`SelectTrigger`、`SelectContent`、`SelectOption`），不要在产品 UI 中直接写裸 `<select>` / `<option>`；静态 HTML 运维预览可在需要轻量控件时使用 `.dig-select`。
- React 产品 UI 中的 alert / confirm / prompt 使用项目内 `Alert`、`Toast`、`Dialog`、`AlertDialog`、`ConfirmDialog` 等组件，不直接使用浏览器原生阻塞弹窗。

编辑配置中心后，先显式推送到各工具，再运行 render ops 校验：

```bash
npx dig-ui-skill local sync --all --from-config
npm run validate:renders
```

local manifest 会按 rule id 与默认 `global-rules.md` 合并；例如你可以保持 `pill-buttons`、`consistency` 和 `react-select` 的 validator 开启，也可以在本地关闭某一项校验。个人规则可用中文或英文书写，但建议保留英文主规范中的 section heading 与 rule id，便于跨工具稳定合并。

### 让宿主 Agent 写入个人偏好

不需要为 `dig-ui-skill` 配置额外 AI API key。Codex / Cursor / Claude Code 本身已经具备自然语言理解能力；当用户要求更新个人 UI 偏好时，Agent 应读取：

```text
references/local-rules-builder.md
```

然后把偏好写入：

```text
~/.config/dig-ui-skill/global-rules.local.md
```

用户可以这样说：

```text
使用 dig-ui。把我的本地 global rules 更新一下：
Header 固定在顶部，高度紧凑，右侧放语言切换、主题切换和用户菜单。
```

Agent 可使用这些机械 helper：

```bash
npx dig-ui-skill local path
npx dig-ui-skill local show
npx dig-ui-skill local add --section "Header / Topbar" "Header stays sticky at the top with compact height."
npx dig-ui-skill local sync --all --from-config
```

推荐工作流：

1. **判断页面类型**
   先判断你的页面更像哪个 recipe。例如控制台首页用 `dashboard-overview`，运行控制台用 `runtime-console`，单次任务详情用 `agent-run-detail`，设置表单用 `settings-form`，高密度表格用 `data-table-workspace`，营销首屏用 `marketing-hero`。

1. **让 LLM 先对齐 layout recipe**
   要求 LLM 保留业务内容，但按 layout 的 slots、layout rules、responsive rules 和 QA Notes 调整结构。这个阶段重点是修正信息架构、移动端顺序、卡片嵌套、横向滚动和操作按钮位置。

1. **再指定 catalog**
   结构稳定后，再要求 LLM 应用某个 catalog，例如 `references/catalogs/fintech/paypal.md`。这个阶段重点是使用 catalog 的 `--dig-*` token、组件映射和视觉规则，不要让 catalog 改变页面信息架构。

1. **生成后复查**
   对照 layout recipe 看结构是否成立；对照 catalog 看视觉是否符合目标风格；对照 primitive 看 grid、间距、focus、触控高度和移动端是否守规矩。

可以直接复制下面的 prompt：

```text
我已经有一个页面基础实现。请按新版 Dig UI 流程重构：

1. 先将页面结构对齐到 `references/layouts/dashboard-overview.md`：
   - 保留业务内容
   - 按 layout 的 slots、layout rules、responsive rules 调整结构
   - 避免卡片套卡片
   - 移动端不要出现横向滚动
   - 操作按钮要靠近被操作对象

2. 再应用 `references/catalogs/fintech/paypal.md` 的 catalog：
   - 使用 catalog 中的 `--dig-*` token
   - 遵循组件映射、按钮、surface、typography 规则
   - 不要写死品牌 hex
   - 不要让 catalog 改变 layout 的信息架构

3. 最终输出可用页面代码，并说明：
   - 使用了哪个 layout recipe
   - 使用了哪个 catalog
   - 哪些地方为了响应式做了结构调整
```

简单记法：不要只说“帮我套 PayPal 风格”，而是说“用 `dashboard-overview` 这个结构，套 `paypal` 这个视觉”。这样 LLM 不容易为了追求品牌气质，把 dashboard 改成 marketing page，也不容易破坏信息密度和移动端可用性。

### 修改现有 layout 的 SOP

适用于调整 slot、结构比例、响应式顺序、适用场景或 QA 说明。

1. **确认要改哪个 layout**
   先打开 `references/layouts/README.md`，根据页面类型选择最接近的 recipe。例如：

   - 控制台首页：`dashboard-overview`
   - Agent 运行控制台：`runtime-console`
   - 单次 run 详情：`agent-run-detail`
   - 高密度表格工作台：`data-table-workspace`

1. **编辑源文件**
   打开 `references/layouts/<slug>.md`。Layout 是信息结构协议，不是视觉预览文件。

1. **保持 slot、规则和 QA Notes 对齐**
   如果删除或重命名 slot，要同步更新 `Slots`、`Layout Rules`、`Responsive Rules` 和 `QA Notes`。required slot 必须能映射到真实页面实现里的稳定区域。

1. **只写结构，不写品牌视觉**
   可以描述 grid、gap、column span、order、stacking、overflow 策略。不要写死品牌 hex、专属渐变或一次性装饰。需要颜色、字体、圆角、阴影时交给 catalog token。

1. **人工结构复查**
   按 QA Notes 检查目标页面或设计稿：

   - Desktop：首屏主焦点是否清楚，grid 比例是否合理。
   - Tablet：主次内容是否按规则堆叠，操作是否仍靠近对象。
   - Mobile：是否无横向滚动，按钮是否可点，表格/列表是否降密度。
   - Catalog 独立性：结构规则是否仍能套用到 `dig`、`mono`、`editorial`、`wise`、`apple` 等不同视觉语言。

1. **运行协议校验**

   ```bash
   npm run validate:renders
   ```

   校验会检查 manifest、双语资产、layout/block 协议完整性和 catalog render 健康度。

### 新增 layout 的 SOP

适用于新增一个页面类型或已有 20 个 recipe 无法覆盖的新结构。

1. **先判断是否真的需要新增**
   如果只是 dashboard 的轻微变体，优先扩展 `dashboard-overview` 的 rules 或新增 QA Notes；只有信息架构明显不同，才新增 layout。

1. **从模板复制**

   ```bash
   cp references/layouts/_template.md references/layouts/<new-slug>.md
   ```

1. **填写 frontmatter**
   `slug` 必须与文件名一致。`page_type` 建议使用已有枚举：`marketing`、`docs`、`dashboard`、`runtime`、`settings`、`workspace`。`status` 新增时先用 `draft`。

1. **定义 slots**
   把页面骨架拆成稳定区域，例如 `topbar`、`sidebar`、`primary_panel`、`secondary_panel`、`activity_feed`。核心区域设为 `required: true`；辅助区域可以设为 `false`。

1. **写适用与禁用场景**
   `Applicable Scenarios` 说明什么时候选它；`Avoid When` 说明什么时候不要选它，并指向替代 layout。这能帮助 AI 后续少选错结构。

1. **写 Layout / Responsive Rules**
   明确 desktop 的 grid 占比、tablet 的堆叠顺序、mobile 的降密度策略。规则应能指导真实页面实现，而不只是描述预览长什么样。

1. **至少做两轮复查**
   第一轮只看结构：slot 是否完整、主次是否清楚、移动端是否可用。第二轮看 catalog 独立性：确认 layout 没有写死某个视觉语言的颜色、字体、圆角或装饰。

1. **运行校验**

   ```bash
   npm run validate:renders
   ```

   新增 layout 必须通过 manifest 与双语资产检查。若 validator 报 FAIL，不要合入或交付。

1. **更新说明文档**
   如果这是正式新增到布局库的 recipe，同步更新 `references/layouts/README.md` 的 layout 库表格。

### Layout 运维注意事项

- **不要为 layout 维护 HTML render 文件**：源头永远是 `references/layouts/*.md`。
- **不要让 layout 绑定单一 catalog**：Layout 可以推荐 catalog，但不应写死品牌色、字体或专属视觉装饰。
- **不要卡片套卡片**：如果 `.dig-surface` 里再嵌 `.dig-surface`，validator 会报 WARN，通常应该拍平结构。
- **required slot 要真实可实现**：slot 名称大小写和下划线要稳定，能映射到真实页面结构。
- **移动端优先保证可操作**：不要把表格强行缩小到不可读；必要时改成 stacked rows、摘要卡片或分组列表。
- **改结构后要重新校验**：运行 `npm run validate:renders`，并按 QA Notes 人工复查结构。

---

## 🎨 史诗级毛玻璃 Hub 手册导航中心 (`renders/index.html`)

为了方便设计师和开发者在 89 个 catalog 预览中探索，我们提供了设计系统 Hub 首页：

- **专属强调色 Glow Hover 动效**：每个品牌卡片在 hover 时，会自动读取并在背景散发该品牌专属强调色（如 Stripe 的紫色、Claude 的暖色、Ferrari 的红色）的柔和光影。
- **实时模糊搜索 (Search)**：支持在顶部输入框输入任意品牌名称或关键词进行毫秒级过滤。
- **智能分类导航标签 (Tabs)**：以毛玻璃卡片和极高保真的排版设计，将 catalog 预览有序归类为 AI 平台、开发工具、DevOps、金融科技、色彩目录、style catalog 等分类。

---

## 🆕 如何分类或新增一个设计系统模板

为了更好地组织和隔离模板，系统现已全面启用 **场景语义分类目录**：

- `ai-llm` (AI & LLM 平台，如 `claude`, `together.ai`)
- `dev-tools` (开发者工具 & IDE，如 `cursor`, `vercel`)
- `devops` (后端、数据库与运维，如 `supabase`, `mongodb`)
- `saas` (效率与 SaaS 软件，如 `linear.app`, `notion`)
- `creative-tools` (设计与创意工具，如 `figma`, `framer`)
- `fintech` (金融科技与加密货币，如 `stripe`, `wise`)
- `ecommerce` (电商与零售，如 `shopify`, `airbnb`)
- `media-consumer` (媒体与消费科技，如 `apple`, `spacex`)
- `automotive` (汽车与工业，如 `ferrari`, `tesla`)
- `other` (其它通用基础分类，如 `dig`, `mono`, `editorial`)

当你想要衍生或新增一套全新风格时，只需三步：

1. **新建 Markdown 字典**
   在对应的分类目录下新建你的 MD 文件，例如：`references/catalogs/saas/slack.md`，并在里面写好 YAML Frontmatter、Description 以及 CSS Tokens 变量块。
1. **执行编译指令**
   在终端运行：

   ```bash
   ./sync-renders.sh slack
   ```

   **脚本会自动发现缺失的 HTML 文件，并自动在对应的子目录下克隆生成一个 `slack.html` 预览页**（例如 `renders/saas/slack.html`），随后无缝注入你刚写的 CSS 变量、Eyebrow、H1 标题和 original description！
1. **完成！前往微调**
   打开新生成的 `renders/saas/slack.html`，刷新浏览器，即可在 1 秒内拥有一个跑通的全新主题预览页，现在你可以继续在上面自由修改 DOM 结构和样式了。

### 💡 改变类目说明

本系统完全支持动态分类移动。如果你想将一个已有的模版移动到另一个类目：

1. 直接将 `references/catalogs/` 下的 `.md` 字典移动到新的子目录下。
1. 同时将 `renders/` 下的对应 `.html` 预览移动到同名的新子目录下。
1. 运行 `./sync-renders.sh` 刷新编译链接，随后 Python 引擎会自动重写路径并对齐 relative paths！
