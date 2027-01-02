# BeyondGlobal | 0XCON

## Official Public Evidence Repository

**Intelligence Beyond the Noise**

This repository provides publicly retrievable, independently
verifiable evidence published by BeyondGlobal and 0XCON.

Founder and Owner: Matthew Brace

Website: https://0xcon.org

Contact: contact@0xcon.org

## Work with 0XCON

BeyondGlobal / 0XCON provides independent cybersecurity and blockchain intelligence assessments, with an emphasis on documented scope, reproducible findings and explicit limitations.

For commercial assessment inquiries, visit [0xcon.org](https://0xcon.org) or email [contact@0xcon.org](mailto:contact@0xcon.org). Include the proposed scope, relevant project links, requested deliverables and timeline. Engagements are subject to scope agreement and availability.

This repository is a public evidence library, not an ordering system. Published research and assessment summaries do not constitute certification, endorsement or a guarantee of security.

## Browse the evidence

- [Evidence releases and pinned artifacts](#evidence-release-register)
- [Authorized public assessment summaries](#public-assessment-summaries)
- [Internal process case studies](#internal-process-case-studies)
- [Independent verification instructions](#how-to-verify-published-evidence)

## Mission

- Independent evidence verification
- Cryptographic integrity
- Reproducible research
- Transparent evidence provenance
- Documented assessment limitations

## Evidence Preservation Standard

1. Original published evidence must remain byte-for-byte unchanged.
2. SHA-256 commitments identify original evidence artifacts.
3. Published evidence must have explicit disclosure authorization.
4. Original archives must not be regenerated or recompressed.
5. Corrections require separately identified evidence releases.
6. Independent verification results must retain their original scope.

## Verification Standard

Git repository object hashes and raw-file SHA-256 commitments
are separate integrity mechanisms.

Successful hash verification establishes evidence integrity.
It does not establish comprehensive security, production
readiness, or the absence of vulnerabilities.

## Publication Structure

Each authorized evidence release should contain:

- Original evidence archive
- Original checksum manifest
- Individual authorized evidence files
- Documented scope and limitations
- Independent verification records, when available

## Evidence Release Register

| Release | Version / stage | Published scope |
| --- | --- | --- |
| [FOUNDRY SHIELD](foundry-shield/v1.0/) · [Pinned evidence](https://github.com/Kushmanmb/0xcon-public-evidence/tree/91d6a6c22d69c0a82e5f275266bfd5bc85c28e13c23faa3e912fa247b9dd80e7/foundry-shield/v1.0) | 1.0 | Authorized public evidence export; qualified positive results within the tested synthetic scope. **[Provenance correction — Addendum 001](foundry-shield/addendum-001/)** (read alongside v1.0). |
| [CROSS-SEAL-001](cross-seal-001/) · [Pinned envelope and timestamp proof](https://github.com/Kushmanmb/0xcon-public-evidence/tree/91d6a6c22d69c0a82e5f275266bfd5bc85c28e13c23faa3e912fa247b9dd80e7/cross-seal-001) | 001 / PRE_OUTCOME | Published pre-outcome commitment and associated OpenTimestamps proof; not an outcome disclosure or assessment verdict. |
| [OPEN PROOF — AI Agents Platform](ai-agents-platform/) · [Pinned release](https://github.com/Kushmanmb/0xcon-public-evidence/tree/91d6a6c22d69c0a82e5f275266bfd5bc85c28e13c23faa3e912fa247b9dd80e7/ai-agents-platform) | Public v1 (RC1) | Authorized public release; 11/11 post-publication SHA-256 comparisons matched. LIMITED DOCUMENTATION REVIEW — RECOVERY NOT INDEPENDENTLY TESTED. |

Pinned links resolve to the immutable repository snapshot at commit
`91d6a6c22d69c0a82e5f275266bfd5bc85c28e13c23faa3e912fa247b9dd80e7`. For AI Agents Platform, this is the publication commit;
for the other entries, it identifies their preserved contents at that
snapshot, not necessarily their original publication commits.

## Public Assessment Summaries

These entries reproduce authorized summary text only. Confidential reports and raw evidence are not published. The summaries are not independently reproducible evidence releases.

- [OPERATION RECEIPT SHIELD — ReceiptOS](receipt-shield/v1.0/README.md) — Authorized summary.
- [OPERATION RECEIPT SHIELD — v1.1](receipt-shield/v1.1/README.md) — Authorized summary: independent synthetic approval-scope comparison.
- [OPERATION RECEIPT SHIELD — v1.2](receipt-shield/v1.2/README.md) — Authorized summary: independent one-use authorization and payment retry comparison.
- [Stamp — Phase I](stamp/phase-i/README.md) — Authorized summary: independent reproduction of Stamp's offline results.
- [BT-013 — xAgentConnect](xagentconnect/v1.0/README.md) — Authorized summary.
- [CORE-SHIELD-001 — CoreGuard Global](core-shield/v1.0/CORE-SHIELD-001-Public-Assessment-Summary.pdf) — Authorized public assessment summary (PDF). [SHA-256 checksum](core-shield/v1.0/SHA256SUMS.txt).
- [OPERATION HANDOFF SHIELD — 0XCON-PMP-001](handoff-shield/v1.0/README.md) — Authorized public assessment summary.
- [Agent Passport — Independent Preliminary Evaluation](agent-passport/v1.0/README.md) — Authorized summary.

## Internal Process Case Studies

- [Evidence Note 001 — Human Review in Action](evidence-note-001/v1.0/) · [Pinned note and checksum](https://github.com/Kushmanmb/0xcon-public-evidence/tree/0bc0e94a9d1c1e069afcb99c0b54345890e63ff60bd7b3fb9c840768aa1cd9f6/evidence-note-001/v1.0) — Version 1.0; sanitized staging rehearsal, report correction and delivery-integrity comparison. Internal documentary evidence only; not independent third-party assurance or a production-readiness verdict.

## Operation OPEN PROOF

OPEN PROOF is an evidence publication initiative for independently
reviewable engineering research. Releases preserve evidence provenance,
record verification methods and results, distinguish independently
checked findings from project-reported claims, and document limitations.

Publication requires explicit authorization of the release contents.
An approved archive and its commitments must remain unchanged.
Material revisions require a separately identified release and renewed
approval. Publication does not constitute certification, endorsement,
or authorization for additional testing.

## How to verify published evidence

1. Open the relevant pinned evidence link in the release register.
2. Read the release-specific README, scope, limitations and provenance.
3. Download the exact raw files or original archive; do not normalize
   line endings, reserialize JSON or regenerate the archive.
4. Recompute SHA-256 over the raw bytes and compare with the applicable
   published checksum manifest or detached archive commitment.
5. Record the pinned commit, expected and observed digests, and any
   unavailable files or mismatches.

For example, on Linux or WSL, from a directory containing the exact
manifest-listed files:

```sh
sha256sum -c SHA256SUMS.txt
```

On Windows PowerShell, compute a digest for an individual downloaded
file and compare it with its published expected digest:

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath ".\SHA256SUMS.txt"
```

For the approved AI Agents Platform archive, the independent archive
commitment is:

```text
935f205981619dd2c455cab219407077f0da5584f4e6e498db75cfc7270c7b7d
```

See the [detached commitment](https://github.com/Kushmanmb/0xcon-public-evidence/blob/91d6a6c22d69c0a82e5f275266bfd5bc85c28e13c23faa3e912fa247b9dd80e7/ai-agents-platform/OPEN_PROOF_AI_AGENTS_PLATFORM_PUBLIC_v1_RC1.zip.sha256)
and [release manifest](https://github.com/Kushmanmb/0xcon-public-evidence/blob/91d6a6c22d69c0a82e5f275266bfd5bc85c28e13c23faa3e912fa247b9dd80e7/ai-agents-platform/SHA256SUMS.txt).
The manifest covers the eight other component documents; the archive
commitment is separate.

CROSS-SEAL-001 uses a different evidence format: consult its pre-outcome
envelope and associated timestamp proof. The existence of a proof file
alone does not establish independent timestamp verification or an outcome.

A matching digest establishes byte-level integrity relative to the
expected commitment, not the truth of every claim in the file. It does
not establish semantic correctness, recovery behavior, production
reliability or comprehensive security. For AI Agents Platform, the
upstream semantic verifier and independent recovery execution remain
NOT TESTED.

## Intellectual Property

No blanket license or transfer of intellectual property is
granted by publication in this repository.

Third-party rights and applicable disclosure restrictions
remain in effect.

---

**Proof over promises. Evidence over assumptions.**

BeyondGlobal | 0XCON
