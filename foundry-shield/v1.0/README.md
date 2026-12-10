# BEYONDGLOBAL | 0XCON
# OPERATION FOUNDRY SHIELD
## Public Evidence Export v1.0

Engagement: 0XCON-FOUNDRY-001
Assessment date: December 7, 2026

Target:
https://github.com/sapphire-japan/machine-utility-foundry

Pinned revision:
4e86c54dd6f7876cd98ed43fd847412eb6fc815b

SDK: foundry-x402 v0.4.5

VERDICT:
Qualified positive results within the tested scope.

This export contains five unchanged original synthetic
test artifacts and a newly prepared public verdict summary.

The application owner authorized disclosure of non-sensitive
exported test artifacts and the verdict summary.

## Integrity verification

Recompute SHA-256 over the exact raw bytes of each file
listed in SHA256SUMS.txt and compare the hexadecimal digest.

No JSON reserialization or newline normalization is required.
The manifest covers every exported file except itself.

The original internal archive commitment is retained in
PUBLIC-VERDICT.json for provenance. The confidential internal
archive is not included.

## Independent review

Review the harness assertions and compare them against
the recorded result logs. The first-strike and echo logs
are byte-identical records of separate reported executions.

The original harnesses require a disposable isolated Linux
environment, a fresh temporary filesystem, TypeScript at
/compiler/lib/typescript.js, pinned SDK source at /sdk,
and HOST_NET_NS identifying the host network namespace.

Do not execute these harnesses directly on a production host.
The original execution environment is not included.

The package supports artifact integrity checks, assertion
review and test-count recomputation. It is not a complete
standalone replay environment.

The 33 upstream regression successes are reported assessment
results, not independently recomputable from this export.

The 11 independently authored tests concern synthetic
storage integrity, persistence, retention, compaction,
single-process concurrency and mutex behavior.

No end-to-end duplicate payment prevention or explicit
retry refusal guarantee is established by this export.

The proposed deduplication-removed negative control remains
outside the executed evidence included here.

No real payments, production changes or external timestamp
anchoring occurred in this assessment.

This is not a security certification.

Matthew Brace
Founder, BeyondGlobal | 0XCON
https://0xcon.org
