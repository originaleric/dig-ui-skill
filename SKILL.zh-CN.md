---
name: dig-ui
description: 用于 Dig 网页与产品界面的设计系统 skill。Use when the user mentions dig-ui, dig-ui-skill, Dig UI, catalog/wise, catalog/dig, CSS token, layout recipe, block library, dashboard, runtime, marketing, landing page, landing-page, 落地页, 着陆页, docs, or frontend UI review. Read global-rules.md first, then local rules and local extensions when present.
---

# dig-ui

Dig UI 是 AI 可执行的产品界面设计系统。它通过 `dig-read + workflow + layout + catalog + block + token + global/local rules + render ops` 帮助 agent 生成、审查和维护稳定的产品 UI。

## 读取优先级

1. 用户当前 prompt
2. `references/local/palettes/` 或 `~/.config/dig-ui-skill/palettes/`（当用户指定本地/custom palette 时）
3. `references/local/styles/` 或 `~/.config/dig-ui-skill/styles/`（当用户指定本地/custom style 时）
4. `references/global-rules.local.md`（若存在）
5. `references/local/`（若存在，用于项目级 layout / block 扩展）
6. 当前安装语言的 `references/global-rules.md`
7. 当前安装语言的 `references/dig-read.md`、`references/anti-tells.md`、`references/preflight.md`、`references/workflows/`
8. 当前安装语言的 `references/layouts/`、`references/catalogs/`、`references/blocks/`
9. `references/shared/` 中的 manifest、token、primitive

若用户明确说「不使用 global / skip global / no global rules」，本次任务跳过 global rules 和 local global rules，但仍可使用 layout、catalog、block、primitive。

## 工作流

### Marketing 与 Landing Page 路由

营销整页任务先读 [Marketing workflow](references/workflows/marketing.md)。用户请求 landing page、landing-page、落地页、着陆页或同类获客目标时，同时读取 [Landing Page 模块](references/workflows/marketing/landing-page.md)。共用一次上下文判断，按实际请求采用完整或局部范围；用户把官网称为 landing page 时保留合理多入口。不能只凭 legacy `page_type: marketing` 将登录、404、已登录账单或操作界面引入营销流程。与其他 workflow 组合时不重复 intake；catalog 选择机制与既有适用边界保持。

### 1. 输出 Dig Read

按任务读取适用的 [Review](references/workflows/review.md)、[Redesign](references/workflows/redesign.md)、[Execution](references/workflows/execution.md) 或 [Image Reference](references/workflows/image-reference.md)，再做资产选择。只审查时交付审查结果。已有页面改造按 Redesign 确定范围，局部修改用现有 layout、catalog 和 blocks 作为起点。

对页面生成或 UI review 任务，先读取 `references/dig-read.md`，再用一句话确认：

```text
<task type> page for <target user / job>,
using <layout> layout + <catalog> catalog.
```

然后给出四个 dials：

- `INFORMATION_DENSITY`
- `BRAND_EXPRESSIVENESS`
- `INTERACTION_ENERGY`
- `OPERATIONAL_CRITICALITY`

### 2. 选择 layout

需要选择 layout 时，先读 `references/layouts/README.md`，再读取最匹配的 layout 文件。layout 负责信息结构、slots、响应式顺序和 QA notes，不负责品牌色。

若存在 `references/local/manifest.yaml` 或 `references/local/layouts/`，优先判断是否有项目级 layout 更适合。local layout 应使用 `extends`，避免静默复制官方 layout。

### 3. 选择 catalog

写 CSS 前必须先选一个 catalog。用户明确指定时用户优先；未指定时按 layout 的 `default_catalog` 和 `recommended_catalogs` 推断。

常用 catalog：

- `dig`：Dig 默认产品语言
- `mono`：克制、灰阶、高密调试
- `editorial`：叙事、发布、品牌表达
- `wise`：移动优先、消费级 fintech
- `apple`：高端产品发布、系统原生感
- `paletteXX`：以整体网站配色、mood 或颜色组合为入口的 color palette catalog
- `style-catalog`：以完整视觉语法为入口；当用户指定非品牌风格、截图风格、材质/形态/插画/组件气质时使用，例如 `cozy-arcade`、`quant-signal-console`
- `custompalette`：用户通过 Palette Lab 导入到 `~/.config/dig-ui-skill/palettes/`，并可同步到 `references/local/palettes/` 的本地 palette；只属于用户资产，不写入内置 catalog
- `customstyle`：用户通过 Style Lab 导入到 `~/.config/dig-ui-skill/styles/`，并可同步到 `references/local/styles/` 的本地 style；只属于用户资产，不写入内置 catalog

用户指定品牌、产品或成熟视觉语言时使用 brand catalog；用户指定 mood、整体 palette 或颜色组合时使用 palette catalog；用户指定完整的非品牌视觉语法、截图风格或组件气质时使用 style catalog；用户明确指定本地 style 资产或复用已导出的风格时使用 customstyle。同一页面或同一组组件不要混用多个 base catalog。

当决定使用内置 style catalog 时，读取 `references/catalogs/styles/README.md` 后再选择具体 style。它按任务、avoid 边界与 render archetype 路由，避免仅因颜色或标题气质相似而误选 style。

用户说「用 paper infographic 效果」或「用纸面图解风格」时，直接选用 [paper-infographic](references/catalogs/styles/paper-infographic.md) 并应用它完整的双主题规则。子风格与顶层风格都可单独选用。

用户说「Liquid Glass」或「用液态玻璃风格」时，直接选用顶层 [liquid-glass](references/catalogs/styles/liquid-glass.md)，将玻璃用于底部导航和浮动工具栏。完整的 Apple 品牌或产品展示使用 [apple](references/catalogs/media-consumer/apple.md)。

同时选择 Catalog 和 Palette 时，保留一个品牌或风格基础 Catalog，并通过可选 `palette` 应用浅深色覆盖。用 `dig-ui-skill palette compose <catalog> <palette>` 获取 CSS 与语义 token，按 [组合协议](references/color-palette-catalogs.md#catalog-and-palette-composition) 应用到页面范围。

### 4. 选择 blocks

涉及常见组件或业务模块时，读取 `references/blocks/README.md` 和相关 block 文件。优先使用 block 协议，不临时发明重复结构。

常见 blocks：

- primitive：button、input、select、form-row、toast、modal、tooltip、tabs
- product：table-toolbar、runtime-log-stream、run-status-header、step-timeline、settings-row、empty-state、notification-item、search-result-row

若存在 `references/local/blocks/`，先判断项目级 block 是否更适合。

### 5. 应用 token / primitive / global rules

实现样式时先定义 token、font、type scale、spacing、radius、shadow、background/grid 行为。组件样式引用 `--dig-*` token 或项目主题变量，不写死 dark/light hex。

### 6. 过滤 anti-tells

交付前读取 `references/anti-tells.md`，过滤 AI 常见坏味道，尤其是：

- 通用紫蓝 AI SaaS 渐变
- 所有内容都塞 card
- runtime / execution 页面 landing 化
- 同一业务列表混用 table / card / feed
- 用 glow 替代真实状态层级

### 7. Preflight 和 Render Ops

交付前读取 `references/preflight.md`。如果修改了 catalog 或 render 相关资产，还应运行或建议运行：

```bash
dig-ui-skill render all
dig-ui-skill validate renders
```

render 只用于 catalog 视觉维护预览，不是第二套规范；layout 和 block 以 Markdown 协议为准。若 render 与 markdown 冲突，以 markdown / manifest 为准。

## 个人 Local Rules

当用户明确要求“记住”、“沉淀”或“加入我的 Dig 本地规则”时，当前 Host Agent 必须读取 `references/local-rules-builder.md`，将偏好归类、去重并写入用户配置中心：

```text
~/.config/dig-ui-skill/global-rules.local.md
```

- 这是个人规则的唯一真源；不要编辑共享 `references/global-rules.md`，也不要编辑项目仓库中的 ignored local 文件。
- 使用 `local add --no-sync` 写入后再同步：用户未指定范围时执行 `dig-ui-skill local sync --all --from-config`，仅同步已安装的受支持 Host Agent；指定范围时只同步该目标并显式使用 `--from-config`。
- 规则写入完成后，报告章节、写入内容和各目标的同步结果。
- 仅当用户明确要求持久化时写入；讨论、建议或不明确的偏好不得自动沉淀。
- Host Agent 是通用角色，不假定当前工具为 Codex、Cursor、Claude Code 或任何特定产品。

## Runtime 命名边界

`runtime` 历史上既像 page type 又像视觉皮肤。新规则中优先使用：

- `task_type: execution` 表示运行、调试、观测类任务
- `catalog: runtime` 仅在未来作为视觉皮肤落地时使用

保留旧的 `page_type: runtime` 只是为了兼容既有 layout 与历史资产。

## 独立 Effects 能力

页面按 `layout + 一个 base catalog + 可选 palette + blocks + effects` 组合。Effects 独立于所有 brand / palette / style catalog；Shaders 只是渲染 provider，不新增 catalog 类型或兼容 catalog 白名单。

用户要求动态背景、shader、材质、网点或鼠标特效时，读取 `references/effects/README.md`、`references/shared/effect-manifest.yaml` 和所选 recipe JSON。颜色通过语义 token 绑定当前主题，适用性按挂载区域、阅读密度、交互强度和任务关键性判断。保持业务 DOM、焦点和滚动可用，统一执行 reduced-motion、静态降级及资源释放。

使用独立 Effect Lab 预览和调参。个人资产由 `dig-ui-skill effect import / list / show / preview / export / sync` 管理；项目应用由 `effect install / check / diff / update / restore --project` 管理。导出配置为真源，框架代码和预览均由它生成。修改 Effects 后运行 `npm run build:effects`、`npm run validate:effects` 和 `npm run test:effects:browser`。
