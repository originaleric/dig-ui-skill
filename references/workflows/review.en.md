# Review Workflow

1. Apply the skill's rule precedence when reading relevant global rules, local rules, and local extensions. Identify the pages, regions, and states the user asked to review.
2. Inspect the rendered UI first when it can run, then locate issues in the relevant source or assets. If it cannot run, use readable code or the user's screenshots and state what was covered and what still needs verification.
3. Reuse the existing Dig Read and identify the layout, catalog, and blocks from the page evidence. Check [Anti-Tells](../anti-tells.md) first, then apply the available [Preflight](../preflight.md) checks and relevant render validation within scope.
4. Report findings by severity. For each, give the exact location (file, asset, or UI region and state), observable behavior, user impact, and a verifiable acceptance criterion. Severity describes user impact. The affected structure and interactions determine the scope of a fix.
5. Report the review conclusion and what was checked. If an authorized change is still pending and any conditions the user set are met, pass the goal, scope, and any findings to [Redesign](redesign.md), even when the review has no findings. Otherwise, end with the review result.
