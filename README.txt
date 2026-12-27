Clinical ID Atlas v8.0 RC1 — public release candidate
====================================================
Installable static PWA bundle. Serve index.html, manifest.webmanifest,
icons and service-worker.js from the same HTTPS directory. No external data
fetch is needed for the embedded clinical content; external guideline links
require internet access. Published via GitHub Pages when deployment completes.

Clinical content: 97 core condition pathways + Brucellosis, 108 antibiotic
profiles, 17 reorganized organism cards, 8 resistance cards, 42 specimen
pathways, 150 reviewed clinical drug/site relationships. This is a clinical
reference, not a validated prescribing system. Check patient factors,
institutional antibiogram, labeling, pediatric/renal dosing, and local policy.
Selected specialist regimens remain intentionally incomplete.

Validation: JavaScript VM smoke tests for all 97 core conditions and 108
antibiotics, search, organism, tissue, resistance and specimen cards passed.
Service worker install/cache/reload behavior was simulated with network
disabled, with zero network calls during the offline test. No actual browser
or physical phone offline test was possible because Chromium was not available.
A real device test on GitHub Pages is required before declaring offline ready.
