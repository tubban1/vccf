# Repository separation — staged migration

- Research: existing `tubban1/world2-visual`, branch `research/vccf-separation` contains only the research draft, review protocol and static research site. Existing main and history are preserved until product cutover.
- Product: intended `tubban1/help-me-understand`, baseline `927b4defaeffc0889a00eea1950f1b85e6d88b01`. Copy Git history and code, independently verify install, test, build and live MCP operations before changing production Git connection. Preserve local untracked work.
- Preserve existing Vercel project ID `prj_jnO8yCdAXidbhEApyjn7DidqJI4x` for product continuity. Retain `visual.world2.co/mcp` and verify the added product alias `help-me-understand.world2.co`. Do not redirect MCP POST requests to the research site.
- Research project: intended Vercel `vccf` with root `vccf-site`, served at `vccf.world2.co`. Before cutover, build from the research branch only. Afterwards set its production branch to research main and remove the temporary branch guard.
- Claude review deliverables: `VCCF-v0.1-independent-review.md`, `VCCF-v0.2-proposed.md`, `vccf-capability-mapping.yaml`. Do not modify original review inputs or product code during research review.
- No destructive main-branch changes, history rewriting, permission escalation, or license selection. Production cutover requires verified independent product GitHub repository and deployment, environment parity, browser/MCP smoke tests, and rollback readiness.

This branch is a staging milestone, not a declaration that the migration is finished.
