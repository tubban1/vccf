# VCCF M0 — Register of questions to be validated
## 待验证问题清单

**Version:** m0.1 · **Date:** 2026-12-14
**Rule:** an item is closed only with the evidence type named in "Resolved by"; AI reasoning alone never closes an item marked HUMAN or DATA.
Resolved by: **DATA** = experiment/pilot data; **HUMAN** = qualified human review/judgement; **LIT** = full-text literature check; **GOV** = governance decision; **ENG** = engineering feasibility check.
Blocking: the earliest milestone that cannot complete until the item is closed.

中文说明：每个问题只有通过“Resolved by”指定的证据类型才能关闭；标注 HUMAN 或 DATA 的问题不能仅凭 AI 推理关闭。

## C — Constructs

| ID | Question | Why it matters | Resolved by | Blocking |
|---|---|---|---|---|
| OQ-C01 | Are the six domains (U, D, R, S, P, I) and the seven-layer model accepted by independent methods and design reviewers? | Everything downstream depends on them | HUMAN | M0 |
| OQ-C02 | Is D3 art direction a necessary condition for excellence (T4) or only enhancing? | Determines whether excellence claims require D3 evidence | DATA (Study 3) + HUMAN | M2 |
| OQ-C03 | How is encoding effectiveness (D1) judged for non-quantitative conceptual diagrams? | D1 has no external standard there | HUMAN (expert protocol) → DATA | M1 |
| OQ-C04 | Should "restraint" (INT-4) be operationalized by element-function annotation, and how is functional embellishment distinguished from clutter? | Risk of encoding a minimalist bias contrary to evidence on embellishment | HUMAN + LIT | M1 |
| OQ-C05 | Can an importance/saliency model be validated on EVA to replace human annotation for D4 and P2? | Cost and reproducibility of D4/P2 scoring | DATA | M2 |
| OQ-C06 | Are P2 facets (composition, hierarchy, spatial relations) one construct or three? | Merge/split decision | DATA (G-study / factor model) | M2 |
| OQ-C07 | Are R1 and R2 empirically distinct? | Possible merge | DATA | M2 |
| OQ-C08 | Is the P/I domain "practically necessary" for competitive systems even if logically optional? | Tier labels and engineering guidance | DATA (Study 2) | M2 |
| OQ-C09 | Do any important capabilities remain missing (e.g. humour/tone, cultural symbol use, data storytelling ethics)? | Content validity | HUMAN | M0 |
| OQ-C10 | Is EVA the right scope boundary, or should data-journalism graphics and scientific figures be separate strata? | External validity and item sampling | HUMAN | M0 |

## M — Measurement

| ID | Question | Why it matters | Resolved by | Blocking |
|---|---|---|---|---|
| OQ-M01 | What minimum reliability (ICC/α) makes an expert endpoint usable as primary? | H0 decision rule | HUMAN (methods) + DATA | M1 |
| OQ-M02 | Are the v0.2 behavioural anchors (e.g. "main point identifiable within 30 s") observable and calibratable? | Rubric validity | DATA (calibration study) + HUMAN | M1 |
| OQ-M03 | Does the fixed realizer reach acceptable fidelity, and should it be human or automated? | Validity of all X-mode results | ENG + DATA | M1 |
| OQ-M04 | Do injected defects and naturally occurring defects yield the same P5 rankings? | Ecological validity of P5 | DATA | M2 |
| OQ-M05 | What tolerance values (bbox IoU, path deviation, latency budgets) are defensible? | Oracle thresholds | DATA (distribution) + HUMAN (perceptual relevance) | M1 |
| OQ-M06 | How large is the complexity bias (H5) in the expert panel? | Correction needed in aesthetic endpoints | DATA | M2 |
| OQ-M07 | Is measurement invariant across EN and ZH rater groups? | Pooling across cultures | DATA | M2 |
| OQ-M08 | Can any model-as-judge reach human-level agreement without self-preference on EVA pairs? | Cost of scaling evaluation | DATA (HR-14) | M2 |
| OQ-M09 | How should non-reachable states in large interactive state spaces be sampled for R4? | Oracle coverage | ENG + HUMAN (methods) | M1 |

## P — Pilot and experiments

| ID | Question | Why it matters | Resolved by | Blocking |
|---|---|---|---|---|
| OQ-P01 | Can ≥ 16 usable configurations be assembled with matched budgets across ≥ 2 vendors? | Effective sample for H1 | ENG | M1 |
| OQ-P02 | Can U2, U3, U4, D4, D7, D8 annotations reach adequate agreement on a small set before inclusion? | Deferred capabilities | DATA (small annotation study) | M1 (P-2) |
| OQ-P03 | Does any external creation system (including the reference implementation) expose an interface for budget matching and elicited outputs? | Feasibility of P-D and Study 1 D-match | ENG (adapter check, no product change by VCCF) | M1 |
| OQ-P04 | What range of T1 scores do the candidate configurations produce (ceiling risk)? | RANGE-PROBLEM outcome | DATA (dry run on dev items) | M1 |
| OQ-P05 | What H4 band (correlation of aesthetics and comprehension) is substantively meaningful? | Pre-registration of H4 | HUMAN (methods + domain) | M2 |
| OQ-P06 | Which prompt text counts as "the product's design guidance" for the C+P arm, and who extracts it? | H2 structural claim | GOV + HUMAN | M2 |
| OQ-P07 | Ethics: is review needed for expert-rater studies at the hosting institution/jurisdiction? | P-1 start | GOV | M1 |

## L — Literature

| ID | Question | Why it matters | Resolved by | Blocking |
|---|---|---|---|---|
| OQ-L01 | Full-text verification of R01, R03–R08, R10–R12 for the claims VCCF uses | Normative use | LIT (human) | M0 |
| OQ-L02 | Verify generalizability-theory references before citing | §6.6 method support | LIT | M1 |
| OQ-L03 | Confirm venue/year of Sainz et al. (contamination) | Citation accuracy | LIT | M0 |
| OQ-L04 | Identify and verify authoritative CJK line-breaking and layout requirement sources for D5/P4 oracles | External-standard thresholds | LIT + HUMAN (CJK typographer) | M1 |
| OQ-L05 | Systematic search (not convenience sampling) for evaluation of explanatory animation and explorables | Novelty claim of VCCF | LIT | M0 |
| OQ-L06 | Peer-review status of VisJudge-Bench, GraphicBench, DesignProbe, SVGenius at time of citation | Evidence grading | LIT | M1 |

## G — Governance

| ID | Question | Why it matters | Resolved by | Blocking |
|---|---|---|---|---|
| OQ-G01 | Who are the custodian and evaluation lead, and are they independent of all SUTs? | Independence label | GOV | M0 |
| OQ-G02 | Licences for spec, code, benchmark data and calibration materials | Publication | GOV (rights review) | M1 |
| OQ-G03 | Where are pre-registrations hosted (public registry vs repository with timestamped commits)? | Credibility of pre-registration | GOV | M0 |
| OQ-G04 | How are raters compensated and their data protected? | Ethics, recruitment | GOV | M1 |
| OQ-G05 | Is the research repository name (`world2-visual`) and shared ancestry with the product a perceived-independence issue worth fixing? | External perception | GOV | M2 |

中文摘要：按构念、测量、先导实验、文献、治理五类列出 37 个待验证问题，每项注明重要性、关闭所需证据类型（数据、人类评审、文献全文、治理决定、工程可行性）及最早阻塞的里程碑。M0 阻塞项包括：构念体系的人类评审、范围边界、遗漏能力、文献全文核验与系统检索、托管人与评估负责人任命、预注册托管方式。
