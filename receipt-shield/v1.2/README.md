**OPERATION RECEIPT SHIELD — v1.2**

**Independent One-Use Authorization and Payment Retry Comparison**

Pavlo Tvardovskyi, creator of [ReceiptOS](https://re4ctor.com/), supplied the synthetic cases.

BeyondGlobal independently evaluated 12 frozen synthetic scenarios concerning one-use payment authorization, uncertain outcomes and retry handling.

The evaluation included:

- 19/19 original file integrity checks.
- 12 independently evaluated scenarios.
- 44 successful Ed25519 signature checks across 21 distinct signatures.
- 30/30 available checkpoint digest matches.
- 12/12 verifier self-tests passed.

Ten retry scenarios permitted querying the existing outcome only, while two required fresh authorization. None permitted an additional capture under the original grant.

The comparison distinguished approval consumption from payment outcomes. R02 demonstrated two captured charges against one recorded approval use, while R08 demonstrated two recorded approval uses against one captured charge.

Contradictory evidence in R06 remained unresolved. Missing or contradictory records were not treated as proof of compliance.

Later use records were visible during initial review. The verifier used the grant terms, proposed instruction and request history to decide how to handle the retry. It excluded later use records and payment outcomes from that decision.

The developer subsequently reported byte-for-byte reproduction of the decision file, full results and self-test log, with agreement across all 12 cases.

This comparison was limited to synthetic evidence. It does not establish production enforcement, live payment behavior, provider authenticity or causal attribution between individual approval uses and captured charges.

---

Both summaries are scoped research disclosures, not comprehensive security certifications or production endorsements.

The original inputs, technical reports, verifier and evidence packages will remain private.
