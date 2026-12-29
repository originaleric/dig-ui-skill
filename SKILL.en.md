---
name: dig-ui
description: Dig UI design system skill for product UI generation and review. Use when the user mentions dig-ui, dig-ui-skill, Dig UI, catalog/wise, catalog/dig, CSS token, layout recipe, block library, dashboard, runtime, marketing, landing page, landing-page, 落地页, 着陆页, docs, or frontend UI review. Read global-rules.md first, then local rules and local extensions when present.
---

# dig-ui

Dig UI is an AI-executable product interface design system. It combines `dig-read + workflow + layout + catalog + block + token + global/local rules + render ops` so agents can generate, review, and maintain consistent product UI.

## Reading Priority

1. Current user prompt
2. `references/local/palettes/` or `~/.config/dig-ui-skill/palettes/` when the user requests a local/custom palette
3. `references/local/styles/` or `~/.config/dig-ui-skill/styles/` when the user requests a local/custom style
4. `references/global-rules.local.md` when present
5. `references/local/` when present for project-level layout / block extensions
6. Installed-language `references/global-rules.md`
7. Installed-language `references/dig-read.md`, `references/anti-tells.md`, `references/preflight.md`, and `references/workflows/`
8. Installed-language `references/layouts/`, `references/catalogs/`, and `references/blocks/`
9. `references/shared/` manifests, tokens, and primitives

If the user explicitly says "no global rules", "skip global", or "do not use global", skip global rules and local global rules for this task. Layouts, catalogs, blocks, and primitives may still be used.

## Workflow

### Marketing And Landing Page Routing

Before framing a whole marketing page, read [Marketing workflow](references/workflows/marketing.md). For landing page, landing-page, 落地页, 着陆页, or equivalent acquisition goals, also read [Landing Page](references/workflows/marketing/landing-page.md). Reuse context once; choose full or local scope by the actual request. A homepage called a landing page retains appropriate multiple entries. Legacy `page_type: marketing` alone does not route auth, 404, signed-in billing, or operational pages here. Other workflows remain applicable without duplicate intake. Catalog candidates and existing suitability boundaries remain unchanged.

### 1. Output Dig Read

Before selecting assets, read the applicable [Review](references/workflows/review.md), [Redesign](references/workflows/redesign.md), [Execution](references/workflows/execution.md), or [Image Reference](references/workflows/image-reference.md) workflow. For review-only requests, deliver the review result. For an existing-page redesign, use Redesign to determine scope. For a local edit, start from the current layout, catalog, and blocks.

For page generation or UI review, first read `references/dig-read.md`, then state:

```text
<task type> page for <target user / job>,
using <layout> layout + <catalog> catalog.
```

Then provide four dials:

- `INFORMATION_DENSITY`
- `BRAND_EXPRESSIVENESS`
- `INTERACTION_ENERGY`
- `OPERATIONAL_CRITICALITY`

### 2. Choose Layout

When a layout must be selected, read `references/layouts/README.md`, then the closest layout file. Layouts define information structure, slots, responsive order, and QA notes. They do not define brand color.

When `references/local/manifest.yaml` or `references/local/layouts/` exists, check whether a project-level layout applies first. Local layouts should use `extends` rather than silently copying official layouts.

### 3. Choose Catalog

Choose one catalog before writing CSS. User choice wins. If unspecified, infer from the layout `default_catalog` and `recommended_catalogs`.

Common catalogs:

- `dig`: default Dig product language
- `mono`: restrained, grayscale, dense debugging
- `editorial`: narrative, launch, brand expression
- `wise`: mobile-first consumer fintech
- `apple`: premium launch and system-native feel
- `paletteXX`: color-first palette catalog for overall site color composition, mood, or color combinations
- `style-catalog`: complete visual grammar for non-brand styles, screenshot-derived styles, material/shape/illustration/component-language requests, such as `cozy-arcade` and `quant-signal-console`
- `custompalette`: a user-local Palette Lab import stored under `~/.config/dig-ui-skill/palettes/` and optionally synced to `references/local/palettes/`; it belongs to the user and is not written into built-in catalogs
- `customstyle`: a user-local Style Lab import stored under `~/.config/dig-ui-skill/styles/` and optionally synced to `references/local/styles/`; it belongs to the user and is not written into built-in catalogs

Use brand catalogs when the user names a brand, product, or established visual language. Use palette catalogs when the user asks for mood, overall palette, or color composition. Use style catalogs when the user asks for a complete visual language that is not primarily a brand or color palette. Use customstyle when the user explicitly names a local style asset or asks to reuse a previously exported style. Do not mix multiple base catalogs in one page or coherent component group.

When using a built-in style catalog, read `references/catalogs/styles/README.md` before selecting the specific style. It routes by task, avoid boundary, and render archetype so a style is not chosen only for a similar color or headline mood.

For “paper infographic”, `paper-infographic`, or “纸面图解”, select the built-in [Paper Infographic catalog](references/catalogs/styles/paper-infographic.md) and apply its complete light and dark rules. Each child style is independently selectable.

For “Liquid Glass”, `liquid-glass`, or “液态玻璃”, select the top-level [Liquid Glass style](references/catalogs/styles/liquid-glass.md) for bottom navigation and floating toolbars. Requests for Apple brand or product presentation use the [Apple catalog](references/catalogs/media-consumer/apple.md).

When both a Catalog and a Palette are selected, keep one base brand or style Catalog and apply the optional dual-theme `palette` override. Use `dig-ui-skill palette compose <catalog> <palette>` for CSS and semantic tokens. Apply them at the page scope using the [composition contract](references/color-palette-catalogs.md#catalog-and-palette-composition).

### 4. Choose Blocks

When common components or product modules are involved, read `references/blocks/README.md` and relevant block files. Prefer block protocols over inventing repeated local structures.

Common blocks:

- primitive: button, input, select, form-row, toast, modal, tooltip, tabs
- product: table-toolbar, runtime-log-stream, run-status-header, step-timeline, settings-row, empty-state, notification-item, search-result-row

When `references/local/blocks/` exists, check whether a project-level block applies first.

### 5. Apply Tokens / Primitives / Global Rules

Before component styling, define tokens, font, type scale, spacing, radius, shadow, and background/grid behavior. Component styles reference `--dig-*` tokens or project theme variables, avoiding hard-coded dark/light hex values.

### 6. Filter Anti-Tells

Before delivery, read `references/anti-tells.md` and remove common AI UI tells, especially:

- generic purple-blue AI SaaS gradients
- every section inside a card
- runtime / execution pages turned into landing pages
- table / card / feed mixed for one business list
- glow used instead of real status hierarchy

### 7. Preflight And Render Ops

Before delivery, read `references/preflight.md`. If catalog or render-related assets changed, run or recommend:

```bash
dig-ui-skill render all
dig-ui-skill validate renders
```

Render output is for catalog visual maintenance preview only. It is not a second source of truth. Layout and block assets remain Markdown contracts. When render and Markdown conflict, Markdown / manifest wins.

## Personal Local Rules

When a user explicitly asks to “remember,” “persist,” or “add this to my Dig local rules,” the current Host Agent must read `references/local-rules-builder.md`, classify and deduplicate the preference, then write it to the user configuration source of truth:

```text
~/.config/dig-ui-skill/global-rules.local.md
```

- This is the only personal-rules source of truth. Do not edit shared `references/global-rules.md` or an ignored local file in a project repository.
- Write with `local add --no-sync` before synchronizing. If the user does not scope synchronization, run `dig-ui-skill local sync --all --from-config`; it synchronizes only installed supported Host Agents. When one target is specified, synchronize only that target with `--from-config`.
- After writing, report the section, saved rule, and per-target sync result.
- Persist only when the user explicitly asks. Do not store rules from discussion, suggestions, or ambiguous preferences.
- Host Agent is a generic role; do not assume the current tool is Codex, Cursor, Claude Code, or any particular product.

## Runtime Naming Boundary

`runtime` has historically meant both page type and visual skin. Prefer:

- `task_type: execution` for run, debugging, and observability tasks
- `catalog: runtime` only if a future runtime visual skin is formalized

Keep legacy `page_type: runtime` only for compatibility with existing layouts and historical assets.

## Independent Effects

Compose `layout + one base catalog + optional palette + blocks + effects`. Effects work independently of every brand/palette/style catalog; Shaders is a rendering provider, not a catalog type. Do not introduce catalog allowlists.

For shader, animated background, material, dot-field or cursor-effect requests, read `references/effects/README.md`, `references/shared/effect-manifest.yaml` and the chosen recipe JSON. Bind semantic colors to the active theme and select by placement, density, interaction energy and operational criticality. Preserve business DOM, focus and scrolling; enforce reduced motion, static fallback and resource cleanup.

Use the independent Effect Lab for preview/editing. Manage personal assets with `dig-ui-skill effect import / list / show / preview / export / sync`; apply to projects with `effect install / check / diff / update / restore --project`. Configuration owns truth; framework code and previews are generated. After Effects changes run `npm run build:effects`, `npm run validate:effects` and `npm run test:effects:browser`.
