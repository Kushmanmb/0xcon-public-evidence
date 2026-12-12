OPEN PROOF • AI Agents Platform • v1 • 12 December 2026

# Verification record

## Current read-only documentation checks — 12 December 2026

Method: authenticated GitHub connector file retrieval at an exact commit, not shell commands. No application or upstream verifier executed.

- Repository: Artem7898/ai-agents-platform
- Ref: `43c97c597570b17207f019717c791dddec3b1b31`
- Path: `docs/evidence/recovery-audit/README.md`
- Observed: successful UTF-8 retrieval; Git blob SHA `d621c7a644660ef98dbdf4f1d7d7443dc20a29d8`; tested application reference `cc7365da400732ba22be6998a9b14d29f9b03567`; project-published manifest digest `8d2331a30c26f2099e121eb4c8421c09046529650d65b2401f0bdcd7c72248e2`. [Source](https://github.com/Artem7898/ai-agents-platform/blob/43c97c597570b17207f019717c791dddec3b1b31/docs/evidence/recovery-audit/README.md)
- Path: `docs/evidence/recovery-audit/bundle/manifest.json`
- Observed: successful UTF-8 retrieval; Git blob SHA `f06876a6f47a363f043ac0f662690953ceb24e46`; schema version 1; nine declared file entries. [Source](https://github.com/Artem7898/ai-agents-platform/blob/43c97c597570b17207f019717c791dddec3b1b31/docs/evidence/recovery-audit/bundle/manifest.json)

Acceptance criterion: exact pinned file is retrievable and contains the specified documentation fields. Both retrieval checks passed. Those retrieval checks alone did not validate bytes or semantics. Subsequent independent byte checks are recorded below. No full schema or semantic validation was performed. Git blob identifiers are connector-returned metadata.

## Earlier historical review — 7–8 December 2026

Internal historical summaries report five SHA-256 comparisons matched, lineage examined, and JUnit counts of 1,291 tests including 198 side-effect tests. Five referenced individual scenario records were unavailable to the earlier review. The original commands, expected/observed comparisons and raw outputs for the earlier 5/5 checks have not been recovered. The five missing scenario path/hash references have since been retrieved separately; original bytes remain unrecovered. No reconstruction is labeled original.

## Release integrity

SHA256SUMS.txt records SHA-256 hashes of the eight other release documents. These hashes protect this release’s bytes only; they are not checksums of upstream evidence and do not establish external attestation.

## Historical reference retrieval — 12 December 2026

Read-only GitHub connector fetch at `e1c614d54b2699700d577142b75bcef866b51c60`, path `docs/evidence/side-effects/crash-proof.json`; observed Git blob SHA `e1fdd6dd184ca3f299b41f083addad60ff9cc183`. The document identifies application `0ab6edc44ff147621e746859e8dfc9e518420ac8` and includes the following five artifact references. These are producer-published expected digests, not newly observed hashes of original artifacts. Retrieval and identification: PASS; original byte comparison: NOT TESTED.

Source: https://github.com/Artem7898/ai-agents-platform/blob/e1c614d54b2699700d577142b75bcef866b51c60/docs/evidence/side-effects/crash-proof.json

| Historical path | Expected SHA-256 |
|---|---|
| `test_authoritative_non_accepta0/non-acceptance-retry-evidence.json` | `58d9b3aef3b331c02fc4a7ac442e9091e9ffd7e0198fcacfeda3288d34771f5e` |
| `test_delayed_provider_lookup_n0/delayed-provider-evidence.json` | `67a77c020e54d313289a540b4d616c43ac09e558bf4a80baeb29c13c77e92ae1` |
| `test_delayed_provider_lookup_n1/delayed-provider-evidence.json` | `772a4e3488ff33804bb647d03db55e88fc4a12b214d4a1a39d648aec7809b7bf` |
| `test_independent_provider_nega0/negative-control-evidence.json` | `3e18c5cca11f5dde1327a4aa3fb147104f30652475763e606755514b33bd3113` |
| `test_provider_accepted_then_si0/side-effects-crash-evidence.json` | `5a28c9614e5700954295fd4924562ac815866e85c3063a1ac9edc0bb1cfa38b0` |

## Independent byte-level verification — 12 December 2026

Execution method (actual): GitHub connector `fetch_file` for repository `Artem7898/ai-agents-platform`, exact ref `43c97c597570b17207f019717c791dddec3b1b31`, `encoding=base64`, path `docs/evidence/recovery-audit/bundle/` plus the entry below. No line-range or text normalization applied. Base64 whitespace removed, decoded into Uint8Array, then hashed using an independent JavaScript SHA-256 implementation (standard 64-round SHA-256, big-endian padding and words) in an isolated tool runtime. The implementation passed known-answer checks for empty input and ASCII `abc` (2/2). The manifest was parsed after its digest matched the expected README commitment. All nine named entries were independently fetched and compared to their corresponding manifest digests. The table preserves the actual observed digest values returned by this run. Git blob SHAs are separate identifiers, not SHA-256 evidence commitments.

| File | Bytes | Expected SHA-256 | Observed SHA-256 | Result |
|---|---:|---|---|---|
| `manifest.json` | 948 | `8d2331a30c26f2099e121eb4c8421c09046529650d65b2401f0bdcd7c72248e2` | `8d2331a30c26f2099e121eb4c8421c09046529650d65b2401f0bdcd7c72248e2` | PASS |
| `cases/scenario-1.json` | 6218 | `558c34c0223d252d86c52bb34453f594742ae950987594d343b1ebfd1ed57de6` | `558c34c0223d252d86c52bb34453f594742ae950987594d343b1ebfd1ed57de6` | PASS |
| `cases/scenario-2.json` | 6950 | `bbc1c046eb3dcd1676fb43e952ee46367dedca7291fa0c9eeae96c07cef53b6f` | `bbc1c046eb3dcd1676fb43e952ee46367dedca7291fa0c9eeae96c07cef53b6f` | PASS |
| `cases/scenario-3.json` | 6954 | `a6747ae1d19af6d83eb027536c2d06c8f41d16a28554331525c9ab85c7611867` | `a6747ae1d19af6d83eb027536c2d06c8f41d16a28554331525c9ab85c7611867` | PASS |
| `cases/scenario-4.json` | 1264 | `002d6ca1081b7f91a1a1636d3433b933a26caa7ead64ccb6cb01156f889c93b6` | `002d6ca1081b7f91a1a1636d3433b933a26caa7ead64ccb6cb01156f889c93b6` | PASS |
| `cases/scenario-5.json` | 5835 | `cadd3c16656390abcc011097de95f74b7c11010076d42054d316fd5365a3aa96` | `cadd3c16656390abcc011097de95f74b7c11010076d42054d316fd5365a3aa96` | PASS |
| `logs/killed-worker.log` | 29 | `b443a85eabe428a069d4ddc1359ead2c773625b5f60405920097dd6ad3ff38a7` | `b443a85eabe428a069d4ddc1359ead2c773625b5f60405920097dd6ad3ff38a7` | PASS |
| `provenance.json` | 455 | `ca11350bd068532498395ba88f8f88c81d657f6f7bc6d0921befa15426fd135f` | `ca11350bd068532498395ba88f8f88c81d657f6f7bc6d0921befa15426fd135f` | PASS |
| `pytest-results.xml` | 1046 | `2c492d058925f837e3c16827e4188f123d724db200f582d97cc703a6fbd72b03` | `2c492d058925f837e3c16827e4188f123d724db200f582d97cc703a6fbd72b03` | PASS |
| `run.json` | 960 | `6bf042c540baf6fb7be58f19996a226a25e3b2a71e613c09a057b9713dbec070` | `6bf042c540baf6fb7be58f19996a226a25e3b2a71e613c09a057b9713dbec070` | PASS |

Total: 10/10 SHA-256 comparisons matched (one manifest and nine files).

### Independent digest-only negative control

Copied the decoded bytes of `cases/scenario-1.json` in memory. XORed byte at offset 0 with `0x01`; recomputed SHA-256. Expected original digest: `558c34c0223d252d86c52bb34453f594742ae950987594d343b1ebfd1ed57de6`. Observed altered digest: `7b48a7358cde232a84db2c307e0ef71231e1defcae42c7a6014336889321619b`. Comparison rejected the altered bytes, and recomputing the unchanged original reproduced the initial digest. PASS. No upstream bytes changed. This tests the independent digest comparison, not the upstream verifier's rejection behavior.

### Upstream verifier execution — NOT TESTED

A local raw-download attempt using `curl -L --max-time 8` against the pinned raw manifest URL failed with DNS error (curl exit 6). Connector byte retrieval succeeded, but the upstream Python verifier and complete bundle were not staged and executed together in the local environment. No claim of semantic validation or upstream verifier tamper rejection is made. Future authorized review may execute the pinned existing verifier in an isolated environment; the producer documents the invocation in its README. It is not recorded as executed here.

### Reproducibility note

The byte-level results can be independently reproduced from the pinned upstream files by computing standard SHA-256 over the unmodified file bytes and comparing against the expected values above (for example, `sha256sum manifest.json` from the bundle directory). This example command was not run against the upstream files in this session; the actual method was the connector/JavaScript procedure described above. No raw upstream files are included in this review archive.
