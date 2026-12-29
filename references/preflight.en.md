# Dig Pre-Flight Check

Apply the checks within the scope of the current generation, redesign, or review deliverable. In a review, record any unmet checks in the findings.

## Required Checks

- Dig Read is stated when the task involves page generation or review.
- Layout and catalog choices are explicit.
- Catalog defaulting is explained when the user did not choose one.
- Dials are stated when the task is broad enough to require judgment.
- Only one base catalog is used per page or coherent component group.
- Required layout slots are implemented.
- Supporting copy adds information, resolves ambiguity, or explains consequences; redundant descriptions and empty slot spacing are removed while necessary labels, accessible names, errors, and risk explanations remain intact.
- Relevant blocks are selected instead of inventing local structures.
- Loading, empty, error, disabled, focus-visible, and mobile states are covered.
- Execution pages are not turned into marketing pages.
- Tables, feeds, and cards are not mixed for one business list.
- Dark and light modes use tokens instead of hard-coded colors.
- Destructive actions have confirmation or a clear recovery path.

## Render Checks

- Catalog render passes visual review.
- Layout recipes pass manual structural review against QA Notes.
- Block contracts cover required slots, states, responsive rules, and accessibility.
- Catalog render output is fresh relative to Markdown and catalog tokens.

## Existing Page Redesign — Conditional Checks

- For a redesign with a material visual change on a runnable page, capture before-and-after screenshots. Keep conditions unrelated to the change goal consistent, such as viewport, theme, language, representative data, and interaction state. For a local edit, the relevant region is enough. Check the authorized change goals and any relevant findings, and record what was verified and what is still open.
- If a change to the theme, language, or another state is itself an acceptance goal, follow the actual user path and record the before and after results and the expected difference. For example, when changing the default theme, load each version for the first time with the same system preference and no saved theme preference, and record the theme each version actually applies.
- Check affected keyboard interactions, responsive layouts, and interaction states on the actual page. If the page cannot run or a comparable before screenshot is missing, use readable code or the user's screenshots where they provide evidence and state the specific gaps.

## Marketing / Landing Page — Conditional Checks

For marketing deliverables, use [Marketing](workflows/marketing.md) and the [Landing Page module](workflows/marketing/landing-page.md) when applicable. Apply checks to the current deliverable rather than requiring a complete site for copy, review, or section work.

- Goal, audience, content depth, CTA hierarchy, and proof match; no fabricated customers, metrics, comparisons, prices, or terms. Known upstream promises align on landing pages; homepage branches retain appropriate entries.
- Runnable work exercises actual CTA destinations, required form validation, submitting, success, failure, and recovery. Demonstrations identify missing integration and do not claim a save/send.
- Public-site integration checks metadata, sharing, favicon, 404/return paths, and real legal links within scope. Indexing follows purpose and existing strategy, not ad traffic alone; no default FAQ schema.
- Reuse shared theme, language, responsive, and accessibility checks. Catalog suitability remains; effects are optional. Report actual checks and gaps without claiming publication or conversion improvement.
