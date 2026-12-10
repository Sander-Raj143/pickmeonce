# PickMeOnce v3.3 — security review

Scope: application source, bundled PDF renderer, Ubuntu installation scripts,
CSP and Nginx supplied configuration. This is a targeted review, not an
independent penetration test, formal compliance certification, or complete
dependency-vulnerability scan.

## Findings and controls

| Control | Result |
|---|---|
| PDF.js GHSA-hq66-cqwq-w95j / CVE-2026-16633 | Upgraded from 5.6.205 to vendor-patched 6.2.108. Official advisory: https://github.com/mozilla/pdf.js/security/advisories/GHSA-hq66-cqwq-w95j |
| PDF.js offline resources | Embedded matching fonts, CMaps, ICC and image-decoding WASM; binary fetch and fallback module import resolve only bundled assets. No PDF scripting sandbox bundled or invoked. Existing isEvalSupported:false retained. |
| Script injection mitigation | Removed script-src unsafe-inline; SHA-256 allowlist for seven top-level scripts plus two editor scripts. No unsafe-eval permission; blob and wasm-unsafe-eval remain needed for local processing. |
| Network privacy | Meta CSP default-src none, connect-src blob: data:, external script sources excluded; fonts, images and media limited to local blob/data URLs. No external conversion API. |
| PDF previews | Check PDF signature in first 1024 bytes, force application/pdf MIME, use noopener noreferrer; not a malware inspection or guarantee of valid file structure. |
| Archive handling | Existing ZIP path validation, encrypted archive rejection and expanded-size limits retained; direct GZ decompression now also stops at 200 MB. Office parts limited to 30 MB each and 100 MB aggregate. |
| HTTP protection | Fresh Nginx config provides nosniff, SAMEORIGIN, no-referrer, frame-ancestors self and restricted permissions policy. GET/HEAD only. Existing installation preserves server config; see README for optional hardening. |
| Deployment | SHA-256 verification, restricted paths, atomic index replacement and backup retained. Root execution required for installer/update only. Nginx serves static files without a conversion backend. |
| User-provided values | Displayed file names and text previews use textContent; no intentional execution of uploaded scripts or macros. Generated output may retain active content. |

## Verification

- Browser homepage snapshot showed Quick Converter first, no privacy panel,
  191 tool entries, and the retained Edit PDF link.
- Static checks: all nine script bodies hash-match CSP; all nine scripts and
  both decoded PDF.js ES modules parse under Node. The original editor script
  bodies, PDF-lib, OCR and Unicode converter remain unchanged except for the
  direct gzip expansion guard in the legacy converter.
- Actual PDF.js text extraction tested with a synthetic PDF using the decoded
  bundled module and worker in Node (minimal compatibility adapter for
  browser builtins; no canvas); correct text extracted and loading task closed.
- Existing v3.2 regression and support reports are historical, not newly
  repeated results. A live browser reload/editor click was blocked by the
  browser testing environment's URL policy, so final-version editor
  rendering, OCR, all 191 conversion paths, and active network-block tests
  are not certified by this review.
- The ZIP and its SHA256SUMS are verified before release. The checksums detect
  accidental change; they are not an externally signed supply-chain attestation.

## Residual risks and recommended operation

- Use an up-to-date browser and HTTPS. Existing Ubuntu/Nginx operating-system,
  TLS, firewall, patching, access controls and security rule compliance are
  outside this review. The supplied configuration is not a substitute for
  a server-side scan. CSP is delivered in HTML, with supplemental HTTP headers
  for fresh installs; some scanners insist on a full HTTP-delivered CSP.
- Inline styles, blob URLs and WebAssembly remain allowed for compatibility.
  The editor shares the parent origin; PDFs and generated downloads remain
  untrusted. Files may be malformed or contain active PDF actions; do not open
  unknown output in privileged applications. CSV/TSV may contain spreadsheet
  formulas (CSV injection); import as text from untrusted sources. Conversion
  is not malware detection, sanitization, or certified redaction.
- Size limits reduce but cannot eliminate resource exhaustion, oversized
  image decoding and parser complexity. Browser-native parsers, PDF-lib,
  OCR and other vendored dependencies require ongoing updates. A complete
  software-composition analysis, fuzz testing and automated DAST/SAST run
  were not performed. Obtain your organization's actual scanner/rules
  before treating the release as compliant.
- No production Ubuntu server was accessed or changed.

## v3.4 layout-only revision
Centered introduction above Quick Converter, followed by the unified directory. All security and converter code retained; CSP hashes regenerated. Static order, syntax and archive checks repeated. No new browser conversion tests.
