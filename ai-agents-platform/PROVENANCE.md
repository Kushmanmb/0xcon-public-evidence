OPEN PROOF • AI Agents Platform • v1 • 12 December 2026

# Evidence provenance

| Role | Exact revision | Reference |
|---|---|---|
| Earlier application baseline | `0ab6edc44ff147621e746859e8dfc9e518420ac8` | https://github.com/Artem7898/ai-agents-platform/commit/0ab6edc44ff147621e746859e8dfc9e518420ac8 |
| Historical application tested by project for later audit | `cc7365da400732ba22be6998a9b14d29f9b03567` | https://github.com/Artem7898/ai-agents-platform/commit/cc7365da400732ba22be6998a9b14d29f9b03567 |
| Earlier evidence publication | `e1c614d54b2699700d577142b75bcef866b51c60` | https://github.com/Artem7898/ai-agents-platform/blob/e1c614d54b2699700d577142b75bcef866b51c60/docs/evidence/side-effects/crash-proof.json |
| Later evidence publication | `43c97c597570b17207f019717c791dddec3b1b31` | https://github.com/Artem7898/ai-agents-platform/blob/43c97c597570b17207f019717c791dddec3b1b31/docs/evidence/recovery-audit/README.md |

The two application baselines and two evidence publication revisions must remain distinct. The earlier crash-proof document identifies the earlier application baseline and lists five expected artifact paths and digests. These references do not recover the original file bytes. The later README identifies the tested revision and reports manifest SHA-256 `8d2331a30c26f2099e121eb4c8421c09046529650d65b2401f0bdcd7c72248e2`. The project-published commitment was independently matched by recomputing SHA-256 over the Base64-decoded manifest bytes. All nine file digests declared in that manifest also matched. The GitHub file identifiers recorded in VERIFICATION-RECORD.md are Git blob identifiers, not SHA-256 checksums. No trusted chronology, independent attestation or pre-execution commitment is established here.
