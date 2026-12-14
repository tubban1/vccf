# Public development calibration — 2026-12-14

Status: ENGINEERING ONLY. No formal model or human-subject experiment. The public calibration bank is not a sealed holdout or a validated item bank.

- Research revision: `6adc7c749f6e8fa0917a9445bc02dff1e8fbce34`.
- Repository renamed in place to `tubban1/vccf` (same repository ID 1490251141).
- [Independent calibration run](https://github.com/tubban1/vccf/actions/runs/49386803005), browser 158.0.8127.88.
- 120/120 expected verdicts matched, 60 clean and 60 fault injections, zero execution errors; six families × 20. All 240 indexed JSON/PNG artifacts independently SHA-256 verified from CI archive. P5 detects observable geometry proxies, not aesthetic judgment or screenshot-only perceptual understanding.
- [Evidence validator run](https://github.com/tubban1/vccf/actions/runs/49386802789): 15 synthetic integrity/mutation tests passed. Product fixture adapter: 10 tests passed.
- Product revision `588cd235a0e87f2d198a1b7cb94c2a002d5e6155`: four real fixture bundles / eight rendered PNGs passed VCCF evidence 0.2 integrity checks. Model provenance, billed cost and formal capability score are null. This is not independent semantic/pixel verification of every mark.
- Product full regression at that revision: 283/283 unit tests, 42/43 gates; host bridge test failed. Do not promote this historic report to an all-pass result. Later product revisions require separate evidence.
- Owner-held archive `engineering-evidence-02-20261214.tar.gz`, SHA-256 `d7c23a0822c87f833256dd54d23c6f27917e47fe45aa157d5bbdfce2933eaa13`. Contains prior failed regression, fixture evidence, CI calibration and browser-version mismatch gate; no live API experiment.

Next research gates: independent oracle annotations, actual model-arm orchestration, preregistered budgets and reviews, empirical reliability and validity. Historical exploratory host outputs remain exploratory.
