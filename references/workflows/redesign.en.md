# Redesign Workflow

1. Preserve the user's goal and product context. Within the authorized scope, reuse relevant [Review](review.md) findings and the existing Dig Read, or follow the review's diagnostic steps to inspect the current page.
2. Choose the approach based on the authorized goal, its scope, and the relevant diagnosis. Report out-of-scope findings for the user's consideration.

   | Situation | Action |
   | --- | --- |
   | All authorized change goals are met | Report the conclusion and stop. |
   | A local issue or an explicitly requested local edit | Work within the existing layout, catalog, and components. For example, fix inconsistent filter-bar spacing with the existing controls and spacing tokens. |
   | A page-wide visual change | Apply the catalog, token, or styling changes the goal calls for and reuse the existing layout, content, and interactions. |
   | A structural issue or an explicitly requested structural change | Explain which grouping, reading order, or interaction path is affected and adjust the relevant structure. If a different layout is needed, select the layout that best fits the user's goal before styling. |

3. Use [Preflight](../preflight.md) to determine whether to capture a screenshot before editing. When content or information hierarchy needs to change, settle those changes before addressing components, styling, and motion. For a whole-page redesign, note the visual emphasis in [Dig Read](../dig-read.md) when useful. Use one base catalog and its tokens, and favor existing blocks for repeated controls and product modules.
4. Before delivery, apply the relevant [Anti-Tells](../anti-tells.md) and [Preflight](../preflight.md) checks to verify the change goals, relevant findings, responsive behavior, and states.
