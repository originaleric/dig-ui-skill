# Dig Read And Dials

Dig Read is the short design inference an agent writes before selecting a layout, catalog, and blocks. It turns a user request into an executable UI context.

For whole-page marketing work, first frame the goal through [Marketing](workflows/marketing.md); landing-page work also uses the [module](workflows/marketing/landing-page.md). Reuse existing context for local edits. Keep this format and the four dials; add a brief primary-action/evidence note only when useful.

## Format

```text
Dig Read:
<task type> page for <target user / job>;
using <layout> layout + <catalog> catalog;
blocks: <primary blocks or "none yet">.

INFORMATION_DENSITY: <1-10>
BRAND_EXPRESSIVENESS: <1-10>
INTERACTION_ENERGY: <1-10>
OPERATIONAL_CRITICALITY: <1-10>
```

For a whole-page redesign, add one sentence after Dig Read when it helps guide the design. State what the user should notice first and which task it supports. For example, draw attention to failed jobs awaiting recovery in an operations dashboard or show a real product output in a marketing hero. Reuse this decision if the task context already establishes it.

## Dial Meanings

### INFORMATION_DENSITY

- `1-3`: spacious, brand-led, empty-state, or marketing surfaces.
- `4-6`: ordinary product pages with balanced scanning and whitespace.
- `7-10`: dashboards, tables, logs, run details, inspectors, and dense workspaces.

### BRAND_EXPRESSIVENESS

- `1-3`: quiet operational UI where task clarity wins.
- `4-6`: recognizable Dig product feel without decorative dominance.
- `7-10`: stronger launch, onboarding, marketing, or brand moments.

### INTERACTION_ENERGY

- `1-3`: static controls with basic hover, focus, and active states.
- `4-6`: normal product feedback and clear state changes.
- `7-10`: live status, streaming logs, progress, step transitions, and runtime feedback.

### OPERATIONAL_CRITICALITY

- `1-3`: informational or exploratory surfaces.
- `4-6`: ordinary work pages with reversible actions.
- `7-10`: billing, deployment, permissions, destructive actions, debugging, failures, and recovery paths.

## Selection Rules

- Layout comes before catalog. Layout defines information structure; catalog defines visual language.
- User-specified catalog wins. If unspecified, use the layout `default_catalog` and `recommended_catalogs`.
- Use a brand catalog when the user names a brand, product, or established visual language. Use a palette catalog when the user asks for an overall color composition, mood, site palette, or color combination.
- If the user names both a Catalog and a Palette, record one base Catalog and an optional `palette`. Apply the dual-theme palette to the shared color roles and use the base Catalog for layout and component styling.
- Blocks are selected after layout because they fill slots and repeated module needs.
- Dials do not create a new style system. They tune spacing, density, state coverage, motion, and visual emphasis inside the chosen layout/catalog/block contract.
- For execution surfaces, prefer `task_type: execution`; treat `runtime` as a legacy page type or future catalog/skin only when the user clearly means visual language.

## Example

```text
Dig Read:
execution run detail page for engineers debugging an agent run;
using agent-run-detail layout + dig catalog;
blocks: run-status-header, step-timeline, runtime-log-stream.

INFORMATION_DENSITY: 8
BRAND_EXPRESSIVENESS: 4
INTERACTION_ENERGY: 7
OPERATIONAL_CRITICALITY: 9
```
