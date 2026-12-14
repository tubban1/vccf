# Independent review and pre-registration record
Status: DRAFT / NOT REGISTERED / NO HUMAN SIGN-OFF

## Required independent reviews
Methods reviewer: name and affiliation pending; no SUT development role.
Information-design reviewer: name and affiliation pending; no SUT development role.
Evaluation lead: pending. Holdout custodian: pending. Declare conflicts, compensation, relevant expertise, and recusal decisions. AI reviewers are drafting assistants, not signatories.

Review checklist: H0 reliability and invalidation; H1 within-model and specificity design; H2 prompt transplant and budget matching; H3 selection control; H4 separate audience outcomes; H5 complexity control; H6 library availability intervention; construct overlap; item/threshold provenance; missingness; privacy and asset rights; statistical unit and power; blind rating; independent holdout custody.

Record each finding with ID, severity, evidence, proposed correction, reviewer decision and date. Resolve P0 findings or explicitly block the corresponding study. Do not mark M0 closed by repository merge.

## Registration checklist
Freeze commit hashes of framework, assessment, runner, item bank, SUTs, host versions, prompts, pipeline definitions, budget units and matching tolerance, primary outcomes, exclusions, stopping and failure rules, randomization seed and analysis code. Public development examples are excluded from holdout. Custodian separately seals and fingerprints private test material; only hash/metadata is public. Establish consent/ethics and data retention before human-subject data collection.

Registration service/record URL: pending. UTC timestamp: pending. Signatures: pending.
No prospective registration is claimed by this draft. Do not backdate. Engineering smoke tests may run on disclosed synthetic fixtures but are not formal study observations.

## M1 / M2 gates
M1: item banks with controls, independent labels where needed, measurement adequacy (H0), repeated blinded results with uncertainty. M2: matched multi-model attribution, prompt-transplant comparison, independently implemented generic loop, verified ablations and prediction on held-out configurations/tasks. Product upgrades require evidence tied to a concrete failure, an isolated intervention, a frozen comparison baseline, and a no-regression test. No overall aesthetic score or conformance claim.
