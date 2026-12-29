<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/dig-mark.png">
    <img src="./assets/dig-logo.png" width="76" alt="Dig UI logo">
  </picture>
</p>

<h1 align="center">Dig UI Skill</h1>

<h3 align="center">让你的 AI 更懂审美。</h3>
<p align="center">探索不同风格，自由定制配色，让 Codex、Cursor 和 Claude Code 持续生成设计一致的产品界面。</p>

<p align="center">
  <a href="#install-once"><b>快速安装</b></a> &nbsp;·&nbsp;
  <a href="#showcase"><b>Showcase</b></a> &nbsp;·&nbsp;
  <a href="#inside"><b>设计系统</b></a> &nbsp;·&nbsp;
  <a href="./USAGE.zh-CN.md#preview"><b>全部预览</b></a> &nbsp;·&nbsp;
  <a href="#gallery"><b>新增 Style</b></a> &nbsp;·&nbsp;
  <a href="./USAGE.zh-CN.md"><b>使用指南</b></a> &nbsp;·&nbsp;
  <a href="./README.md"><b>English</b></a>
</p>

<p align="center">
  <a href="./LICENSE"><img alt="License: Apache-2.0" src="https://img.shields.io/badge/License-Apache--2.0-blue.svg"></a>
  <a href="https://www.npmjs.com/package/dig-ui-skill"><img alt="npm package" src="https://img.shields.io/badge/npm-dig--ui--skill-red.svg"></a>
  <img alt="Catalog previews" src="https://img.shields.io/badge/catalogs-91-0071e3">
  <img alt="Layout recipes" src="https://img.shields.io/badge/layouts-20-111111">
  <img alt="Styles" src="https://img.shields.io/badge/styles-17-6553ba">
</p>

<p align="center">
  <a href="./assets/readme-showcase/frames/hero.svg"><img src="./assets/readme-showcase/frames/hero.svg" alt="Orbit 的产品首页、运行概览和移动界面" width="100%"></a>
</p>

**Dig UI 是为 AI 编程助手设计的可定制 UI 系统。** 选好风格、配色和操作习惯，下一页就能沿用。

<a id="install-once" name="install-once"></a>

## 快速安装

```bash
npx dig-ui-skill install --all
```

安装后，在项目中试试这句。

```text
用 Dig UI 设计一个支持浅色和深色的控制台，把需要处理的失败任务放在最前面。
```

只安装到一个工具时，把 `--all` 换成 `codex`、`cursor` 或 `claude-code`。

使用当前仓库的配色组合、营销和页面改造流程，请在仓库根目录运行 `node bin/dig-ui-skill.mjs install codex --source .`。

[安装与更新](./INSTALL.zh-CN.md#installation) · [WorkBuddy](#workbuddy) · [在本机预览](./USAGE.zh-CN.md#preview)

## Showcase

[对比风格](#directions) · [做落地页](#landing-pages) · [做控制台](#interfaces) · [换配色](#palette-composer) · [加动效](#shaders-effects) · [改进已有页面](#redesign) · [保存偏好](#personal-customization)

下面的示例使用虚构产品和演示数据。点击截图查看大图，复制图下的提示词，换成自己的项目试试。

<a id="directions" name="directions"></a>

### 01　一句需求，四种设计

Orbit 帮团队追踪 AI 工作流。保留同一份标题、导航和预约入口，看四种风格怎样改变首屏。

<table>
  <tr>
    <td align="center" valign="top" width="50%"><a href="./assets/readme-showcase/frames/dig.svg"><img src="./assets/readme-showcase/frames/dig.svg" alt="Dig" width="100%"></a><br><strong>Dig</strong></td>
    <td align="center" valign="top" width="50%"><a href="./assets/readme-showcase/frames/monochrome.svg"><img src="./assets/readme-showcase/frames/monochrome.svg" alt="Monochrome" width="100%"></a><br><strong>Monochrome</strong></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="50%"><a href="./assets/readme-showcase/frames/hologram-moire.svg"><img src="./assets/readme-showcase/frames/hologram-moire.svg" alt="Hologram Moiré" width="100%"></a><br><strong>Hologram Moiré</strong></td>
    <td align="center" valign="top" width="50%"><a href="./assets/readme-showcase/frames/cyberpunk-neon.svg"><img src="./assets/readme-showcase/frames/cyberpunk-neon.svg" alt="Cyberpunk Neon" width="100%"></a><br><strong>Cyberpunk Neon</strong></td>
  </tr>
</table>

```text
用 Dig UI 为 Orbit 设计一个 AI 工作流监控首页。主按钮是「预约演示」。
保持文案和布局一致，分别用 Dig、单色、珠光全息和赛博霓虹出四版。
```

[Dig](./references/catalogs/other/dig.md) · [Monochrome](./references/catalogs/styles/monochrome.md) · [Hologram Moiré](./references/catalogs/styles/hologram-moire.md) · [Cyberpunk Neon](./references/catalogs/styles/cyberpunk-neon.md)

<a id="inside" name="inside"></a>

## 三种设计起点

### Catalog

<p align="center">
  <a href="./assets/readme-showcase/frames/readme-catalog-detail.svg"><img src="./assets/readme-showcase/frames/readme-catalog-detail.svg" alt="Catalog 的 token、排版、surface 与颜色角色" width="100%"></a>
</p>

从 [73 套产品 Catalog](./references/catalogs/README.md) 中选一套，为不同页面统一字体、间距、颜色和控件样式。比如用 [Dig](./references/catalogs/other/dig.md) 做控制台，概览页和详情页就能沿用同一套标题层级和按钮样式。

**如何定制**　打开 Brand Lab，点选颜色格预览效果。满意后导出为个人配色，在其他页面复用。

### Palette

<p align="center">
  <a href="./assets/readme-showcase/frames/readme-palette-detail.svg"><img src="./assets/readme-showcase/frames/readme-palette-detail.svg" alt="Palette Lab 的颜色锚点与角色映射" width="100%"></a>
</p>

如果已经有品牌色，可以从 Palette Lab 开始。调整背景、正文、主色和辅助色，查看它们在页面中的实际效果。

**如何定制**　在 [Palette Composer](#palette-composer) 中选择基础 Catalog，分别编辑浅色和深色主题。应用时检查对比度，导出 CSS 和 JSON，保留原有布局、字体和组件形状。

### Style

<p align="center">
  <a href="./assets/readme-showcase/frames/readme-style-detail.svg"><img src="./assets/readme-showcase/frames/readme-style-detail.svg" alt="Quant Signal Console 的对比 UI surface 样张" width="100%"></a>
</p>

从 [17 套内置风格](./references/catalogs/styles/README.md) 中选择适合内容的视觉表达。图中的 Quant Signal Console 用网格、等宽数字和紧凑的图表呈现实时信号。讲解产品流程时，可以换用纸面图解的方格纸和批注。

**如何定制**　在 [Style Lab](./USAGE.zh-CN.md#style) 中分别调整浅色和深色主题的六个核心颜色角色。导出的 `customstyle` 同时保存两套主题和风格规则。

### 一套规则，跨项目复用

**Layout** 安排内容，**Blocks** 定义组件行为。每页选一个基础 Catalog 或 Style，再按需叠加个人配色和局部特效。

<p align="center"><code>Layout</code> + <code>基础 Catalog</code> + <code>可选 Palette</code> + <code>Blocks</code> + <code>可选 Effects</code></p>

> 给工作流监控工具 Orbit 做一个运行概览。沿用 Dig 的布局密度和按钮样式，换成我的品牌色。以后所有控制台都把筛选放左边，主要操作放右边。

配色可以单独导出，工具栏的习惯可以存为[个人规则](#personal-customization)。这些文件归你所有，保存在仓库外的 `~/.config/dig-ui-skill/`，换项目或换编程工具时都能带走。

<details>
<summary><strong>查看组合方式和各层规范</strong></summary>

| 你想决定什么 | 从这里开始 |
| --- | --- |
| 页面要完成什么任务 | [Dig Read](./references/dig-read.md) |
| 信息顺序与组件行为 | [20 套布局](./references/layouts/README.md) · [Blocks](./references/blocks/README.md) |
| 视觉语言与主题 | [73 套产品 Catalog、17 套风格、1 套基础配色](./references/catalogs/README.md) |
| 营销、执行界面、参考图和改造流程 | [Workflows](./references/workflows/README.md) |
| 交付前的状态与交互检查 | [Preflight](./references/preflight.md) |

</details>

## 更多案例

<a id="landing-pages" name="landing-pages"></a>

### 02　落地页，先想清楚访客下一步要做什么

软件团队想预约演示，音箱买家想先看产品，工作室访客想了解作品再联系。每个首屏只突出对应的主要动作。

<table>
  <tr>
    <td align="center" valign="top" width="33%"><a href="./assets/readme-showcase/frames/landing-0.svg"><img src="./assets/readme-showcase/frames/landing-0.svg" alt="软件 · 预约演示" width="100%"></a><br><strong>软件 · 预约演示</strong></td>
    <td align="center" valign="top" width="33%"><a href="./assets/readme-showcase/frames/landing-1.svg"><img src="./assets/readme-showcase/frames/landing-1.svg" alt="产品 · 探索音箱" width="100%"></a><br><strong>产品 · 探索音箱</strong></td>
    <td align="center" valign="top" width="33%"><a href="./assets/readme-showcase/frames/landing-2.svg"><img src="./assets/readme-showcase/frames/landing-2.svg" alt="工作室 · 联系合作" width="100%"></a><br><strong>工作室 · 联系合作</strong></td>
  </tr>
</table>

```text
用 Dig UI 给这款无线音箱做落地页。访客来自新品邮件，首屏展示产品，
接着介绍已确认的功能。没有提供的价格、评价和优惠不要补写。
```

**页面该写多长？** 从新品邮件点进来的老用户，可能只想看音箱和购买入口。第一次接触产品的访客，可能更关心它适合什么房间、怎么连接设备。Dig UI 会根据受众、访问来源和做决定前需要了解的信息，安排首屏内容、后续说明和主要操作。

这套营销工作流也适用于官网、功能介绍、产品发布和公开定价页。官网可以保留文档、登录等多个入口。只改首屏时，调整就限于首屏。

[营销通则](./references/workflows/marketing.md) · [落地页专项](./references/workflows/marketing/landing-page.md) · [更多示例](./USAGE.zh-CN.md#marketing-landing-page)

<a id="interfaces" name="interfaces"></a>

### 03　从总览进入一次失败的运行

<table>
  <tr>
    <td align="center" valign="top" width="50%"><a href="./assets/readme-showcase/frames/overview.svg"><img src="./assets/readme-showcase/frames/overview.svg" alt="运行概览 · Dig" width="100%"></a><br><strong>运行概览 · Dig</strong></td>
    <td align="center" valign="top" width="50%"><a href="./assets/readme-showcase/frames/run.svg"><img src="./assets/readme-showcase/frames/run.svg" alt="运行详情 · Mono" width="100%"></a><br><strong>运行详情 · Mono</strong></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="50%"><a href="./assets/readme-showcase/frames/settings.svg"><img src="./assets/readme-showcase/frames/settings.svg" alt="通知设置 · Apple" width="100%"></a><br><strong>通知设置 · Apple</strong></td>
    <td align="center" valign="top" width="50%"><a href="./assets/readme-showcase/frames/docs.svg"><img src="./assets/readme-showcase/frames/docs.svg" alt="快速上手 · Editorial" width="100%"></a><br><strong>快速上手 · Editorial</strong></td>
  </tr>
</table>

```text
用 Dig UI 设计 Orbit 的运行详情页。让值班同事先看到哪一步失败、
缺少什么权限，以及在哪里重试。窄屏上先显示步骤，再显示输入输出。
```

[dashboard-overview](./references/layouts/dashboard-overview.md) · [agent-run-detail](./references/layouts/agent-run-detail.md) · [settings-form](./references/layouts/settings-form.md) · [docs-article](./references/layouts/docs-article.md)

<a id="palette-composer" name="palette-composer"></a>

### 04　保留布局，换成自己的品牌色

三张图使用同一组数据、字号和组件。后两张应用了从 Palette Composer 导出的同一份个人配色。

<table>
  <tr>
    <td align="center" valign="top" width="33%"><a href="./assets/readme-showcase/frames/overview-compact.svg"><img src="./assets/readme-showcase/frames/overview-compact.svg" alt="Dig 原色" width="100%"></a><br><strong>Dig 原色</strong></td>
    <td align="center" valign="top" width="33%"><a href="./assets/readme-showcase/frames/rose.svg"><img src="./assets/readme-showcase/frames/rose.svg" alt="自定义 · 浅色" width="100%"></a><br><strong>自定义 · 浅色</strong></td>
    <td align="center" valign="top" width="33%"><a href="./assets/readme-showcase/frames/night.svg"><img src="./assets/readme-showcase/frames/night.svg" alt="自定义 · 深色" width="100%"></a><br><strong>自定义 · 深色</strong></td>
  </tr>
</table>

在 **Palette Composer** 中分别编辑浅色和深色，点击「应用到预览」检查文字、按钮、边框和键盘焦点的对比度。下载的 CSS 与 JSON 使用同一个配色 ID。

<p align="center">
  <a href="./assets/readme-showcase/frames/composer.svg"><img src="./assets/readme-showcase/frames/composer.svg" alt="编辑主色、应用修改、切换主题和导出" width="700"></a>
</p>

```text
用 Dig UI 把我导入的个人配色应用到控制台，保留字体、间距和组件形状。
```

**建立自己的配色库**

在 Palette Composer 点击「导入 Palette JSON」，选择刚下载的双主题文件。浏览器成功保存后，下次在同一浏览器打开这个预览，就能从「个人配色」中选取、编辑或比较配色。如果浏览器无法保存，配色仅在当前预览中可用。请保留 JSON 文件，方便以后重新导入。

浏览器和命令行各有独立的配色库。要在 Codex、Cursor 或 Claude Code 中复用，请用下面的命令导入同一份 JSON。重复导入同一 ID、同一版本的配色会复用已有记录。若 ID 相同但内容不同，新版本会另存，保留原版。

<details>
<summary><strong>导入、同步个人配色并生成 CSS</strong></summary>

把文件路径换成下载的双主题 JSON，再用导入命令返回的 ID 替换 `my-colors`。

```bash
node bin/dig-ui-skill.mjs palette import ./my-colors.json --all
node bin/dig-ui-skill.mjs palette compose dig my-colors
```

`--all` 会把个人配色库同步到已安装 Dig UI 的工具。只想导入到命令行配色库时，去掉这个参数。如果同步失败，仍可使用上次成功同步的副本。

从 `palette compose` 返回的 JSON 中取出 `palette_override.css`，在基础样式之后加载。将目标区域的 `data-dig-palette` 设为返回的 `palette` 值。旧版单主题文件仍可独立导入和同步。

<p align="center">
  <a href="./assets/readme-showcase/frames/readme-brand-lab-colors.svg"><img src="./assets/readme-showcase/frames/readme-brand-lab-colors.svg" alt="原有 Brand Lab 单页试色工具" width="680"></a>
</p>

</details>

[配色组合指南](./USAGE.zh-CN.md#palette-composition) · [Palette Composer](./renders/palettes/compose.html) · [Palette Lab](./USAGE.zh-CN.md#palette)

<a id="shaders-effects" name="shaders-effects"></a>

### 05　Shaders 动效实录

以下动图录自 Effect Lab。为首屏加一层流动的光，调节网点的密度，或让背景跟随指针。

<table>
  <tr>
    <td align="center" valign="top" width="33%"><a href="./assets/readme-showcase/frames/flowing-ribbon.svg"><img src="./assets/readme-showcase/frames/flowing-ribbon.svg" alt="Flowing Ribbon" width="100%"></a><br><strong>Flowing Ribbon</strong></td>
    <td align="center" valign="top" width="33%"><a href="./assets/readme-showcase/frames/dot-field.svg"><img src="./assets/readme-showcase/frames/dot-field.svg" alt="Dot Field" width="100%"></a><br><strong>Dot Field</strong></td>
    <td align="center" valign="top" width="33%"><a href="./assets/readme-showcase/frames/cursor-ripples.svg"><img src="./assets/readme-showcase/frames/cursor-ripples.svg" alt="Cursor Ripples" width="100%"></a><br><strong>Cursor Ripples</strong></td>
  </tr>
</table>

```text
只在首屏背景加入 flowing-ribbon，保留标题和预约按钮。
用户开启减少动态效果时，改用静态背景。
```

另外两套配方是 `soft-grain` 和 `radial-halo`。在 Effect Lab 切换主题、调整参数、导出 ZIP，或接入 JavaScript 和 React。

<details>
<summary><strong>预览和导出特效</strong></summary>

| 特效配方 | Shaders 组件 | 可调参数 |
| --- | --- | --- |
| `flowing-ribbon` | FlowingGradient | 速度、扰动、形态变化 |
| `dot-field` | DotGrid | 密度、网点大小、速度 |
| `cursor-ripples` | FlowingGradient + CursorRipples | 强度、半径、衰减 |
| `soft-grain` | SimplexNoise | 尺度、对比度 |
| `radial-halo` | RadialGradient | 半径 |

<p align="center">
  <a href="./assets/readme-showcase/frames/lab.svg"><img src="./assets/readme-showcase/frames/lab.svg" alt="当前 Effect Lab 页面，含下拉控件、参数和导出" width="840"></a>
</p>

```bash
npx dig-ui-skill effect preview flowing-ribbon --output ./effect-lab.html
npx dig-ui-skill effect export flowing-ribbon --output ./ribbon.zip
```

通过 localhost 或 HTTPS 打开预览。WebGPU 不可用时会显示静态背景。

</details>

<a href="https://shaders.com/"><img src="./assets/shaders-icon.svg" alt="Shaders" width="20"></a> &nbsp; [Shaders GitHub](https://github.com/shader-effects-inc/shaders) [![GitHub stars](https://img.shields.io/github/stars/shader-effects-inc/shaders?style=flat&label=%E2%98%85&color=0071e3)](https://github.com/shader-effects-inc/shaders) · [Effect Lab](./renders/effects/index.html) · [使用说明](./USAGE.zh-CN.md#shaders-effects)

<a id="redesign" name="redesign"></a>

### 06　改进已有界面

同一次发票同步失败，原页面把重试留在右下角。调整后，失败步骤在列表中高亮，重试紧挨运行状态，权限错误仍在对应步骤旁。

<table>
  <tr>
    <td align="center" valign="top" width="50%"><a href="./assets/readme-showcase/frames/before.svg"><img src="./assets/readme-showcase/frames/before.svg" alt="调整前" width="100%"></a><br><strong>调整前</strong></td>
    <td align="center" valign="top" width="50%"><a href="./assets/readme-showcase/frames/run.svg"><img src="./assets/readme-showcase/frames/run.svg" alt="调整后" width="100%"></a><br><strong>调整后</strong></td>
  </tr>
</table>

```text
先只审查运行详情页。指出失败步骤和重试入口是否容易找到，给出验收条件。
```

```text
只调整失败步骤和重试入口。保留数据、操作行为和其他布局，
用相同视口、主题和运行记录给出修改前后截图。
```

[Review](./references/workflows/review.md) · [Redesign](./references/workflows/redesign.md) · [Preflight](./references/preflight.md)

<a id="personal-customization" name="personal-customization"></a>

### 07　100% 个人定制

你可以把常用的设计选择保存为自己的文件，在不同项目中复用，也可以同步到已安装 Dig UI 的 Codex、Cursor 和 Claude Code。

| 个人资产 | 可以保存和复用什么 |
| --- | --- |
| Local Rules | 用自然语言或 Markdown 记录布局、密度和操作偏好，供新项目沿用。 |
| Custom Palette | 保存浅色与深色主题，让不同 Catalog 使用同一套品牌色。 |
| Custom Style | 从 Style Lab 导出材质、控件外观和双主题，跨项目复用整套风格。 |
| Custom Effects | 从 Effect Lab 导出动效组合和参数，安装到项目中并按需更新。 |

<p align="center">
  <a href="./assets/readme-showcase/frames/readme-personalization.svg"><img src="./assets/readme-showcase/frames/readme-personalization.svg" alt="个人规则、配色与风格同步到三个编程工具" width="100%"></a>
</p>

```text
记住我的偏好。后台工具栏保持紧凑，筛选靠左，主操作靠右。
把它存为 Dig UI 的个人规则，同步到已安装的工具。
```

<details>
<summary><strong>已有规则文件？导入 Markdown 并同步</strong></summary>

```bash
npx dig-ui-skill local import --from ./global-rules.local.md
npx dig-ui-skill local sync --all
```

如果已安装工具中的规则有冲突，先核对差异。确定以配置目录中的版本为准后，再使用 `local sync --all --from-config`。

</details>

**你的个人文件**

```text
~/.config/dig-ui-skill/
├── global-rules.local.md
├── palettes/
├── styles/
└── effects/
```

[个人定制指南](./USAGE.zh-CN.md#local-rules)

<a id="gallery" name="gallery"></a>

## 新增 Style

<p align="center">
  <a href="./renders/styles/paper-infographic.html"><img src="./assets/readme-showcase/style-covers/paper-infographic.png" alt="纸面图解（Paper Infographic）" width="248"></a>
  <a href="./assets/demos/liquid-glass/index.html"><img src="./assets/readme-showcase/style-covers/liquid-glass.png" alt="液态玻璃（Liquid Glass）" width="248"></a>
  <a href="./renders/styles/monochrome.html"><img src="./assets/readme-showcase/style-covers/monochrome.png" alt="单色（Monochrome）" width="248"></a>
</p>

<details>
<summary><strong>更多 Style（14 套）</strong></summary>

<p align="center">
  <a href="./renders/styles/cozy-arcade.html"><img src="./assets/readme-showcase/style-covers/cozy-arcade.png" alt="软萌街机（Cozy Arcade）" width="248"></a>
  <a href="./renders/styles/brick-builder.html"><img src="./assets/readme-showcase/style-covers/brick-builder.png" alt="积木搭建（Brick Builder）" width="248"></a>
  <a href="./renders/styles/hologram-moire.html"><img src="./assets/readme-showcase/style-covers/hologram-moire.png" alt="珠光全息（Hologram Moiré）" width="248"></a>
  <a href="./renders/styles/research-lab.html"><img src="./assets/readme-showcase/style-covers/research-lab.png" alt="科研实验室（Research Lab）" width="248"></a>
  <a href="./renders/styles/archive-dotmatrix.html"><img src="./assets/readme-showcase/style-covers/archive-dotmatrix.png" alt="档案点阵（Archive Dotmatrix）" width="248"></a>
  <a href="./renders/styles/quant-signal-console.html"><img src="./assets/readme-showcase/style-covers/quant-signal-console.png" alt="量化信号控制台（Quant Signal Console）" width="248"></a>
  <a href="./renders/styles/business-editorial.html"><img src="./assets/readme-showcase/style-covers/business-editorial.png" alt="商业编辑（Business Editorial）" width="248"></a>
  <a href="./renders/styles/torn-editorial-collage.html"><img src="./assets/readme-showcase/style-covers/torn-editorial-collage.png" alt="手撕编辑拼贴（Torn Editorial Collage）" width="248"></a>
  <a href="./renders/styles/midcentury-noir.html"><img src="./assets/readme-showcase/style-covers/midcentury-noir.png" alt="中世纪黑色现代主义（Midcentury Noir）" width="248"></a>
  <a href="./renders/styles/concept-minimal.html"><img src="./assets/readme-showcase/style-covers/concept-minimal.png" alt="概念极简（Concept Minimal）" width="248"></a>
  <a href="./renders/styles/semantic-translation.html"><img src="./assets/readme-showcase/style-covers/semantic-translation.png" alt="语义转译（Semantic Translation）" width="248"></a>
  <a href="./renders/styles/cyberpunk-neon.html"><img src="./assets/readme-showcase/style-covers/cyberpunk-neon.png" alt="赛博霓虹（Cyberpunk Neon）" width="248"></a>
  <a href="./renders/styles/strategy-report.html"><img src="./assets/readme-showcase/style-covers/strategy-report.png" alt="战略报告（Strategy Report）" width="248"></a>
  <a href="./renders/styles/cel-sci-fi.html"><img src="./assets/readme-showcase/style-covers/cel-sci-fi.png" alt="复古科幻动画（Cel Sci-Fi）" width="248"></a>
</p>

</details>

在 Prompt 中写上风格名，例如「**用纸面图解风格**」或「**用液态玻璃风格**」。[液态玻璃 Style Lab](./renders/styles/liquid-glass.html)

**子风格如何继承？** [纸面图解](./references/catalogs/styles/paper-infographic.md) 沿用[软萌街机](./references/catalogs/styles/cozy-arcade.md)的描边和药丸控件，用方格纸和批注讲解流程。两者可以分别预览、调色和导出。导出的 `customstyle` 独立保存浅色与深色主题。

### 只给浮动工具栏加一点折射

<p align="center">
  <a href="./assets/readme-showcase/frames/earth.svg"><img src="./assets/readme-showcase/frames/earth.svg" alt="地球图志的液态玻璃工具栏，背景为 NASA 蓝色弹珠影像" width="760"></a>
</p>

在 [Earth Atlas](./assets/demos/liquid-glass/index.html) 选择照片背景，切换「工具栏折射」对比边缘效果。默认关闭。地球影像来自 NASA。

缩放或滚动时，Earth Atlas 与 Effect Lab 的下拉菜单会跟随可用空间重新定位。可用方向键选择、回车确认、Esc 关闭。

<a id="use" name="use"></a>

## 在你的工具中使用

在项目里直接描述目标，指定想保留的内容和要改变的部分。

```text
用 Dig UI 重新设计设置页。保留表单字段和保存逻辑，使用 Apple 风格。
```

| 工具 | 单独安装 |
| --- | --- |
| Codex | `npx dig-ui-skill install codex` |
| Cursor | `npx dig-ui-skill install cursor` |
| Claude Code | `npx dig-ui-skill install claude-code` |

<a id="workbuddy" name="workbuddy"></a>

### WorkBuddy 使用

```bash
npx dig-ui-skill export workbuddy
```

导出的 ZIP 包含所选语言的 Skill，以及本机已有的个人规则、配色、风格和特效。上传前请检查包内内容。

在 WorkBuddy 选择「技能 → 添加技能 → 上传技能」，上传 `~/.config/dig-ui-skill/dig-ui-workbuddy.zip`。再次导出会替换该文件。当前源码导出的 ZIP 会保留脚本执行权限。

<details>
<summary><strong>开发与本地校验</strong></summary>

[预览维护](./references/render-ops.md) · [设计反例](./references/anti-tells.md)

```bash
npm ci
npm run validate:catalogs
npm run validate:renders
npm run validate:palettes
npm run validate:effects
npm run test:effects:browser
```

修改特效后运行 `npm run build:effects`，更新预览使用 `node bin/dig-ui-skill.mjs render all`。跨平台 CI 在 GitHub Actions 中手动运行。

</details>

## 参与贡献

欢迎改进案例、翻译和使用说明。修改界面时，请在 PR 中附上复现步骤和自己运行示例得到的截图，使用演示数据。个人偏好和私有资产保留在本地。

## 开源说明

Catalog 文件记录的是从公开产品界面抽象出的设计语言观察和规则。产品名、Logo 与商标均归各自权利人所有；本项目与这些公司不存在隶属、背书或赞助关系。

贡献 Catalog 时，请描述设计规则和实现方法。不要提交机密设计 token、私有品牌文件或未经授权的第三方产品截图、字体及其他品牌资产。

## 许可证

本项目采用 [Apache License 2.0](./LICENSE)。

打包的 Shaders 软件采用 MIT 许可，导出包保留其许可证与第三方声明。五个 recipe 为 Dig 原创组合；外部 presets 和用户资源需另行记录来源与授权。
