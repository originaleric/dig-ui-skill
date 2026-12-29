# Marketing Workflow

## Entry And Scope

Use this workflow to frame content before choosing structure and visual language when building, redesigning, or reviewing a product homepage, feature page, launch, public pricing page, or acquisition page. For a copy, component, or styling edit, apply only relevant guidance and reuse existing context.

- For landing page, landing-page, 落地页, 着陆页, or equivalent trial acquisition, waitlist, download, or event signup work, read the [Landing Page module](marketing/landing-page.md) as relevant. The user need not mention marketing.
- Ordinary homepages and feature pages use these shared rules without loading the landing-page module by default.
- Route by actual purpose and `task_type`; legacy `page_type: marketing` is insufficient. Ordinary authentication, 404, consoles, logs, settings, and integration management do not trigger the full workflow.
- Public pricing may use this workflow; signed-in subscription management and upgrade dialogs retain commerce/billing semantics, constraints, and states.
- Combine review, redesign, and image-reference workflows through one context assessment and [Dig Read](../dig-read.md). Use [Review](review.md) for the conclusion and the decision to proceed with authorized edits. Preserve finalized copy and implementation-only scope, and identify material conflicts specifically.
- Continue within the existing authorization without adding universal outline approvals. Respect user-requested stages. A strategy or copy request does not authorize full-site implementation, deployment, or publication.

## Understand The Goal

Read supplied input, project facts, existing copy/pages, and available assets before deciding:

| Dimension | What to establish |
| --- | --- |
| Audience and offer | Who visits, their problem, and what the product actually provides |
| Primary action | Trial, demo, purchase, download, subscription, or a reasonable homepage entry hierarchy |
| Visit context | Source, prior knowledge, upstream promise; never claim to have read unavailable material |
| Objections | Integration, cost, credibility, migration, or other decision barriers; inference is not user research |
| Facts and assets | Capabilities, screenshots, demos, cases, metrics, customers, prices, and actual terms |
| Constraints | Chosen catalog, language, themes, stack, and current deliverable |

Separate facts, design assumptions, and blocking unknowns. Batch questions only for material choices that cannot be inferred, and continue independent work. State low-risk design assumptions and proceed; never assume capabilities, prices, endorsements, refunds, or free terms.

Complete this assessment before asset selection, then summarize through the existing Dig Read and four dials. Add a brief action/evidence note when useful; introduce no new fields, dials, state files, or duplicate intake.

## Content And Structure

| Intent | Structural decision |
| --- | --- |
| Focused landing page | Use the module to choose short or long form around the primary conversion path |
| Homepage | Positioning, key value, necessary proof, and clear multiple entries with appropriate navigation |
| Feature/use-case page | Relevant problem, actual mechanism/screenshots, benefits, and related action |
| Launch/brand narrative | Core claim, presentation, and necessary explanation; reading must not depend on animation |
| Public pricing/comparison | Selection criteria, differences, cost, limitations, actual terms, and actions |

Each section answers a visitor question. Lead with benefits without inventing quantified outcomes; subtitles add information. Mechanism, FAQ, proof, and closing CTA sections are conditional, with no fixed section/question counts or tagline reveal. Risk-reducing information must match actual policy.

Reuse existing layouts such as `marketing-hero`, `split-feature-showcase`, `comparison-section`, and `pricing-or-plan-grid`. A full page has one H1 and shared shell, topbar, footer, containers, and spacing; do not nest each skeleton as a complete page. Satisfy required slots within each actual instance. Choose another recipe or the existing extension mechanism when needed rather than silently removing required structure.

## CTA And Copy

- A focused page has one primary action, repeatable in different locations. Secondary demo, documentation, or detail links remain subordinate.
- Homepages can have multiple entries and pricing pages can have per-plan actions; do not apply single-goal restrictions universally.
- Express the action and result. “Learn more” remains appropriate for some secondary paths.
- For implementation, verify the actual route, anchor, form, download, or external link. Appearance or `href="#"` is insufficient.
- Follow global/local copy-clarity rules while preserving necessary labels, constraints, errors, and consequences.

## Claims And Evidence

Place proof beside its supported claim and be able to explain source and scope. A brief claim-to-material note is enough; no new evidence system is needed.

| Material | Rule | If unavailable |
| --- | --- | --- |
| Customer logos, quotes, names, roles | Use sourced materials with an appropriate basis for display | Never substitute plausible invented customers or names |
| Usage, efficiency, success metrics | Establish measurement, scope, and source; do not generalize examples | Describe known capabilities or list missing proof in delivery notes |
| Screenshots, mocks, demo data | Distinguish actual product from concept/demo | Label demonstrations; do not present them as production outcomes |
| Prices, trials, refunds, cancellation | Match current actual policy | Industry convention does not authorize a promise |
| Competitor comparison | Explain conditions, scope, and source | Unknown remains unknown; not found does not mean unsupported |

Skeleton companies, numbers, prices, and links are demonstrations: replace or omit them. Do not make invented numbers more plausible by changing their precision. Without real proof, omit optional proof slots and spacing or explain the real mechanism. Keep pending material mainly in delivery notes instead of exposing internal process on the page.

## Catalogs, Rules, And Effects

All existing brand, palette, style, custompalette, and customstyle entries remain candidates. Use one base catalog per page/coherent group and add no marketing allowlist. Default through layout recommendations and suitability; recommendations are not a domain admission list.

For styles, read [routing](../catalogs/styles/README.md) and the selected Use/Avoid boundaries. Explain tradeoffs when an explicit user choice conflicts; adapt within the goal rather than silently replacing it or deleting boundaries. Render archetypes do not dictate page layouts, and real block compatibility constraints remain. Report missing theme assets instead of borrowing another catalog's fixed background.

Preserve prompt/local/global priority and opt-out; skip global does not skip domain reasoning. Existing rules and catalogs own icons, fonts, themes, and controls. Effects are optional: follow [Effects](../effects/README.md) for dials, reduced motion, static fallback, and cleanup. Require no shader, floating navigation, text gradient, or scroll animation.

## Deliver And Check By Scope

Apply relevant shared [Preflight](../preflight.md) checks, then assess audience/goal fit, CTA hierarchy, supported claims, and absence of template filler.

- Analysis/copy/review: deliver actionable reasoning, requested copy, or evidenced findings; do not require implementation or a complete site.
- Prototype: identify working functionality, demonstration, and missing integration; do not claim leads were collected.
- Runnable page: exercise the primary path, required validation, submitting, success, failure, and retry; cover keyboard access, semantics, meaningful image alternatives, narrow screens, themes, and languages.
- Public-site integration: check title, description, sharing metadata, favicon, 404/return paths, and real privacy/terms links within scope. A section edit need not build a whole site or invent commercial/legal promises.
- Decide indexing from purpose, content, and site policy, not advertising traffic alone. Do not add FAQ schema by default. Use `dig-seo-geo` for search strategy/measurement when relevant and available; its absence does not block independent UI work or justify claiming it was invoked.

Report actual completion, verification, external prerequisites, and remaining gaps. Do not automatically publish, integrate analytics, or claim increased conversion.
