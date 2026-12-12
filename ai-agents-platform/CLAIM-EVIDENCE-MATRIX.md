OPEN PROOF • AI Agents Platform • v1 • 12 December 2026

# Claim-to-evidence matrix

PASS/FAIL require an independently executed check against defined criteria. INCONCLUSIVE means examined but insufficient to decide; NOT TESTED means the independent check was not performed. Developer-reported is a source label, not a verdict.

| Claim | Evidence source | Independent check / result |
|---|---|---|
| Pinned README resolves and identifies tested application | Later README | PASS — retrieval and stated revision confirmed; not proof of execution |
| Pinned manifest resolves and lists nine file entries | Later manifest | PASS — retrieval and inventory confirmed; independent byte checks reported separately |
| Five historical available files match their expected SHA-256 | Prior review summary | INCONCLUSIVE — historical 5/5 reported; raw commands and digest comparisons absent |
| Five historical scenario records match original commitments | Prior review summary | NOT TESTED — unavailable to earlier independent review; five published path/hash references recovered; original bytes unavailable |
| Historical JUnit counts (1,291 tests; 198 side-effect tests) | Prior review summary | INCONCLUSIVE — original comparison records not recovered |
| Later test counts (1,426 PostgreSQL; 40 frontend) | Later README | NOT TESTED — developer-reported |
| Recovery after worker termination | Later README | NOT TESTED — developer-reported |
| Unknown outcomes and retry refusal | Later README | NOT TESTED — developer-reported |
| Authoritative rejection and controlled retry | Later README | NOT TESTED — developer-reported |
| Late evidence invalidates pending retry | Later README | NOT TESTED — developer-reported |
| Duplicate detection in negative control | Later README | NOT TESTED — developer-reported |
| Earlier crash-proof lists five historical artifact paths and hashes | Earlier pinned crash-proof | PASS — documentation fields retrieved; original bytes not recovered |
| Published manifest SHA-256 | Later README and manifest | PASS — independent byte-level comparison |
| All nine files match published manifest SHA-256 | Later manifest and files | PASS — 9/9 independent byte-level comparisons |
| Independent digest-only tampering control | Copy of fresh scenario-1 | PASS — one-byte alteration mismatched; original unchanged |
| Upstream offline verifier and its semantic/tamper checks | Later README | NOT TESTED — upstream Python verifier not executed |
| Production reliability and real-provider exactly-once guarantees | Outside review scope | NOT TESTED |

No independent recovery reproduction is claimed. The overall preliminary classification does not convert untested claims into inconclusive individual test results.
