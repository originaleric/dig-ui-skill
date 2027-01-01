# Dig UI Skill Usage Guide

[中文](./USAGE.zh-CN.md) · [English README](./README.md) · [Installation](./INSTALL.md)

This guide explains how to use and maintain Dig UI Skill as an agent-readable product UI design system. Markdown assets are the source of truth; HTML under `renders/` is used for catalog preview and visual maintenance.

## The Core Model

Dig UI follows a deliberate chain. It keeps product structure, visual language, reusable behavior, and delivery checks separate so an agent can reason about them without treating a screenshot as the specification.

```text
Dig Read -> Layout -> Catalog -> Blocks -> Anti-Tells -> Preflight
```

Add optional Shaders effects after choosing the page structure and base catalog. Their recipe JSON owns composition and runtime configuration; catalog Markdown continues to own the visual system.

| Layer | What it decides | Source |
| --- | --- | --- |
| Dig Read | Task framing, candidate assets, and product dials. | `references/dig-read.md` |
| Layout | Information architecture, slots, responsive order, and QA. | `references/layouts/` |
| Catalog | Tokens, typography, surfaces, components, density, and tone. | `references/catalogs/` |
| Blocks | Reusable primitive and product-module behavior. | `references/blocks/` |
| Effects | Shaders composition, theme bindings, mounting, and fallback. | `references/effects/` |
| Workflows | Marketing/landing-page, review, redesign, execution, and image-reference guidance. | `references/workflows/` |
| Anti-Tells / Preflight | AI UI drift filtering and delivery gates. | `references/anti-tells.md`, `references/preflight.md` |

Use this prompt as a starting point:

```text
Use Dig UI. First frame the task with references/dig-read.md, then choose a layout,
one catalog, and any relevant blocks. Check references/anti-tells.md and
references/preflight.md before delivery.
```

<a id="preview" name="preview"></a>

## Local previews

Open `renders/index.html` in your browser to browse designs, try colors, and copy prompts. GitHub and Grip show HTML source. Use the local file for the interactive preview.

### Installed with npm

In your file manager, open the skill folder for your tool, then open `renders/index.html` inside it. You don’t need a separate checkout.

**Codex**　`~/.codex/skills/dig-ui`<br>
**Cursor**　`~/.cursor/skills/dig-ui`<br>
**Claude Code**　`~/.claude/skills/dig-ui`

`~` is your home directory. If a preview or prompt is missing, check the [installation and update guide](./INSTALL.md#installation). For unreleased features, use the repository preview.

### Downloaded the repository

Open `renders/index.html` in the repository. Keep `assets/` and `renders/` together so images and controls load.

### Choose and copy a prompt

Search by name in the preview hub, open a card, expand one option, and select **Copy prompt**.

- **Keep your layout.** Choose **Use this brand style**, **Use this style**, or **Use this palette**. The palette option changes colors only.
- **Build a new page from the example.** Choose **Use this design** to draw on the layout and composition.

Paste the prompt into your project chat with Dig UI enabled and add your brief. If you changed colors, [attach your export](./README.md#lab-exports) too.

<a id="preview-composer" name="preview-composer"></a>

### Try colors in Palette Composer

Choose **Catalog + Palette** in the hub or open `renders/palettes/compose.html`. Pick a built-in dual-theme palette to see its prompts, or use **Custom colors** to start from scratch. [System Blue](#try-palette01) has a separate editor.

<a id="preview-extras" name="preview-extras"></a>

### Effect Lab and Earth Atlas demos

For motion and refraction demos, run this command in your installed skill folder or the repository root. Keep the terminal open and paste the address you need into your browser. Press Ctrl+C to stop the server.

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory .
```

- Preview hub — `http://127.0.0.1:8000/renders/`
- Palette Composer — `http://127.0.0.1:8000/renders/palettes/compose.html`
- Effect Lab — `http://127.0.0.1:8000/renders/effects/`
- Earth Atlas — `http://127.0.0.1:8000/assets/demos/liquid-glass/`

In Earth Atlas, select a photo and toggle **Toolbar refraction**. To copy a Liquid Glass prompt, search for **Liquid Glass** in the preview hub.

### Style guide

Search for a style by name in [local previews](#preview) to copy a prompt or try colors in Style Lab.

| Preview | What to try |
| :--- | :--- |
| <a id="try-paper-infographic" name="try-paper-infographic"></a>**Paper Infographic** | Explain a sign-up flow with graph paper and annotations. |
| <a id="try-liquid-glass" name="try-liquid-glass"></a>**Liquid Glass** | Float a translucent toolbar over a photo. |
| <a id="try-monochrome" name="try-monochrome"></a>**Monochrome** | Use grayscale and type weight to organize a dashboard. |
| <a id="try-cozy-arcade" name="try-cozy-arcade"></a>**Cozy Arcade** | Show daily progress with characters and rewards. |
| <a id="try-brick-builder" name="try-brick-builder"></a>**Brick Builder** | Turn a learning path into building blocks. |
| <a id="try-hologram-moire" name="try-hologram-moire"></a>**Hologram Moiré** | Add soft holographic patterns to a creative workspace. |
| <a id="try-research-lab" name="try-research-lab"></a>**Research Lab** | Compare experiment settings and results side by side. |
| <a id="try-archive-dotmatrix" name="try-archive-dotmatrix"></a>**Archive Dotmatrix** | Organize personal notes with an index and annotations. |
| <a id="try-quant-signal-console" name="try-quant-signal-console"></a>**Quant Signal Console** | Track live signals with compact charts. |
| <a id="try-business-editorial" name="try-business-editorial"></a>**Business Editorial** | Lay out a market analysis like a magazine feature. |
| <a id="try-torn-editorial-collage" name="try-torn-editorial-collage"></a>**Torn Editorial Collage** | Create an event poster with torn-paper textures. |
| <a id="try-midcentury-noir" name="try-midcentury-noir"></a>**Midcentury Noir** | Use light and shadow to tell a product story. |
| <a id="try-concept-minimal" name="try-concept-minimal"></a>**Concept Minimal** | Frame one product benefit with a single image and open space. |
| <a id="try-semantic-translation" name="try-semantic-translation"></a>**Semantic Translation** | Explain an abstract idea through an interactive scene. |
| <a id="try-cyberpunk-neon" name="try-cyberpunk-neon"></a>**Cyberpunk Neon** | Light a product launch page with neon accents. |
| <a id="try-strategy-report" name="try-strategy-report"></a>**Strategy Report** | Bring goals, progress, and decisions into one report. |
| <a id="try-cel-sci-fi" name="try-cel-sci-fi"></a>**Cel Sci-Fi** | Introduce a developer tool with retro sci-fi illustrations. |

### Palette guide

Search by name in [local previews](#preview). The seven palettes after System Blue also work with a brand or style in [Palette Composer](#preview-composer).

| Preview | What to try |
| :--- | :--- |
| <a id="try-palette01" name="try-palette01"></a>**System Blue** | Highlight primary actions in blue on a light dashboard. |
| <a id="try-palette02" name="try-palette02"></a>**Electric Glacier** | Set orange highlights against deep blue and icy cyan. |
| <a id="try-palette03" name="try-palette03"></a>**Midnight Neon** | Frame a device in cobalt and magenta against deep indigo. |
| <a id="try-palette04" name="try-palette04"></a>**Charcoal & Fireworks** | Trace movement in orange against charcoal. |
| <a id="try-palette05" name="try-palette05"></a>**Sage & Lemon** | Pair linen white and sage gray with lemon accents. |
| <a id="try-palette06" name="try-palette06"></a>**Periwinkle Motion** | Suggest speed with periwinkle and bright orange. |
| <a id="try-palette07" name="try-palette07"></a>**Sky & Coral** | Set a coral subject against sky blue and cloud white. |
| <a id="try-palette08" name="try-palette08"></a>**Charcoal Ember** | Bring out product details with orange rim light and teal shadows. |

<a id="marketing-landing-page" name="marketing-landing-page"></a>

## Marketing And Landing Pages

Marketing is a shared Dig UI domain workflow for audience, value, actions, proof, and objections. Landing Page is its conditional module for visit-source promises, content depth, and conversion paths. Users can request a landing page, landing-page, 落地页, or 着陆页 directly without naming marketing.

Read [Marketing](./references/workflows/marketing.md), then its [module](./references/workflows/marketing/landing-page.md) for landing-page work, using one context assessment and Dig Read. Ordinary homepages/features use the shared workflow only. A homepage called a landing page keeps its actual multiple-entry goal. Legacy `page_type: marketing` does not turn authentication, 404, signed-in billing, or consoles into acquisition work.

All brand, palette, style, custompalette, and customstyle entries remain candidates. Use one base catalog and retain suitability, Use/Avoid, and block compatibility boundaries. The module defines no fixed visual system or new catalog; changing visuals preserves facts, prices, and promises.

Example requests:

```text
Use Dig UI to build a landing page for this product with demo booking as the goal and the dig catalog.
Read project facts first. Omit unavailable customer/metric proof and invent no free-trial terms.
```

```text
Use Dig UI and the editorial catalog to redesign this landing page.
Keep product facts and demo booking, choose depth for visitor knowledge, then implement the page.
```

```text
Only revise this landing page's Hero headline. Reuse its audience, action, and customstyle; preserve the page structure.
```

```text
Review this landing page's content structure, CTA, and proof. Report evidenced issues and directions only.
```

The same demo-booking goal can use apple, a palette, or local customstyle. User choices win; otherwise choose through layout recommendations and suitability. Omit unavailable optional proof, explain complex mechanisms when needed, and require no FAQ or tagline on simple download pages.

Verify real paths and form states within implementation scope. Prototypes report missing integration. Public-site integration checks relevant metadata, real links, and return paths without automatically installing analytics or publishing. Use dig-seo-geo for search strategy when available while keeping Dig UI independently usable.

<a name="visual-system"></a>

## Choosing A Visual System

Choose one base visual system per page or component group. Catalog, Palette, and Style are three ways into the same catalog system: use the entry that best matches the source of the visual decision, and do not combine them as competing bases.

| Starting point | Choose | Example |
| --- | --- | --- |
| A known product or mature brand language | Catalog | `references/catalogs/fintech/wise.md` |
| Color, mood, anchors, or palette relationships | Palette | `references/catalogs/palettes/palette01.md` |
| A full non-brand visual grammar or reference style | Style | `references/catalogs/styles/quant-signal-console.md` |
| An exported personal asset | Custom palette or custom style | `references/local/palettes/`, `references/local/styles/` |

Before selecting an internal style, read [`references/catalogs/styles/README.md`](./references/catalogs/styles/README.md). It routes styles by appropriate task, avoid boundary, and render archetype.

<a name="palette"></a>

### Palette

Palette catalogs are for color-first exploration. Palette Lab can export a user-owned asset that is imported into the configuration directory and then synced to installed tools.

```bash
npx dig-ui-skill palette import ~/Downloads/palette.custompalette.zip codex
npx dig-ui-skill palette list
npx dig-ui-skill palette sync --all
```

<a name="style"></a>

### Style

Style catalogs define materials, surfaces, component character, a render archetype, and light and dark token maps.

Choose **Cozy Arcade** for character-led tasks, rewards, and playful mobile flows. Choose its child **Paper Infographic** for diagrams, tutorials, and short explanations. The child retains warm outlines, pill controls, and short offset shadows, with a paper grid and annotations for explaining information. It fits a game's rulebook or onboarding guide as well as a product walkthrough. [Cozy Arcade catalog](./references/catalogs/styles/cozy-arcade.md) · [Paper Infographic catalog](./references/catalogs/styles/paper-infographic.md)

Ask for “paper infographic,” `paper-infographic`, or “纸面图解” to select the child directly. Either style can be used, previewed, tuned, and exported on its own. Style Lab lets you adjust six core color roles separately in Light and Dark. An export is a complete snapshot of the chosen style with both themes in one `customstyle` asset. [Cozy Arcade example](#try-cozy-arcade) · [Paper Infographic example](#try-paper-infographic)

Ask for “Liquid Glass” or “液态玻璃” to select [Liquid Glass](references/catalogs/styles/liquid-glass.md) for glass bottom navigation and floating toolbars over solid reading surfaces.

When maintaining a built-in child style, edit its author file under `references/style-sources/` and run `dig-ui-skill render all` to rebuild the complete catalog and its previews. [Style build and validation](./references/render-ops.md#style-render-integrity).

```bash
npx dig-ui-skill style import ~/Downloads/style.customstyle.zip codex
npx dig-ui-skill style list
npx dig-ui-skill style sync --all
```

Both user-owned asset types remain outside this repository:

```text
~/.config/dig-ui-skill/palettes/
~/.config/dig-ui-skill/styles/
```

Brand catalog previews expose Brand Lab as well. It temporarily tunes the same reusable color roles and exports a `custompalette`, which uses the existing palette import and sync workflow.

They are synced into an installed skill's `references/local/` directory, not written back to the built-in catalog set.

## Combine A Catalog And A Palette

Open the [Palette Composer](#preview-composer) and select a base Catalog. Choose **Catalog colors** to see its original theme, or **Custom colors** to start from a draft derived from Dig’s light and dark themes. Use **Edit palette** and **Apply to preview** to check contrast. Switch Catalogs to compare the same colors with different typography and components.

Download CSS and Palette JSON. Load the CSS after the Catalog styles and set `data-dig-palette` on the target region to the JSON’s `export_id`. The closest `data-dig-theme="light"` or `data-dig-theme="dark"` selects the theme. **Import Palette JSON** saves a dual-theme file in the browser’s personal library.

The CLI uses its own library. Import the downloaded file and replace `my-colors` with the ID returned by the import.

```bash
node bin/dig-ui-skill.mjs palette import ./my-colors.json
node bin/dig-ui-skill.mjs palette compose dig my-colors
```

Bridge requests accept `"catalog": "dig", "palette": "my-colors"`. Older single-theme Palette Lab files still support import and sync. Composition requires both themes.

<a id="shaders-effects" name="shaders-effects"></a>
<a name="independent-effects"></a>

## Using Shaders In Dig UI

Shaders adds gradients, patterns, grain, and pointer feedback to a page. Choose your layout, one base catalog, and blocks first; add an Effects recipe wherever decoration serves the content. Current integration uses Shaders 4.0.4 and supports JavaScript and React.

The examples below run from this checkout. With `dig-ui-skill` 1.1.0 or later, replace `node bin/dig-ui-skill.mjs` with `npx dig-ui-skill`. Generated previews and exports bundle the provider locally. React integration uses the host application's React dependency.

### 1. Start With A Recipe And Preview

| Recipe | Components | Useful starting point |
| --- | --- | --- |
| `flowing-ribbon` | FlowingGradient | Animated hero or background |
| `dot-field` | DotGrid | Patterned background or local illustration |
| `cursor-ripples` | FlowingGradient + CursorRipples | Pointer feedback in a local region |
| `soft-grain` | SimplexNoise | Subtle texture |
| `radial-halo` | RadialGradient | A localized color halo |

```bash
node bin/dig-ui-skill.mjs effect list
node bin/dig-ui-skill.mjs effect show flowing-ribbon
node bin/dig-ui-skill.mjs effect preview flowing-ribbon --output ./effect-lab.html
```

Serve effect-lab.html from your project's localhost/HTTPS development server. In Effect Lab, adjust the declared parameters, choose a base theme or import a custom palette/style, switch Light/Dark, and test placement, width, pause, or static preview. Save with **Export effect**, then reopen the JSON/ZIP with **Open effect JSON / ZIP**. Drafts, undo/redo, and reset are scoped to the asset baseline; a mismatched old draft is retained with a notice.

The Lab selects recipes and exposes their declared controls. Author new component trees in JSON, then import them for preview.

### 2. Compose Shaders Components

Start from a complete, valid recipe rather than a partial schema:

```bash
node bin/dig-ui-skill.mjs effect show flowing-ribbon > ./my-effect.json
```

Change its id to `my-effect`, give it bilingual names, and record your source. For example, replace its composition array with a FlowingGradient followed by a translucent SimplexNoise layer. Keep the `ribbon` id so the existing speed/distortion/seed controls still target the right layer:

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

This is a **composition fragment**, not an independently importable recipe. Preserve the remaining schema, provider, parameters, mount, runtime, fallback, and assets fields from the complete JSON. Layer order controls composition; use `Group` with children for nesting, and `maskSource` / `maskType` to reference a mask layer. The pinned SDK supports 20 blend modes and four mask types: alpha, alphaInverted, luminance, luminanceInverted.

Look up component names and props in the generated [registry](./assets/effects/components.mjs), inspect the original [recipes](./references/effects/), and follow the [Effects protocol](./references/effects/README.md). Match each parameter control to a layer/prop and its supported range or choices. Live DOM/camera capture is outside this integration. Unknown components, props, enums, missing references, and cycles are rejected.

```bash
node bin/dig-ui-skill.mjs effect import ./my-effect.json
node bin/dig-ui-skill.mjs effect preview my-effect --output ./my-effect-lab.html
```

### 3. Bind Themes And Keep Content Usable

Use semantic colors such as `{ "token": "--dig-accent" }` in the recipe; the adapter resolves them to real colors from the host before passing them to Shaders. Apply the chosen catalog's `--dig-*` tokens to the page. Use `theme_bindings.light` / `.dark` for explicit layer.prop overrides, or pass `tokens: () => resolvedTokenMap` for a custom token source. Change tokens first, then call `refreshTheme('dark')` or set the React `theme` prop.

Give the host a size and positioned, isolated container. Keep readable content and native controls above decoration. Choose background, hero-background, illustration, or local-container placement. The SDK tracks pointer events against canvas bounds while the decoration layer preserves DOM input, focus, and scrolling.

Reduced motion, pause/static preview, hidden/offscreen hosts, or critical/dense scenes select static fallback. GPU failure leaves content usable. Select by the task and region, and check the actual target device.

### 4. Mount In JavaScript Or React

Install the recipe into an existing application:

```bash
node bin/dig-ui-skill.mjs effect install flowing-ribbon --project ./my-app
```

It generates `my-app/components/dig-effects/flowing-ribbon/` with effect.json, preview.html, mount.mjs, Effect.jsx, runtime, resources, and licenses. Serve JS modules and JSON over localhost/HTTPS; use a JSON/JSX-capable bundler for React.

For a JavaScript page at the application root, establish the host:

```html
<section id="hero" style="position:relative;isolation:isolate;min-height:320px">
  <div style="position:relative;z-index:1">
    <h1>Your content</h1>
    <button type="button">Primary action</button>
  </div>
</section>
```

Then mount it from a module, after applying the catalog tokens:

```js
import { mount } from './components/dig-effects/flowing-ribbon/mount.mjs';

const effect = mount(document.querySelector('#hero'), { mode: 'light' });
await effect.ready;
// Call effect.destroy() when the host page/component is removed.
```

For React, import the generated component relative to your source file:

```jsx
'use client';
import Effect from './components/dig-effects/flowing-ribbon/Effect.jsx';

export default function Hero() {
  return (
    <Effect theme="light" style={{ minHeight: 320 }}>
      <h1>Your content</h1>
      <button type="button">Primary action</button>
    </Effect>
  );
}
```

The React wrapper handles lifecycle cleanup and StrictMode. It also accepts `paused`, `staticPreview`, and `context`. For custom recipe updates use the shared `mountEffect` / `DigEffect` adapter described in the protocol. Updates replace configuration: deleting an inner transform field restores its default instead of inheriting a previous value. Provider defaults remain derived data; stored/exported recipe JSON stays unchanged.

### 5. Export, Sync, Update, And Restore

```bash
# Export, reopen, and sync a personal recipe to installed tools
node bin/dig-ui-skill.mjs effect export flowing-ribbon --output ./ribbon.zip
node bin/dig-ui-skill.mjs effect import ./ribbon.zip --all
node bin/dig-ui-skill.mjs effect sync --all

# Inspect and maintain the application's installed effect
node bin/dig-ui-skill.mjs effect check --project ./my-app
node bin/dig-ui-skill.mjs effect diff flowing-ribbon --project ./my-app
node bin/dig-ui-skill.mjs effect update flowing-ribbon --project ./my-app
node bin/dig-ui-skill.mjs effect restore flowing-ribbon --project ./my-app
```

Personal truth lives in `~/.config/dig-ui-skill/effects/` (or `DIG_UI_CONFIG_HOME/effects`); `references/local/effects/` is an installed tool's copy. `.dig-ui-effects.json` tracks each application's source, revision, generated hashes, and history. Skill update and project effect update are separate operations; see [installation](./INSTALL.md#effects-installation).

Identical imports/updates are idempotent. Changed content needs a newer revision; downgrades or same-revision replacements need explicit `--force`. ID-based project update/diff follow the recorded source (asset id, JSON, or ZIP), so refresh that source before updating. Project update preserves local edits by default. Forced project replacement retains a snapshot; restore returns the latest distinct prior snapshot, including saved local edits. Restore requires existing history: a first install or unchanged update does not create a previous version. ZIP exports include editable JSON, embedded resources, preview, JS/React entries, provider code, and licenses; record resource source/license before packaging. The CLI accepts stored Dig exports and diagnoses unsupported compressed ZIPs.

If preview stays static, inspect reduced motion, pause/static controls, scene dials, and GPU support. If import/update is rejected, inspect the schema/reference/revision or local-edit diagnostic before considering `--force`. If a draft is stale, reopen its matching original JSON/ZIP; it is retained rather than automatically applied to a different baseline.

<a id="local-rules" name="local-rules"></a>

## Personal Customization

Teach the agent UI decisions you want to keep: layout, density, hierarchy, and interaction preferences can become user-owned rules without forking an official catalog or adding another AI API key.

```text
Use dig-ui. Add this to my local rules:
Dashboard toolbars keep filters left, primary actions right, and density compact by default.
```

Long-term personal UI preferences are stored outside the repository:

```text
~/.config/dig-ui-skill/global-rules.local.md
```

Read [`references/global-rules.local.example.md`](./references/global-rules.local.example.md) for a concrete template. `local init` copies it into this user-owned path; the checked-in example remains a reference, not a place for personal edits.

An agent follows `references/local-rules-builder.md` to route and write the preference. The CLI provides mechanical helpers:

```bash
npx dig-ui-skill local init
npx dig-ui-skill local show
npx dig-ui-skill local add --section "Header / Topbar" "Header uses compact height by default."
npx dig-ui-skill local sync --all --from-config
npx dig-ui-skill local import --from ./global-rules.local.md
npx dig-ui-skill local export --output ./global-rules.local.md
```

The configuration directory is the source of truth. Installed copies are synchronized replicas and should not become project-wide defaults.

## WorkBuddy Export

Create a self-contained ZIP for WorkBuddy's **Skills → Add Skill → Upload** flow:

```bash
npx dig-ui-skill export workbuddy
npx dig-ui-skill export workbuddy --output ~/Downloads/dig-ui-workbuddy.zip --lang en
```

The ZIP includes the skill in the selected language and any personal rules, palettes, styles and effects you have saved locally. Check the contents before uploading.

The default output is `~/.config/dig-ui-skill/dig-ui-workbuddy.zip`; running the command again replaces that ZIP or the path supplied through `--output`.

<a name="review-redesign"></a>

## Review And Redesign

For review tasks, preserve the business goal while checking visual and structural fit:

```text
Use Dig UI. Review this settings page with references/workflows/review.md,
references/layouts/settings-form.md, and references/catalogs/other/dig.md.
```

For redesign tasks, stabilize the structure first, then apply the visual system:

```text
Use Dig UI. Preserve the business meaning, align the page to dashboard-overview,
then apply the mono catalog and report the missing states before delivery.
```

Do not use a catalog to rewrite a layout's information architecture. Do not create an HTML render for a layout or block: those are Markdown contracts, while catalog render pages are previews.

## Maintaining Catalogs

Catalog Markdown is canonical. A catalog should define frontmatter, a visual/semantic contract, and the required `--dig-*` tokens. Style catalogs must provide both `## Dig UI CSS Tokens` and `## Dig UI Dark Tokens`.

After changing catalog assets, regenerate and validate previews:

```bash
./sync-renders.sh
npm run validate:catalogs
npm run validate:renders
```

`validate:renders` also checks language parity, layout/block Markdown contracts, catalog preview switching, and style dual-theme/export contracts.

<a name="layouts-blocks"></a>

## Layouts And Blocks

Layouts express page-level structure. Blocks express reusable UI behavior. Treat them as different layers:

- A layout defines slots, grid, hierarchy, responsive order, and QA notes.
- A block defines states, accessibility, responsive behavior, and implementation boundaries for a repeated UI unit.
- A catalog defines visual tokens and component tone, but does not change the layout's information architecture.

When adding a layout or block, update its library index and keep all required language variants and manifest fields in sync. Run `npm run validate:renders` before delivery.

## Development Install

Use the repository as an installation source while developing:

```bash
node bin/dig-ui-skill.mjs install cursor --source .
node bin/dig-ui-skill.mjs install --all --source .
```

Use `--link` for a local development symlink. See the [installation guide](./INSTALL.md) for every option and the [Chinese usage guide](./USAGE.zh-CN.md) for the detailed Chinese maintenance SOP.
