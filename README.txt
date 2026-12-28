Clinical ID Atlas v8.1 RC1 — renal integration batch 1
=====================================================
Public educational PWA. Existing v8.0 content and navigation retained.
The embedded renal module enables offline use without external requests.
External references require internet.

Shared data: renal-antimicrobials.json (schema v1, version 1.0.0).
Source: Dialysis Atlas 09 Anti-infectives v1.1 (27 Dec 2026).
53 source drugs; 51 matched distinct source drugs, mapped to 52 existing
formulation cards. Two hepatitis C combinations retained as unmatched.
16 cards have source-checked selected adult reference content (28 Dec 2026).
36 mapped cards are explicitly pending scientific review; unreviewed draft
numerical data are preserved in the shared JSON for auditing, not rendered.
No pediatric, PD, SLED or universal CRRT regimen inferred. Draft values
must not be used for prescribing. Verify indication, renal function,
dialysis prescription, susceptibility, local label, and institutional protocol.
The nephrology application itself is not changed.

Validation: see renal-validation.json. Syntax, mapped IDs, panel checks
and service worker offline simulation passed. Browser test unavailable
locally (Chromium executable missing). Physical device offline unverified.
