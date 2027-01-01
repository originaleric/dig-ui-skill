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
  <a href="#visual-prompt"><b>Prompt</b></a> &nbsp;·&nbsp;
  <a href="#inside"><b>Design System</b></a> &nbsp;·&nbsp;
  <a href="#use"><b>工具使用</b></a> &nbsp;·&nbsp;
  <a href="#showcase"><b>Showcase</b></a><br>
  <a href="#gallery"><b>风格画廊</b></a> &nbsp;·&nbsp;
  <a href="#palette-gallery"><b>配色画廊</b></a> &nbsp;·&nbsp;
  <a href="./USAGE.zh-CN.md#preview"><b>本地预览</b></a> &nbsp;·&nbsp;
  <a href="./USAGE.zh-CN.md"><b>使用指南</b></a> &nbsp;·&nbsp;
  <a href="./README.md"><b>English</b></a>
</p>

<p align="center">
  <a href="./LICENSE"><img alt="License: Apache-2.0" src="https://img.shields.io/badge/License-Apache--2.0-blue.svg"></a>
  <a href="https://www.npmjs.com/package/dig-ui-skill"><img alt="npm package" src="https://img.shields.io/badge/npm-dig--ui--skill-red.svg"></a>
  <a href="#inside"><img alt="98 catalogs" src="https://img.shields.io/badge/catalogs-98-0071e3"></a>
  <a href="#visual-prompt"><img alt="196 prompts" src="https://img.shields.io/badge/prompts-196-5746B1"></a>
  <a href="#palette-gallery"><img alt="8 palettes" src="https://img.shields.io/badge/palettes-8-B9471C"></a>
  <img alt="Layout recipes" src="https://img.shields.io/badge/layouts-20-111111">
  <img alt="Styles" src="https://img.shields.io/badge/styles-17-6553ba">
</p>

<p align="center">
  <a href="./assets/readme-showcase/frames/hero.svg"><img src="./assets/readme-showcase/frames/hero.svg" alt="Orbit 的产品首页、运行概览和移动界面" width="100%"></a>
</p>

**Dig UI 是为 AI 编程助手设计的可定制 UI 系统。** 选好风格、配色和操作习惯，下一页就能沿用。

<a id="install-once" name="install-once"></a>

## <img src="./assets/readme/section-bar.svg" width="13" height="20" alt="">快速安装

```bash
npx dig-ui-skill install --all
```

安装后，打开 Codex、Cursor 或 Claude Code，在项目对话中输入这条提示词。

```text
用 Dig UI 设计一个支持浅色和深色的控制台，把需要处理的失败任务放在最前面。
```

[单独安装](#install-one-tool) · [WorkBuddy](#workbuddy) · [安装与更新](./INSTALL.zh-CN.md#installation) · [在本机打开预览](./USAGE.zh-CN.md#preview)

<a id="visual-prompt" name="visual-prompt"></a>

## <img src="./assets/readme/section-bar.svg" width="13" height="20" alt="">Prompt <img src="./assets/readme/prompt-new.svg" alt="NEW" width="46" height="20">

### 看中设计，一键复制，开始创作

Brand、Style、Palette 均提供两种 Prompt。

**保留布局换风格或配色** · **参考样张做新页面**

<p align="center">
  <a href="./USAGE.zh-CN.md#preview"><img src="./assets/readme/prompt-preview.zh-CN.svg" alt="98 个预览页 · 复制 Prompt 按钮示意" width="560"></a><br>
  <a href="./USAGE.zh-CN.md#preview"><b>如何打开预览 →</b></a>
</p>

<a id="inside" name="inside"></a>

## <img src="./assets/readme/section-bar.svg" width="13" height="20" alt="">Design System

**品牌、风格、配色，怎么选？**

| 入口 | 我想做什么 | 数量 |
| :--- | :--- | ---: |
| [**Brand**](#catalog) | 借鉴成熟产品的设计语言 | 73 套 |
| [**Style**](#style) | 为页面赋予独特的视觉风格 | 17 套 |
| [**Palette**](#palette) | 保留现有布局，只换颜色 | 8 套 |

**Brand** 和 **Style** 都可以搭配 **Palette**。

<a id="catalog" name="catalog"></a>

<a id="brand" name="brand"></a>

### Brand　品牌设计语言

喜欢 Apple 的排版或 Stripe 的按钮？选一个品牌作为参考，保留自己的标识、文案和业务流程。下图展示了 [Dig](./references/catalogs/other/dig.md) 的字体和配色。

<p align="center">
  <a href="./assets/readme-showcase/frames/readme-catalog-detail.svg"><img src="./assets/readme-showcase/frames/readme-catalog-detail.svg" alt="Dig 的字体、背景和按钮配色" width="100%"></a>
</p>

**如何定制**　在 Brand Lab 试用自己的品牌色，满意后导出配色。[打开本地预览指南](./USAGE.zh-CN.md#preview)

<details>
<summary><strong>自定义品牌配色</strong></summary>

<p align="center">
  <a href="./assets/readme/rounded/brand-lab.zh-CN.svg"><img src="./assets/readme/rounded/brand-lab.zh-CN.svg" alt="Airbnb 的 Brand Lab，含可调颜色角色、复制 Token 和导出 ZIP 控件" width="100%"></a>
</p>

在预览首页搜索 **Airbnb**，打开品牌页，在 Brand Lab 点选色块并导出 ZIP。展开「使用此品牌风格」，把复制的 Prompt 和 ZIP 一起交给 AI。

</details>

<a id="style" name="style"></a>

### Style　视觉风格

想让工具栏呈现半透明的玻璃质感，可以选「液态玻璃」。要在一屏里看清实时数据，可以试试下图「量化信号控制台」的紧凑网格和等宽数字。

<p align="center">
  <a href="./assets/readme-showcase/frames/readme-style-detail.svg"><img src="./assets/readme-showcase/frames/readme-style-detail.svg" alt="量化信号控制台的界面与组件示例" width="100%"></a>
</p>

**如何定制**　在 Style Lab 分别调整浅色和深色主题，导出整套风格。[打开本地预览指南](./USAGE.zh-CN.md#preview)

<details>
<summary><strong>自定义风格</strong></summary>

在预览首页搜索「纸面图解」，打开风格页。在 Style Lab 切换主题，调整六种颜色，导出包含两套主题和风格规则的 ZIP。[风格使用指南](./USAGE.zh-CN.md#style)

</details>

<a id="gallery" name="gallery"></a>

#### 风格画廊

点封面看大图，点名称查看使用说明。

<table>
  <tr>
    <td width="33%" align="center" valign="top">
      <a href="./assets/readme-showcase/style-covers/paper-infographic.png"><img src="./assets/readme-showcase/style-covers/paper-infographic.png" alt="纸面图解（Paper Infographic）" width="248"></a><br>
      <a href="./USAGE.zh-CN.md#try-paper-infographic"><strong>纸面图解</strong></a>
    </td>
    <td width="33%" align="center" valign="top">
      <a href="./assets/readme-showcase/style-covers/liquid-glass.png"><img src="./assets/readme-showcase/style-covers/liquid-glass.png" alt="液态玻璃（Liquid Glass）" width="248"></a><br>
      <a href="./USAGE.zh-CN.md#try-liquid-glass"><strong>液态玻璃</strong></a>
    </td>
    <td width="33%" align="center" valign="top">
      <a href="./assets/readme-showcase/style-covers/monochrome.png"><img src="./assets/readme-showcase/style-covers/monochrome.png" alt="单色（Monochrome）" width="248"></a><br>
      <a href="./USAGE.zh-CN.md#try-monochrome"><strong>单色</strong></a>
    </td>
  </tr>
</table>

<details>
<summary><strong>展开其余 14 套风格</strong></summary>

<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./assets/readme-showcase/style-covers/cozy-arcade.png"><img src="./assets/readme-showcase/style-covers/cozy-arcade.png" alt="软萌街机（Cozy Arcade）" width="248"></a><br>
      <a href="./USAGE.zh-CN.md#try-cozy-arcade"><strong>软萌街机</strong></a>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="./assets/readme-showcase/style-covers/brick-builder.png"><img src="./assets/readme-showcase/style-covers/brick-builder.png" alt="积木搭建（Brick Builder）" width="248"></a><br>
      <a href="./USAGE.zh-CN.md#try-brick-builder"><strong>积木搭建</strong></a>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./assets/readme-showcase/style-covers/hologram-moire.png"><img src="./assets/readme-showcase/style-covers/hologram-moire.png" alt="珠光全息（Hologram Moiré）" width="248"></a><br>
      <a href="./USAGE.zh-CN.md#try-hologram-moire"><strong>珠光全息</strong></a>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="./assets/readme-showcase/style-covers/research-lab.png"><img src="./assets/readme-showcase/style-covers/research-lab.png" alt="科研实验室（Research Lab）" width="248"></a><br>
      <a href="./USAGE.zh-CN.md#try-research-lab"><strong>科研实验室</strong></a>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./assets/readme-showcase/style-covers/archive-dotmatrix.png"><img src="./assets/readme-showcase/style-covers/archive-dotmatrix.png" alt="档案点阵（Archive Dotmatrix）" width="248"></a><br>
      <a href="./USAGE.zh-CN.md#try-archive-dotmatrix"><strong>档案点阵</strong></a>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="./assets/readme-showcase/style-covers/quant-signal-console.png"><img src="./assets/readme-showcase/style-covers/quant-signal-console.png" alt="量化信号控制台（Quant Signal Console）" width="248"></a><br>
      <a href="./USAGE.zh-CN.md#try-quant-signal-console"><strong>量化信号控制台</strong></a>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./assets/readme-showcase/style-covers/business-editorial.png"><img src="./assets/readme-showcase/style-covers/business-editorial.png" alt="商业编辑（Business Editorial）" width="248"></a><br>
      <a href="./USAGE.zh-CN.md#try-business-editorial"><strong>商业编辑</strong></a>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="./assets/readme-showcase/style-covers/torn-editorial-collage.png"><img src="./assets/readme-showcase/style-covers/torn-editorial-collage.png" alt="手撕编辑拼贴（Torn Editorial Collage）" width="248"></a><br>
      <a href="./USAGE.zh-CN.md#try-torn-editorial-collage"><strong>手撕编辑拼贴</strong></a>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./assets/readme-showcase/style-covers/midcentury-noir.png"><img src="./assets/readme-showcase/style-covers/midcentury-noir.png" alt="中世纪黑色现代主义（Midcentury Noir）" width="248"></a><br>
      <a href="./USAGE.zh-CN.md#try-midcentury-noir"><strong>中世纪黑色现代主义</strong></a>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="./assets/readme-showcase/style-covers/concept-minimal.png"><img src="./assets/readme-showcase/style-covers/concept-minimal.png" alt="概念极简（Concept Minimal）" width="248"></a><br>
      <a href="./USAGE.zh-CN.md#try-concept-minimal"><strong>概念极简</strong></a>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./assets/readme-showcase/style-covers/semantic-translation.png"><img src="./assets/readme-showcase/style-covers/semantic-translation.png" alt="语义转译（Semantic Translation）" width="248"></a><br>
      <a href="./USAGE.zh-CN.md#try-semantic-translation"><strong>语义转译</strong></a>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="./assets/readme-showcase/style-covers/cyberpunk-neon.png"><img src="./assets/readme-showcase/style-covers/cyberpunk-neon.png" alt="赛博霓虹（Cyberpunk Neon）" width="248"></a><br>
      <a href="./USAGE.zh-CN.md#try-cyberpunk-neon"><strong>赛博霓虹</strong></a>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./assets/readme-showcase/style-covers/strategy-report.png"><img src="./assets/readme-showcase/style-covers/strategy-report.png" alt="战略报告（Strategy Report）" width="248"></a><br>
      <a href="./USAGE.zh-CN.md#try-strategy-report"><strong>战略报告</strong></a>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="./assets/readme-showcase/style-covers/cel-sci-fi.png"><img src="./assets/readme-showcase/style-covers/cel-sci-fi.png" alt="复古科幻动画（Cel Sci-Fi）" width="248"></a><br>
      <a href="./USAGE.zh-CN.md#try-cel-sci-fi"><strong>复古科幻动画</strong></a>
    </td>
  </tr>
</table>

</details>

<details>
<summary><strong>纸面图解与软萌街机有什么区别？</strong></summary>

<p align="center">
  <a href="./assets/readme/rounded/style-comparison.zh-CN.svg"><img src="./assets/readme/rounded/style-comparison.zh-CN.svg" alt="纸面图解和软萌街机分别呈现同一组步骤、数字和操作" width="100%"></a>
</p>

[纸面图解](./USAGE.zh-CN.md#try-paper-infographic)沿用了[软萌街机](./USAGE.zh-CN.md#try-cozy-arcade)的描边和药丸按钮，用批注讲解步骤。需要角色和任务奖励时，选软萌街机。两套风格都可以独立试色和导出。[查看继承规则](./references/catalogs/styles/paper-infographic.md)

</details>

<details>
<summary><strong>液态玻璃示例 · 只给工具栏加折射</strong></summary>

<p align="center">
  <a href="./assets/readme-showcase/frames/earth.svg"><img src="./assets/readme-showcase/frames/earth.svg" alt="地球图志的液态玻璃工具栏，背景为 NASA 蓝色弹珠影像" width="760"></a>
</p>

按 [Earth Atlas 演示指南](./USAGE.zh-CN.md#preview-extras)打开本地示例，选择照片背景，切换「工具栏折射」对比边缘效果。地球影像来自 NASA。

要复制 Prompt，请回到预览首页搜索「液态玻璃」，打开风格页。

</details>

<a id="palette" name="palette"></a>

### Palette　色彩搭配

只想换色时，选一套配色就能预览背景、文字和按钮的变化。布局、字体和控件形状保持原样。

<p align="center">
  <a href="./assets/readme-showcase/frames/readme-palette-detail.svg"><img src="./assets/readme-showcase/frames/readme-palette-detail.svg" alt="Palette Lab 的颜色锚点与角色映射" width="100%"></a>
</p>

**如何定制**　在 Palette Composer 试色、检查对比度并导出配色。[打开本地预览指南](./USAGE.zh-CN.md#preview)

<details>
<summary><strong>自定义配色</strong></summary>

在预览首页选择「Catalog ＋ Palette」，选好基础设计和双主题配色。点击「编辑配色」，分别调整浅色和深色，再点「应用到预览」。下载 CSS 用于页面，下载 JSON 保存配色。[配色组合指南](./USAGE.zh-CN.md#palette-composition)

</details>

<a id="palette-gallery" name="palette-gallery"></a>

#### 配色画廊

[默认系统蓝](./USAGE.zh-CN.md#try-palette01)有独立的浅色试色页。下方 7 套配色均支持浅色和深色主题，最后一格是自定义示例。点封面看大图，点名称查看使用说明。

<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./assets/readme/rounded/palette02.zh-CN.svg"><img src="./assets/readme/rounded/palette02.zh-CN.svg" width="100%" alt="蓝橙色玻璃光环映亮人物侧脸"></a><br>
      <a href="./USAGE.zh-CN.md#try-palette02"><strong>电光冰川</strong></a>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="./assets/readme/rounded/palette04.zh-CN.svg"><img src="./assets/readme/rounded/palette04.zh-CN.svg" width="100%" alt="深色球场上，网球运动员身后掠过橙色拖影"></a><br>
      <a href="./USAGE.zh-CN.md#try-palette04"><strong>炭墨焰火</strong></a>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./assets/readme/rounded/palette03.zh-CN.svg"><img src="./assets/readme/rounded/palette03.zh-CN.svg" width="100%" alt="钴蓝光束从居中的手机和悬浮健康卡片后方散开"></a><br>
      <a href="./USAGE.zh-CN.md#try-palette03"><strong>午夜霓虹</strong></a>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="./assets/readme/rounded/palette05.zh-CN.svg"><img src="./assets/readme/rounded/palette05.zh-CN.svg" width="100%" alt="柠檬黄光晕照亮陶瓷与鼠尾草色亚麻"></a><br>
      <a href="./USAGE.zh-CN.md#try-palette05"><strong>鼠尾草与柠檬</strong></a>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./assets/readme/rounded/palette06.zh-CN.svg"><img src="./assets/readme/rounded/palette06.zh-CN.svg" width="100%" alt="运动员与 MOTION 大字交叠，彩色残影向右延展"></a><br>
      <a href="./USAGE.zh-CN.md#try-palette06"><strong>蓝调疾影</strong></a>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="./assets/readme/rounded/palette07.zh-CN.svg"><img src="./assets/readme/rounded/palette07.zh-CN.svg" width="100%" alt="天青色背景上，珊瑚色花瓣边缘消散为粒子"></a><br>
      <a href="./USAGE.zh-CN.md#try-palette07"><strong>天青落日</strong></a>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./assets/readme/rounded/palette08.zh-CN.svg"><img src="./assets/readme/rounded/palette08.zh-CN.svg" width="100%" alt="暖色轮廓光勾勒出方形取景框中的充电盒"></a><br>
      <a href="./USAGE.zh-CN.md#try-palette08"><strong>炭墨余焰</strong></a>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="./assets/readme/rounded/palette-editor.zh-CN.svg"><img src="./assets/readme/rounded/palette-editor.zh-CN.svg" width="100%" alt="深色主题编辑器，视觉点色已改为琥珀色"></a><br>
      <a href="./USAGE.zh-CN.md#preview-composer"><strong>自定义配色</strong></a>
    </td>
  </tr>
</table>

<details>
<summary><strong>试试这套配色组合</strong></summary>

在 [Palette Composer](./USAGE.zh-CN.md#preview-composer) 中选择 `dig`、「天青落日」和「深色」。点击「编辑配色」，把「视觉点色」改为 `#FFB362`，再点「应用到预览」即可重现画廊最后一格。[查看导出方式](#lab-exports)。

<p align="center">
  <a href="./assets/readme/rounded/color-roles.zh-CN.svg"><img src="./assets/readme/rounded/color-roles.zh-CN.svg" alt="深色主题下的颜色角色与输入、按钮和状态示例，视觉点色为 #FFB362" width="100%"></a>
</p>

</details>

### 自由组合你的设计

把喜欢的排版、配色和操作习惯写进同一条提示词。

```text
用 Dig UI 设计运行概览页，沿用 Apple 的排版和按钮，搭配「蓝调疾影」配色。
把筛选放在左边，主要操作放在右边，以后的控制台也沿用这个习惯。
```

把颜色保存为[个人配色](#palette-composer)，把工具栏的排列方式保存为[个人规则](#personal-customization)，换项目时也能沿用。

<details>
<summary><strong>布局、组件和动效如何配合？</strong></summary>

**Layout** 安排内容顺序，**Blocks** 定义组件行为，**Effects** 可以为首屏或单个区域添加动效。

| 你想决定什么 | 从这里开始 |
| --- | --- |
| 页面要完成什么任务 | [Dig Read](./references/dig-read.md) |
| 信息顺序与组件行为 | [20 套布局](./references/layouts/README.md) · [Blocks](./references/blocks/README.md) |
| 视觉语言与主题 | [73 套品牌目录、17 套风格、8 套配色](./USAGE.zh-CN.md#preview) |
| 营销、执行界面、参考图和改造流程 | [Workflows](./references/workflows/README.md) |
| 交付前的状态与交互检查 | [Preflight](./references/preflight.md) |

</details>

<a id="use" name="use"></a>

## <img src="./assets/readme/section-bar.svg" width="13" height="20" alt="">在你的工具中使用

### Codex · Cursor · Claude Code

在项目对话中说清楚要改什么、保留什么。也可以从[本地预览](./USAGE.zh-CN.md#preview)复制 Prompt，再补充需求。

```text
用 Dig UI 重新设计设置页。保留表单字段和保存逻辑，沿用 Apple 的设计语言。
```

<a id="install-one-tool" name="install-one-tool"></a>

<details>
<summary><strong>只安装到一个工具</strong></summary>

| 工具 | 单独安装 |
| --- | --- |
| Codex | `npx dig-ui-skill install codex` |
| Cursor | `npx dig-ui-skill install cursor` |
| Claude Code | `npx dig-ui-skill install claude-code` |

</details>

<details>
<summary><strong>从当前仓库安装</strong></summary>

在仓库根目录执行以下命令，即可在 Codex 中使用当前源码里的功能。

```bash
node bin/dig-ui-skill.mjs install codex --source .
```

</details>

### WorkBuddy

导出 ZIP，在 WorkBuddy 中选择「技能 → 添加技能 → 上传技能」。

```bash
npx dig-ui-skill export workbuddy
```

默认文件是 `~/.config/dig-ui-skill/dig-ui-workbuddy.zip`。再次导出会替换它。**上传前请检查 ZIP 内容**，其中包含所选语言的 Skill 和本机保存的个人规则、配色、风格及特效。

## <img src="./assets/readme/section-bar.svg" width="13" height="20" alt="">Showcase

[对比风格](#directions) · [落地页](#landing-pages) · [控制台](#interfaces) · [换配色](#palette-composer) · [加动效](#shaders-effects) · [改进界面](#redesign) · [保存偏好](#personal-customization)

以下案例使用虚构产品和演示数据。点击图片看大图，复制图下的提示词，换成自己的项目试试。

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

<a id="landing-pages" name="landing-pages"></a>

### 02　设计产品落地页

同样是落地页，软件首页引导预约演示，音箱新品页展示产品，工作室主页让访客先看作品、再联系团队。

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

<details>
<summary><strong>落地页该写多长？</strong></summary>

老用户从新品邮件点进来，可能只想看音箱和购买入口。第一次接触产品的访客还想知道它适合多大的房间、怎么连接设备。告诉 Dig UI 访客是谁、从哪里来，它会据此安排内容和主要操作。

这套营销工作流也适用于官网、功能介绍、产品发布和公开定价页。官网可以保留文档、登录等多个入口。只改首屏时，调整就限于首屏。

[营销通则](./references/workflows/marketing.md) · [落地页专项](./references/workflows/marketing/landing-page.md) · [更多示例](./USAGE.zh-CN.md#marketing-landing-page)

</details>

<a id="interfaces" name="interfaces"></a>

### 03　设计控制台与详情页

在 Orbit 的概览页找到失败的任务，进入详情页查看原因并重试。下方还展示了同一产品的通知设置和快速上手文档。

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

[运行概览](./references/layouts/dashboard-overview.md) · [运行详情](./references/layouts/agent-run-detail.md) · [设置表单](./references/layouts/settings-form.md) · [文档](./references/layouts/docs-article.md)

<a id="palette-composer" name="palette-composer"></a>

### 04　保留布局，更换配色

左图是原版控制台。中图和右图用同一套个人配色展示浅色和深色主题，数据、字号和组件都保持不变。

<table>
  <tr>
    <td align="center" valign="top" width="33%"><a href="./assets/readme-showcase/frames/overview-compact.svg"><img src="./assets/readme-showcase/frames/overview-compact.svg" alt="Dig 原色" width="100%"></a><br><strong>Dig 原色</strong></td>
    <td align="center" valign="top" width="33%"><a href="./assets/readme-showcase/frames/rose.svg"><img src="./assets/readme-showcase/frames/rose.svg" alt="自定义 · 浅色" width="100%"></a><br><strong>自定义 · 浅色</strong></td>
    <td align="center" valign="top" width="33%"><a href="./assets/readme-showcase/frames/night.svg"><img src="./assets/readme-showcase/frames/night.svg" alt="自定义 · 深色" width="100%"></a><br><strong>自定义 · 深色</strong></td>
  </tr>
</table>

```text
用 Dig UI 把我导入的个人配色应用到控制台，保留字体、间距和组件形状。
```

<details>
<summary><strong>在 Palette Composer 中编辑配色</strong></summary>

打开 **Palette Composer**，可沿用「自定义配色」草稿，也可以从七套双主题配色中选一套。分别编辑浅色和深色，点击「应用到预览」检查文字、按钮、边框和键盘焦点的对比度。下载的 CSS 与 JSON 使用同一个配色 ID。

<p align="center">
  <a href="./assets/readme-showcase/frames/composer.svg"><img src="./assets/readme-showcase/frames/composer.svg" alt="编辑主色、应用修改、切换主题和导出" width="700"></a>
</p>

</details>

<a id="lab-exports" name="lab-exports"></a>

<details>
<summary><strong>调色后，复制 Prompt 还要附上什么？</strong></summary>

**复制 Prompt 只会复制文字。** 要让 AI 用上你修改的颜色，请同时附上对应的导出文件。

- **Brand Lab 或默认系统蓝**　附上配色 ZIP（`custompalette`），沿用原有排版和组件样式。
- **Palette02–08 或配色组合页**　应用修改后下载双主题 Palette JSON。项目需要样式表时可另存 CSS。
- **Style Lab**　附上风格 ZIP（`customstyle`），其中包含两套主题和完整风格规则。

想把这些设置长期用于多个项目，可以将导出文件导入[个人资产](#personal-customization)。

</details>

<details>
<summary><strong>导入、同步个人配色并生成 CSS</strong></summary>

在 Palette Composer 中选择「导入 Palette JSON」。浏览器保存成功后，下次可以从「个人配色」继续编辑。若浏览器无法保存，配色只在当前页面生效，请保留 JSON 文件。

浏览器和命令行各有独立的配色库。要在 Codex、Cursor 或 Claude Code 中复用，请用下面的命令导入同一份 JSON。重复导入同一 ID、同一版本的配色会复用已有记录。若 ID 相同但内容不同，新版本会另存，保留原版。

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

[配色组合指南](./USAGE.zh-CN.md#palette-composition) · [Palette Composer](./USAGE.zh-CN.md#preview-composer) · [Palette Lab](./USAGE.zh-CN.md#palette)

<a id="shaders-effects" name="shaders-effects"></a>

### 05　为页面添加动效

以下动图录自 Effect Lab。为首屏加一层流动的光，调节网点的密度，或让背景跟随指针。

<table>
  <tr>
    <td align="center" valign="top" width="33%"><a href="./assets/readme-showcase/frames/flowing-ribbon.svg"><img src="./assets/readme-showcase/frames/flowing-ribbon.svg" alt="Flowing Ribbon" width="100%"></a><br><strong>Flowing Ribbon</strong></td>
    <td align="center" valign="top" width="33%"><a href="./assets/readme-showcase/frames/dot-field.svg"><img src="./assets/readme-showcase/frames/dot-field.svg" alt="Dot Field" width="100%"></a><br><strong>Dot Field</strong></td>
    <td align="center" valign="top" width="33%"><a href="./assets/readme-showcase/frames/cursor-ripples.svg"><img src="./assets/readme-showcase/frames/cursor-ripples.svg" alt="Cursor Ripples" width="100%"></a><br><strong>Cursor Ripples</strong></td>
  </tr>
</table>

```text
用 Dig UI 在首屏背景加入 flowing-ribbon 动效，保留标题和预约按钮。
用户开启减少动态效果时，改用静态背景。
```

在 [Effect Lab](./USAGE.zh-CN.md#preview-extras) 还可以试用颗粒质感和径向光晕，调整参数后导出 ZIP。

<details>
<summary><strong>预览和导出特效</strong></summary>

- `flowing-ribbon`（FlowingGradient）可调速度、扰动、形态变化。
- `dot-field`（DotGrid）可调密度、网点大小、速度。
- `cursor-ripples`（FlowingGradient + CursorRipples）可调强度、半径、衰减。
- `soft-grain`（SimplexNoise）可调尺度、对比度。
- `radial-halo`（RadialGradient）可调半径。

<p align="center">
  <a href="./assets/readme-showcase/frames/lab.svg"><img src="./assets/readme-showcase/frames/lab.svg" alt="当前 Effect Lab 页面，含下拉控件、参数和导出" width="840"></a>
</p>

```bash
npx dig-ui-skill effect preview flowing-ribbon --output ./effect-lab.html
npx dig-ui-skill effect export flowing-ribbon --output ./ribbon.zip
```

通过 localhost 或 HTTPS 打开预览。WebGPU 不可用时会显示静态背景。

</details>

<a href="https://shaders.com/"><img src="./assets/shaders-icon.svg" alt="Shaders" width="20"></a> &nbsp; [Shaders GitHub](https://github.com/shader-effects-inc/shaders) [![GitHub stars](https://img.shields.io/github/stars/shader-effects-inc/shaders?style=flat&label=%E2%98%85&color=0071e3)](https://github.com/shader-effects-inc/shaders) · [使用说明](./USAGE.zh-CN.md#shaders-effects)

<a id="redesign" name="redesign"></a>

### 06　改进已有界面

发票同步失败后，用户要先找到出错的步骤，再决定是否重试。改版后，失败步骤在列表中高亮，重试按钮移到运行状态旁。

<table>
  <tr>
    <td align="center" valign="top" width="50%"><a href="./assets/readme-showcase/frames/before.svg"><img src="./assets/readme-showcase/frames/before.svg" alt="调整前" width="100%"></a><br><strong>调整前</strong></td>
    <td align="center" valign="top" width="50%"><a href="./assets/readme-showcase/frames/run.svg"><img src="./assets/readme-showcase/frames/run.svg" alt="调整后" width="100%"></a><br><strong>调整后</strong></td>
  </tr>
</table>

**先检查**

```text
用 Dig UI 审查运行详情页，先不要修改。检查失败步骤和重试入口是否容易找到，给出验收条件。
```

**再修改**

```text
用 Dig UI 改进运行详情页，只调整失败步骤和重试入口。
保留数据、操作行为和其他布局。用相同视口、主题和运行记录提供修改前后的截图。
```

[Review](./references/workflows/review.md) · [Redesign](./references/workflows/redesign.md) · [Preflight](./references/preflight.md)

<a id="personal-customization" name="personal-customization"></a>

### 07　让 AI 记住你的设计偏好

如果每次做控制台都要强调「筛选靠左，主操作靠右」，可以把这条偏好保存为个人规则，在不同项目里复用。

<p align="center">
  <a href="./assets/readme-showcase/frames/readme-personalization.svg"><img src="./assets/readme-showcase/frames/readme-personalization.svg" alt="个人规则、配色与风格同步到三个编程工具" width="100%"></a>
</p>

```text
记住我的偏好。后台工具栏保持紧凑，筛选靠左，主操作靠右。
把它存为 Dig UI 的个人规则，同步到已安装的工具。
```

<details>
<summary><strong>哪些设计设置可以带到下一个项目？</strong></summary>

| 个人资产 | 可以保存和复用什么 |
| --- | --- |
| Local Rules | 用自然语言或 Markdown 记录布局、密度和操作偏好，供新项目沿用。 |
| Custom Palette | 保存浅色与深色主题，让不同页面使用同一套品牌色。 |
| Custom Style | 从 Style Lab 导出材质、控件外观和双主题，跨项目复用整套风格。 |
| Custom Effects | 从 Effect Lab 导出动效组合和参数，安装到项目中并按需更新。 |

**你的个人文件**

```text
~/.config/dig-ui-skill/
├── global-rules.local.md
├── palettes/
├── styles/
└── effects/
```

</details>

<details>
<summary><strong>已有规则文件？导入 Markdown 并同步</strong></summary>

```bash
npx dig-ui-skill local import --from ./global-rules.local.md
npx dig-ui-skill local sync --all
```

如果已安装工具中的规则有冲突，先核对差异。确定以配置目录中的版本为准后，再使用 `local sync --all --from-config`。

</details>

[个人定制指南](./USAGE.zh-CN.md#local-rules)

## <img src="./assets/readme/section-bar.svg" width="13" height="20" alt="">参与贡献

欢迎改进案例、翻译和使用说明。修改界面时，请在 PR 中附上复现步骤和自己运行示例得到的截图，使用演示数据。个人偏好和私有资产保留在本地。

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

## <img src="./assets/readme/section-bar.svg" width="13" height="20" alt="">开源说明

Catalog 文件记录的是从公开产品界面抽象出的设计语言观察和规则。产品名、Logo 与商标均归各自权利人所有；本项目与这些公司不存在隶属、背书或赞助关系。

贡献 Catalog 时，请描述设计规则和实现方法。不要提交机密设计 token、私有品牌文件或未经授权的第三方产品截图、字体及其他品牌资产。

## <img src="./assets/readme/section-bar.svg" width="13" height="20" alt="">许可证

本项目采用 [Apache License 2.0](./LICENSE)。

打包的 Shaders 软件采用 MIT 许可，导出包保留其许可证与第三方声明。五个 recipe 为 Dig 原创组合；外部 presets 和用户资源需另行记录来源与授权。
