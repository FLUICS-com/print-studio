# Security policy

## Supported versions

Security fixes go into the latest release: the newest tag in this repository and the live app at https://link.fluics.com/printstudio.

## Reporting a vulnerability

Please do not open a public issue. Email **support@fluics.com** with the subject "Security: PRINT Studio" and include:

- what you found and where (file, function or page)
- steps to reproduce, or a proof of concept
- the version (shown in the app footer) and your browser

We reply as soon as we can, keep you informed while we work on a fix, and credit you in the release notes if you wish.

## Scope

This repository: `index.html`, `usage.html`, the tools and the tests. Settings, API key and audit log stay in the user's browser. PRINT Studio has no server of its own. Google Analytics is loaded only on studio.fluics.com, only after the user agreed, and only in the sandboxed frame `usage.html`, which receives route, print mode and app version of a print job. Issues with the FLUICS PRINT API or the printers can go to the same address.
