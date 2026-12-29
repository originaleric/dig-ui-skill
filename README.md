<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/dig-mark.png">
    <img src="./assets/dig-logo.png" width="76" alt="Dig UI logo">
  </picture>
</p>

<h1 align="center">Dig UI Skill</h1>

<h3 align="center">Give your AI agent better taste.</h3>
<p align="center">Explore styles, customize colors, and build consistent interfaces with Codex, Cursor, and Claude Code.</p>

<p align="center">
  <a href="#install-once"><b>Quick start</b></a> &nbsp;·&nbsp;
  <a href="#showcase"><b>Showcase</b></a> &nbsp;·&nbsp;
  <a href="#inside"><b>Design system</b></a> &nbsp;·&nbsp;
  <a href="./USAGE.md#preview"><b>All previews</b></a> &nbsp;·&nbsp;
  <a href="#gallery"><b>New Styles</b></a> &nbsp;·&nbsp;
  <a href="./USAGE.md"><b>Guide</b></a> &nbsp;·&nbsp;
  <a href="./README.zh-CN.md"><b>简体中文</b></a>
</p>

<p align="center">
  <a href="./LICENSE"><img alt="License: Apache-2.0" src="https://img.shields.io/badge/License-Apache--2.0-blue.svg"></a>
  <a href="https://www.npmjs.com/package/dig-ui-skill"><img alt="npm package" src="https://img.shields.io/badge/npm-dig--ui--skill-red.svg"></a>
  <img alt="Catalog previews" src="https://img.shields.io/badge/catalogs-91-0071e3">
  <img alt="Layout recipes" src="https://img.shields.io/badge/layouts-20-111111">
  <img alt="Styles" src="https://img.shields.io/badge/styles-17-6553ba">
</p>

<p align="center">
  <a href="./assets/readme-showcase/frames/hero.svg"><img src="./assets/readme-showcase/frames/hero.svg" alt="Orbit landing page, workflow dashboard and mobile view" width="100%"></a>
</p>

**Dig UI is a design system for AI coding agents.** Pick a visual direction, save the decisions you care about, and reuse them on the next screen.

## Install once

```bash
npx dig-ui-skill install --all --lang en
```

Try this in your project after installation.

```text
Use Dig UI to build a dashboard with light and dark themes. Put failed tasks that need attention first.
```

For one tool, replace `--all` with `codex`, `cursor`, or `claude-code`.

To try the Palette Composer, marketing and redesign workflows from this checkout, run `node bin/dig-ui-skill.mjs install codex --source . --lang en` in the repository root.

[Installation and updates](./INSTALL.md#installation) · [WorkBuddy](#workbuddy) · [Local previews](./USAGE.md#preview)

## Showcase

[Compare styles](#directions) · [Landing pages](#landing-pages) · [Dashboards](#interfaces) · [Colors](#palette-composer) · [Effects](#shaders-effects) · [Redesign](#redesign) · [Personal rules](#personal-customization)

These examples use fictional products and demo data. Open a screenshot for a closer look, then adapt the prompt to your project.

<a id="directions" name="directions"></a>

### 01　One brief. Four design directions.

Orbit helps teams trace AI workflows. Compare four treatments of the same headline, navigation, and demo request.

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
Design a page for Orbit, an AI workflow monitor. Use “Book a demo” as the main action.
Keep the copy and layout fixed. Show Dig, Monochrome, Hologram Moiré and Cyberpunk Neon.
```

[Dig](./references/catalogs/other/dig.md) · [Monochrome](./references/catalogs/styles/monochrome.md) · [Hologram Moiré](./references/catalogs/styles/hologram-moire.md) · [Cyberpunk Neon](./references/catalogs/styles/cyberpunk-neon.md)

<a id="inside" name="inside"></a>

## Three ways to start

### Catalog

<p align="center">
  <a href="./assets/readme-showcase/frames/readme-catalog-detail.svg"><img src="./assets/readme-showcase/frames/readme-catalog-detail.svg" alt="Catalog tokens, typography, surfaces, and color roles" width="100%"></a>
</p>

Choose from [73 product catalogs](./references/catalogs/README.md) to keep type, spacing, colors and controls consistent across pages. For example, use [Dig](./references/catalogs/other/dig.md) for both a dashboard and its detail views so headings and buttons follow the same rules.

**Customize it**　Select a color swatch in Brand Lab to preview a change. Export the result as a personal palette to reuse on other screens.

### Palette

<p align="center">
  <a href="./assets/readme-showcase/frames/readme-palette-detail.svg"><img src="./assets/readme-showcase/frames/readme-palette-detail.svg" alt="Palette Lab color anchors and role mapping" width="100%"></a>
</p>

Start in Palette Lab if you already have brand colors. Adjust the canvas, text, primary and support colors to see how they work together on the page.

**Customize it**　Choose a base Catalog in [Palette Composer](#palette-composer) and edit light and dark themes separately. Apply your changes to check contrast, then export CSS and JSON while keeping the layout, type and control shapes intact.

### Style

<p align="center">
  <a href="./assets/readme-showcase/frames/readme-style-detail.svg"><img src="./assets/readme-showcase/frames/readme-style-detail.svg" alt="Quant Signal Console style preview with contrasting UI surfaces" width="100%"></a>
</p>

Choose from [17 built-in styles](./references/catalogs/styles/README.md) to suit the content. Quant Signal Console, shown above, uses a grid, monospaced numbers and compact charts for live signals. For a product walkthrough, try the graph paper and annotations in Paper Infographic.

**Customize it**　Edit six core color roles in [Style Lab](./USAGE.md#style) for light and dark modes separately. A `customstyle` export saves both themes along with the style rules.

### Your rules travel with you

A **layout** arranges content. **Blocks** define how components behave. Choose one base Catalog or Style, then add a personal palette or an effect where you need it.

<p align="center"><code>Layout</code> + <code>base Catalog</code> + <code>optional Palette</code> + <code>Blocks</code> + <code>optional Effects</code></p>

> Build a dashboard for Orbit, a workflow monitor. Keep Dig’s density and buttons, use my brand colors, and remember this for future dashboards. Filters go on the left and the primary action on the right.

Export the colors separately and save the toolbar preference as a [personal rule](#personal-customization). You own the files in `~/.config/dig-ui-skill/`. They live outside the repo and travel with you across projects and coding tools.

<details>
<summary><strong>See how the pieces fit together</strong></summary>

| Decision | Start here |
| --- | --- |
| What is the user trying to do? | [Dig Read](./references/dig-read.md) |
| Content order and component behavior | [20 layouts](./references/layouts/README.md) · [Blocks](./references/blocks/README.md) |
| Visual language and themes | [73 product catalogs, 17 styles and 1 base palette](./references/catalogs/README.md) |
| Marketing, execution, image references and redesign | [Workflows](./references/workflows/README.md) |
| Interaction and state checks | [Preflight](./references/preflight.md) |

</details>

## More examples

<a id="landing-pages" name="landing-pages"></a>

### 02　Landing pages built around the next step

A software buyer can book a demo. A listener can explore a speaker. A prospective client can start a conversation with a studio. Each page gives that action room.

<table>
  <tr>
    <td align="center" valign="top" width="33%"><a href="./assets/readme-showcase/frames/landing-0.svg"><img src="./assets/readme-showcase/frames/landing-0.svg" alt="SaaS · Book a demo" width="100%"></a><br><strong>SaaS · Book a demo</strong></td>
    <td align="center" valign="top" width="33%"><a href="./assets/readme-showcase/frames/landing-1.svg"><img src="./assets/readme-showcase/frames/landing-1.svg" alt="Product · Explore" width="100%"></a><br><strong>Product · Explore</strong></td>
    <td align="center" valign="top" width="33%"><a href="./assets/readme-showcase/frames/landing-2.svg"><img src="./assets/readme-showcase/frames/landing-2.svg" alt="Studio · Get in touch" width="100%"></a><br><strong>Studio · Get in touch</strong></td>
  </tr>
</table>

```text
Use Dig UI to design a landing page for this wireless speaker. Visitors come from a launch email.
Lead with the product and verified features. Omit any prices, quotes or offers I have not supplied.
```

**How long should the page be?** A returning customer following a launch email may only need a look at the speaker and a way to buy it. A first-time visitor may want to know which rooms it suits and how it connects. Dig UI uses the audience, traffic source and questions behind the decision to plan the hero, supporting content and main action.

The same marketing workflow covers homepages, feature pages, product launches and public pricing pages. A homepage can keep several paths, including docs and sign-in. If you ask for a hero revision, only the hero changes.

[Marketing](./references/workflows/marketing.md) · [Landing pages](./references/workflows/marketing/landing-page.md) · [More prompts](./USAGE.md#marketing-landing-page)

<a id="interfaces" name="interfaces"></a>

### 03　From a dashboard to a failed run

<table>
  <tr>
    <td align="center" valign="top" width="50%"><a href="./assets/readme-showcase/frames/overview.svg"><img src="./assets/readme-showcase/frames/overview.svg" alt="Dashboard · Dig" width="100%"></a><br><strong>Dashboard · Dig</strong></td>
    <td align="center" valign="top" width="50%"><a href="./assets/readme-showcase/frames/run.svg"><img src="./assets/readme-showcase/frames/run.svg" alt="Run detail · Mono" width="100%"></a><br><strong>Run detail · Mono</strong></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="50%"><a href="./assets/readme-showcase/frames/settings.svg"><img src="./assets/readme-showcase/frames/settings.svg" alt="Settings · Apple" width="100%"></a><br><strong>Settings · Apple</strong></td>
    <td align="center" valign="top" width="50%"><a href="./assets/readme-showcase/frames/docs.svg"><img src="./assets/readme-showcase/frames/docs.svg" alt="Docs · Editorial" width="100%"></a><br><strong>Docs · Editorial</strong></td>
  </tr>
</table>

```text
Use Dig UI for Orbit’s run detail. Show which step failed, the missing permission and where to retry.
On narrow screens, place the steps above the input and output.
```

[dashboard-overview](./references/layouts/dashboard-overview.md) · [agent-run-detail](./references/layouts/agent-run-detail.md) · [settings-form](./references/layouts/settings-form.md) · [docs-article](./references/layouts/docs-article.md)

<a id="palette-composer" name="palette-composer"></a>

### 04　Keep the layout, bring your colors

The type, components and data stay fixed. The last two screens use the light and dark themes from one personal Palette Composer export.

<table>
  <tr>
    <td align="center" valign="top" width="33%"><a href="./assets/readme-showcase/frames/overview-compact.svg"><img src="./assets/readme-showcase/frames/overview-compact.svg" alt="Original Dig" width="100%"></a><br><strong>Original Dig</strong></td>
    <td align="center" valign="top" width="33%"><a href="./assets/readme-showcase/frames/rose.svg"><img src="./assets/readme-showcase/frames/rose.svg" alt="Custom · Light" width="100%"></a><br><strong>Custom · Light</strong></td>
    <td align="center" valign="top" width="33%"><a href="./assets/readme-showcase/frames/night.svg"><img src="./assets/readme-showcase/frames/night.svg" alt="Custom · Dark" width="100%"></a><br><strong>Custom · Dark</strong></td>
  </tr>
</table>

Edit each theme in **Palette Composer**. Apply the changes to check contrast for text, buttons, borders and keyboard focus. The CSS and JSON downloads share a palette ID.

<p align="center">
  <a href="./assets/readme-showcase/frames/composer.svg"><img src="./assets/readme-showcase/frames/composer.svg" alt="Edit the primary color, apply it, switch themes and export" width="700"></a>
</p>

```text
Use Dig UI to apply my imported palette to this dashboard. Keep the type, spacing and control shapes.
```

**Build your own palette library**

In Palette Composer, select **Import Palette JSON** and choose the dual-theme file you downloaded. If your browser saves the palette, you can reopen this preview in the same browser and select it under **Personal palettes** to edit or compare it. If the browser cannot save it, the palette is available only in the current preview. Keep the JSON file so you can import it again.

The browser and CLI keep separate libraries. To reuse a palette in Codex, Cursor or Claude Code, import the same JSON with the command below. Importing the same ID and version again reuses the existing entry. If the ID matches but the content differs, the new version gets its own ID and the original stays available.

<details>
<summary><strong>Import and sync a personal palette and generate CSS</strong></summary>

Use the path to your downloaded dual-theme JSON. Replace `my-colors` with the ID returned by the import.

```bash
node bin/dig-ui-skill.mjs palette import ./my-colors.json --all
node bin/dig-ui-skill.mjs palette compose dig my-colors
```

`--all` syncs your personal palette library to tools where Dig UI is installed. Omit it to import into the CLI library only. If a sync fails, the last successful copy remains available.

Load `palette_override.css` from the JSON returned by `palette compose` after the base styles. Set `data-dig-palette` on the region to the returned `palette` value. Older single-theme files still support standalone import and sync.

<p align="center">
  <a href="./assets/readme-showcase/frames/readme-brand-lab-colors.svg"><img src="./assets/readme-showcase/frames/readme-brand-lab-colors.svg" alt="Color editing in Brand Lab" width="680"></a>
</p>

</details>

[Composition guide](./USAGE.md#combine-a-catalog-and-a-palette) · [Palette Composer](./renders/palettes/compose.html) · [Palette Lab](./USAGE.md#palette)

<a id="shaders-effects" name="shaders-effects"></a>

### 05　Shaders in motion

Captured in Effect Lab. Add a ribbon of light, tune the density of a dot field or let the background respond to the pointer.

<table>
  <tr>
    <td align="center" valign="top" width="33%"><a href="./assets/readme-showcase/frames/flowing-ribbon.svg"><img src="./assets/readme-showcase/frames/flowing-ribbon.svg" alt="Flowing Ribbon" width="100%"></a><br><strong>Flowing Ribbon</strong></td>
    <td align="center" valign="top" width="33%"><a href="./assets/readme-showcase/frames/dot-field.svg"><img src="./assets/readme-showcase/frames/dot-field.svg" alt="Dot Field" width="100%"></a><br><strong>Dot Field</strong></td>
    <td align="center" valign="top" width="33%"><a href="./assets/readme-showcase/frames/cursor-ripples.svg"><img src="./assets/readme-showcase/frames/cursor-ripples.svg" alt="Cursor Ripples" width="100%"></a><br><strong>Cursor Ripples</strong></td>
  </tr>
</table>

```text
Apply flowing-ribbon to the hero background only. Keep the headline and booking button.
Use a static background when the visitor prefers reduced motion.
```

Two more recipes are available, `soft-grain` and `radial-halo`. Switch themes, adjust parameters and export a ZIP for JavaScript or React.

<details>
<summary><strong>Preview and export an effect</strong></summary>

| Try | Shaders components | Tune |
| --- | --- | --- |
| `flowing-ribbon` | FlowingGradient | Speed, distortion, variation |
| `dot-field` | DotGrid | Density, dot size, speed |
| `cursor-ripples` | FlowingGradient + CursorRipples | Intensity, radius, decay |
| `soft-grain` | SimplexNoise | Scale, contrast |
| `radial-halo` | RadialGradient | Radius |

<p align="center">
  <a href="./assets/readme-showcase/frames/lab.svg"><img src="./assets/readme-showcase/frames/lab.svg" alt="Effect Lab with controls, parameters and export" width="840"></a>
</p>

```bash
npx dig-ui-skill effect preview flowing-ribbon --output ./effect-lab.html
npx dig-ui-skill effect export flowing-ribbon --output ./ribbon.zip
```

Serve the preview on localhost or HTTPS. A static background appears if WebGPU is unavailable.

</details>

<a href="https://shaders.com/"><img src="./assets/shaders-icon.svg" alt="Shaders" width="20"></a> &nbsp; [Shaders GitHub](https://github.com/shader-effects-inc/shaders) [![GitHub stars](https://img.shields.io/github/stars/shader-effects-inc/shaders?style=flat&label=%E2%98%85&color=0071e3)](https://github.com/shader-effects-inc/shaders) · [Effect Lab](./renders/effects/index.html) · [Guide](./USAGE.md#shaders-effects)

<a id="redesign" name="redesign"></a>

### 06　Before and after

The same invoice sync failed in both views. The revised screen highlights the failed step, moves Retry next to the run status and keeps the permission error beside the step.

<table>
  <tr>
    <td align="center" valign="top" width="50%"><a href="./assets/readme-showcase/frames/before.svg"><img src="./assets/readme-showcase/frames/before.svg" alt="Before" width="100%"></a><br><strong>Before</strong></td>
    <td align="center" valign="top" width="50%"><a href="./assets/readme-showcase/frames/run.svg"><img src="./assets/readme-showcase/frames/run.svg" alt="After" width="100%"></a><br><strong>After</strong></td>
  </tr>
</table>

```text
Review the run detail without editing it. Can someone find the failed step and retry action?
Give me acceptance criteria for each issue.
```

```text
Update only the failed step and retry action. Preserve the data, behavior and surrounding layout.
Capture both states with the same viewport, theme and run.
```

[Review](./references/workflows/review.md) · [Redesign](./references/workflows/redesign.md) · [Preflight](./references/preflight.md)

<a id="personal-customization" name="personal-customization"></a>

### 07　100% Personal Customization

Your design decisions live in files you own. Reuse them across projects and sync them to Codex, Cursor and Claude Code wherever Dig UI is installed.

| Personal asset | What you can save and reuse |
| --- | --- |
| Local Rules | Describe layout, density and control preferences in plain language or Markdown. Apply them to new projects. |
| Custom Palette | Save light and dark themes and use the same brand colors across Catalogs. |
| Custom Style | Export materials, controls and both themes from Style Lab for use in other projects. |
| Custom Effects | Export effects and settings from Effect Lab as a recipe you can install and update in your project. |

<p align="center">
  <a href="./assets/readme-showcase/frames/readme-personalization.svg"><img src="./assets/readme-showcase/frames/readme-personalization.svg" alt="Personal rules, palettes and styles across three coding tools" width="100%"></a>
</p>

```text
Remember this for my dashboards. Keep toolbars compact with filters on the left and the main
action on the right. Save it as a Dig UI local rule and sync it to my installed tools.
```

<details>
<summary><strong>Already have a rules file? Import Markdown and sync it</strong></summary>

```bash
npx dig-ui-skill local import --from ./global-rules.local.md
npx dig-ui-skill local sync --all
```

If an installed copy differs, compare the rules first. Use `local sync --all --from-config` only when the configuration copy should replace the conflicting rules.

</details>

**Your personal files**

```text
~/.config/dig-ui-skill/
├── global-rules.local.md
├── palettes/
├── styles/
└── effects/
```

[Personalization guide](./USAGE.md#local-rules)

<a id="gallery" name="gallery"></a>

## New Styles

<p align="center">
  <a href="./renders/styles/paper-infographic.html"><img src="./assets/readme-showcase/style-covers/paper-infographic.png" alt="Paper Infographic · 纸面图解" width="248"></a>
  <a href="./assets/demos/liquid-glass/index.html"><img src="./assets/readme-showcase/style-covers/liquid-glass.png" alt="Liquid Glass · 液态玻璃" width="248"></a>
  <a href="./renders/styles/monochrome.html"><img src="./assets/readme-showcase/style-covers/monochrome.png" alt="Monochrome · 单色" width="248"></a>
</p>

<details>
<summary><strong>More Styles (14)</strong></summary>

<p align="center">
  <a href="./renders/styles/cozy-arcade.html"><img src="./assets/readme-showcase/style-covers/cozy-arcade.png" alt="Cozy Arcade · 软萌街机" width="248"></a>
  <a href="./renders/styles/brick-builder.html"><img src="./assets/readme-showcase/style-covers/brick-builder.png" alt="Brick Builder · 积木搭建" width="248"></a>
  <a href="./renders/styles/hologram-moire.html"><img src="./assets/readme-showcase/style-covers/hologram-moire.png" alt="Hologram Moiré · 珠光全息" width="248"></a>
  <a href="./renders/styles/research-lab.html"><img src="./assets/readme-showcase/style-covers/research-lab.png" alt="Research Lab · 科研实验室" width="248"></a>
  <a href="./renders/styles/archive-dotmatrix.html"><img src="./assets/readme-showcase/style-covers/archive-dotmatrix.png" alt="Archive Dotmatrix · 档案点阵" width="248"></a>
  <a href="./renders/styles/quant-signal-console.html"><img src="./assets/readme-showcase/style-covers/quant-signal-console.png" alt="Quant Signal Console · 量化信号控制台" width="248"></a>
  <a href="./renders/styles/business-editorial.html"><img src="./assets/readme-showcase/style-covers/business-editorial.png" alt="Business Editorial · 商业编辑" width="248"></a>
  <a href="./renders/styles/torn-editorial-collage.html"><img src="./assets/readme-showcase/style-covers/torn-editorial-collage.png" alt="Torn Editorial Collage · 手撕编辑拼贴" width="248"></a>
  <a href="./renders/styles/midcentury-noir.html"><img src="./assets/readme-showcase/style-covers/midcentury-noir.png" alt="Midcentury Noir · 中世纪黑色现代主义" width="248"></a>
  <a href="./renders/styles/concept-minimal.html"><img src="./assets/readme-showcase/style-covers/concept-minimal.png" alt="Concept Minimal · 概念极简" width="248"></a>
  <a href="./renders/styles/semantic-translation.html"><img src="./assets/readme-showcase/style-covers/semantic-translation.png" alt="Semantic Translation · 语义转译" width="248"></a>
  <a href="./renders/styles/cyberpunk-neon.html"><img src="./assets/readme-showcase/style-covers/cyberpunk-neon.png" alt="Cyberpunk Neon · 赛博霓虹" width="248"></a>
  <a href="./renders/styles/strategy-report.html"><img src="./assets/readme-showcase/style-covers/strategy-report.png" alt="Strategy Report · 战略报告" width="248"></a>
  <a href="./renders/styles/cel-sci-fi.html"><img src="./assets/readme-showcase/style-covers/cel-sci-fi.png" alt="Cel Sci-Fi · 复古科幻动画" width="248"></a>
</p>

</details>

In your prompt, write the style name, for example “**Use Paper Infographic Style**” or “**Use Liquid Glass Style**”. [Liquid Glass Style Lab](./renders/styles/liquid-glass.html)

**How do child styles work?** [Paper Infographic](./references/catalogs/styles/paper-infographic.md) inherits outlines and pill controls from [Cozy Arcade](./references/catalogs/styles/cozy-arcade.md), adding graph paper and annotations for explainers. Preview, tune and export either one on its own. Each `customstyle` export saves both themes independently.

### A touch of refraction on the toolbar

<p align="center">
  <a href="./assets/readme-showcase/frames/earth.svg"><img src="./assets/readme-showcase/frames/earth.svg" alt="Earth Atlas with Liquid Glass controls over NASA’s Blue Marble" width="760"></a>
</p>

Choose the photo backdrop in [Earth Atlas](./assets/demos/liquid-glass/index.html) and toggle **Toolbar refraction** to compare the edges. It starts off. Earth imagery courtesy of NASA.

Dropdowns in Earth Atlas and Effect Lab reposition as you zoom or scroll. Use arrow keys to navigate, Enter to select and Esc to close.

<a id="use" name="use"></a>

## Use Dig UI

Describe the task in your project. Name what to keep and what to change.

```text
Use Dig UI to redesign the settings page with the Apple catalog. Keep the fields and save logic.
```

| Tool | Install individually |
| --- | --- |
| Codex | `npx dig-ui-skill install codex --lang en` |
| Cursor | `npx dig-ui-skill install cursor --lang en` |
| Claude Code | `npx dig-ui-skill install claude-code --lang en` |

### WorkBuddy

```bash
npx dig-ui-skill export workbuddy --lang en
```

The ZIP includes the skill in the selected language and any personal rules, palettes, styles and effects you have saved locally. Check the contents before uploading.

In WorkBuddy, choose **Skills → Add skill → Upload skill** and select `~/.config/dig-ui-skill/dig-ui-workbuddy.zip`. Exporting again replaces the file. The exporter in this checkout preserves executable script permissions.

<details>
<summary><strong>Development and local checks</strong></summary>

[Render operations](./references/render-ops.md) · [Anti-patterns](./references/anti-tells.md)

```bash
npm ci
npm run validate:catalogs
npm run validate:renders
npm run validate:palettes
npm run validate:effects
npm run test:effects:browser
```

Run `npm run build:effects` after changing effects. Regenerate previews with `node bin/dig-ui-skill.mjs render all`. Cross-platform CI runs manually in GitHub Actions.

</details>

## Contributing

Examples, translations and documentation fixes are welcome. For UI changes, include steps to reproduce and screenshots from your own run of the example with demo data in the PR. Keep personal preferences and private assets local.

## Open Source Notes

Catalog files describe design-language observations and abstract rules inspired by public product surfaces. Product names, logos, and trademarks belong to their respective owners. This project is not affiliated with, endorsed by, or sponsored by those companies.

When contributing a Catalog, describe its design rules and how to implement them. Keep confidential design tokens and private brand files out of the repository. Only include third-party product screenshots, fonts or brand assets if you have permission to share them.

## License

Licensed under the [Apache License 2.0](./LICENSE).

Bundled Shaders software is MIT-licensed; its license and third-party notices travel with exports. The five recipes are original Dig compositions. External presets and user resources require their own source and license records.
