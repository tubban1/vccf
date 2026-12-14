# Repository separation — migration record

- Research: `tubban1/world2-visual`; research-only tree, retaining the historical Git ancestry. VCCF v0.2 is a proposal and independent human review and pilot data remain necessary.
- Product: `tubban1/help-me-understand`. Main baseline `927b4defaeffc0889a00eea1950f1b85e6d88b01`; migration commit `b4eccc6b5756c253ccf82c622b6f8bdbe001ed0e`.
- Existing production hosting project identity preserved to retain exact OIDC trust for encrypted works and research-storage interfaces. Git association now points to `tubban1/help-me-understand`. Production build from migration commit READY; both `visual.world2.co/mcp` and `help-me-understand.world2.co/mcp` returned the same four-tool inventory. This is a migration smoke test, not visual-quality or full storage acceptance.
- Research site: `https://vccf.world2.co/`, separate deployment project and DNS. Main branch is the intended production source for this research site.
- Original v0.1 documents are unchanged; Claude review, v0.2 proposal and 48-ID mapping retained separately. No certification claim.
- Local historical product worktrees and untracked files must be preserved. The new product main contains the previous remote production main history, not uncommitted work from other worktrees. License and contributor permissions unchanged.
