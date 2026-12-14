# VCCF / Help Me Understand separation

Status: staged migration, pending independent review and production cutover.

- `tubban1/world2-visual` becomes the independent VCCF research project; retain its history. The two v0.1 inputs are immutable review inputs, not an approved standard.
- `tubban1/help-me-understand` is the intended independent reference implementation; seed from product commit `927b4defaeffc0889a00eea1950f1b85e6d88b01` and preserve history. Never overwrite local untracked work.
- Existing production `https://visual.world2.co/mcp` must remain operational for installed clients until the product deployment and endpoint compatibility are verified. Do not redirect MCP POST requests to a research site. Proposed separate research domain: `vccf.world2.co`. Proposed product alias: `help-me-understand.world2.co`.
- Review outputs belong to VCCF, not the product. Keep licenses unresolved until rights review. No product conformance claim before independent evaluation.
- Gate removal of product code from VCCF main on independent repository, verified build, deployment configuration, domain/endpoint smoke tests and rollback readiness.
