# Dig Anti-Tells

Dig anti-tells are recurring AI-generated UI patterns that should be filtered out before delivery.

## Global Anti-Tells

- Do not use generic purple-blue AI SaaS gradients as a substitute for product hierarchy.
- Do not place every section inside a large card.
- Do not add an eyebrow label to every section.
- Do not mechanically add subtitles, descriptions, or helper text to every heading, setting, or dialog; use the global UI copy rules to remove copy that adds no information.
- Do not mix table, card, and feed patterns for the same business list.
- Do not switch dark and light surfaces randomly mid-page.
- Do not use glow as a substitute for clear status, severity, focus, or hierarchy.

## Execution / Runtime Anti-Tells

- Do not turn execution pages into marketing heroes.
- Do not use decorative fake terminals when a real log stream or state table is needed.
- Do not hide retry, cancel, copy, or export actions away from the run context.
- Do not wrap every log row or timeline step in an oversized card.
- Do not dilute JSON, trace, or log data with decorative containers.

## Dashboard Anti-Tells

- Do not make operational dashboards overly spacious when users need scanning density.
- Do not turn unrelated metrics into identical cards without hierarchy.
- Do not use marketing copy where labels, state, and actions are needed.
- If a change reads only `+12%` and the comparison is unclear, name the period or baseline supported by the data. If the basis is unavailable, flag the claim for verification or omit the unsupported change.
- If comparable amounts use inconsistent decimal places or display precision, confirm the business rules first, then format comparable values consistently.

## Component Anti-Tells

- Do not create one-off inputs, buttons, badges, or row styles for the same semantic role.
- Do not skip disabled, loading, error, focus-visible, or mobile states.
- Do not use text-only controls where a standard icon button is clearer.
- If equivalent rows differ in height, indent, or icon alignment at the same density, check for local styling drift and align them with existing components and spacing tokens.

## Marketing Anti-Tells

Apply [Marketing](workflows/marketing.md) and, for landing pages, its [module](workflows/marketing/landing-page.md) within the current scope. Reject fabricated proof or policies, fixed FAQ/tagline filler, same-weight competing actions on focused pages, and sample data presented as real outcomes. Do not impose single-goal restrictions on homepages or turn local edits into full marketing intake. Visual choices remain with the chosen catalog.
