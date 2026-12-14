# VCCF / Help Me Understand — repository boundary
VCCF research and Help Me Understand implementation are separate build and release units. The research repository must work without the SUT source checkout. A shared historical ancestor is retained only for provenance; do not merge branches or sync implementation files across the repositories.

| Boundary | VCCF | HMI |
|---|---|---|
| Source | current research repo tubban1/world2-visual (research main only) | tubban1/help-me-understand |
| Site | vccf.world2.co / separate vccf project | help-me-understand.world2.co |
| Dependencies | independent lockfile and research tests | independent product lockfile and product tests |
| Data | synthetic evidence archives and independent protocols | product-owned works and consented telemetry |
| Release | independent research revision | independent product commit |
| Exchange | versioned public test specs, portable work, evidence reports; no code import | versioned adapter and HTTP/MCP SUT boundary |

## Verified deployment identity and legacy retirement plan (2026-12-14)
The product project still has verified aliases visual.world2.co and help-me-understand.world2.co on the same DNS target; VCCF has a distinct project and target. Existing product authentication validates exact Vercel project name and project ID, and the Worker JWKS fallback uses the legacy domain. The old domain is NOT an independent obsolete server. Do not delete it while the product relies on it.

Recommended final state: retain research Git history, rename research repository to vccf as a separate migration if settings and deployment link are verified; never rewrite history simply to create separation. Product should have one canonical identity and current resource URI. Inventory published old/new plugin configuration and persisted work URLs. Stage a new HMI-only identity and coordinate Worker/OIDC/store migration with an authenticated production read/write test, domain validation, tool/resource discovery and review. Only then retire the old listing, legacy alias and historical URI compatibility. Do not silently drop user works or loosen OIDC to trust all projects. Avoid keeping duplicate product engines.

The published app-management tools do not establish the old listing identity or provide verified unpublish status in this checkpoint. No listing, legacy domain, Worker or storage has been removed.
