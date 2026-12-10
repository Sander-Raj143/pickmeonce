# SEO release validation

- Static sitemap: 428 valid unique URL entries, each mapped to an existing index.html.
- 426 unique tool page route keys, unique titles, canonical URLs and descriptions.
- 3,413 relative links resolved to local files/directories.
- Seven local JavaScript assets pass Node syntax validation. Every dedicated page references the seven expected SHA-256 Subresource Integrity values, also listed in its restrictive CSP.
- Homepage inline executable script hashes match CSP; all six prior scripts and the StudioCore/registry portion of the seventh are byte-identical to v3.4.
- Existing embedded local conversion libraries remain intact. connect-src remains blob: data:; no third-party conversion endpoint introduced. img-src now permits same-origin images for the favicon. Dedicated pages load scripts only with listed integrity hashes.
- Full Chromium execution could not be performed in this workspace because the installed Chromium wrapper's executable target was missing. This is a static/routing release validation, not a new full browser regression test, security certification or guarantee of Google indexing.
- TEST-REPORT.md and SECURITY-REVIEW.md are retained historical v3.4 reports. They do not certify the new SEO pages.

- DOM-simulation test: all 426 dedicated route keys initialize the expected tool heading; the homepage retains 191 featured cards; ten original query URLs resolve successfully.
