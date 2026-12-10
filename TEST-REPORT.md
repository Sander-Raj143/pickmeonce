# PickMeOnce v3 verification and limitations

## Verified
* All seven inline JavaScript blocks parse under Node. The six original v2
  scripts are byte-for-byte unchanged. This includes the PDF editor, PDF.js,
  existing OCR and Unicode document/email paths.
* Real output checks used the bundled conversion implementation with a Node
  DOM/XML adapter. See regression.log (13 checks) and new.log. Actual PDF
  files were re-opened using PDF-lib and PyMuPDF; selected page order was
  asserted for extract, reverse and duplicate. ZIP CRCs passed for split
  ranges, split every N pages and batch ZIP. Independent WAV reader confirmed
  the sample rate and frame count. Unicode text extraction verified accented
  Latin, Greek, Cyrillic, rupee and euro symbols in representative PDFs.
* DOCX fixture includes two pages, headers/footers, formatted runs, table and
  image. MSG and EML output includes accented text and smart punctuation.
* No browser end-to-end runner was available. Canvas/media decoding, PDF.js
  rendering, OCR and interactive editor/workspace UI were not independently
  exercised in a real browser in this release. No claim of full regression
  coverage; matrix explicitly distinguishes retained tools from output checks.
* New audio WAV encoding and image pixel operation were independently checked;
  browser-dependent decoding and drawing are not covered by those checks.

## Scope
* Existing document engine retains approximate Word layout and basic email
  body conversion. CJK, emoji and complex Arabic/Indic shaping are not
  universally supported. Unsupported font glyphs produce explicit errors;
  there is no guarantee of Word-perfect typography or formatting.
* PDF editing is not a full object-level PDF authoring suite. N-up/booklet
  can lose annotations, links and accessibility semantics; page crop only
  changes the visible crop box. Metadata removal is not forensic
  sanitization. Resave is not recovery of corrupted or encrypted PDFs.
  No PDF security/password encryption, certificate-backed signing, secure
  redaction certification, PDF/A compliance or repair guarantee.
* OCR is English and approximate; searchable scanned PDF uses an approximate
  invisible text layer rather than precise word positioning. Rasterized PDF
  effects discard vector text. Form creation and stamping use Latin fonts.
* Audio output is WAV; video tools depend on browser codecs and focus on
  frames/metadata, not general online-transcoder parity. No promised MP4
  recoding, arbitrary codecs, AI background removal, translation, cloud
  integration, archive encryption, RAR/7z or server-grade office conversion.
* Browser memory and per-tool limits apply; no guarantee of processing very
  large files. SHA hashing requires a secure context (HTTPS).
* Metadata and query URLs are client-side; SEO indexing of individual tools
  depends on crawler JavaScript support.

## Version 3.1 catalog validation (2026-12-09)
* Browser loaded exactly 191 distinct tool keys; 11 categories plus All and Saved. Old catalog has display:none.
* Archive filter returned eight tools; LOG to search returned three tools. Save, Saved filter, unsave, tool navigation and back navigation tested.
* Fillable PDF generation produced a downloadable result. Quick converter displayed the source selector; the existing PDF editor launched.
* All six original inline JavaScript blocks and v3 core/registry matched byte-for-byte. Original CSP unchanged. No upload-based browser tests repeated.
* Existing v3 conversion limitations and previous test results are unchanged; no production deployment performed.

## Version 3.2 homepage validation (2026-12-09)
* Live desktop preview confirmed the privacy panel contains only three features; the Ubuntu-hosting reference is absent.
* Quick Converter appears before Find your tool, the 191-card directory loads, and clicking Quick converter navigates to #workbench near the top.
* Inline scripts match v3.1 except for the homepage version label. All conversion code, CSP, tool registry and update scripts are unchanged.
* File-based conversion regression tests were not repeated for this layout-only release. Mobile browser testing was unavailable.

## Version 3.3 verification
* Quick Converter moved above the intro and directory; privacy card removed.
  Browser snapshot showed all 191 tools and the existing editor link.
* PDF.js upgraded to 6.2.108; both decoded modules parsed and extracted
  correct text from a synthetic PDF in the Node compatibility adapter.
* CSP hashes cover all nine script bodies. Syntax checks on all scripts,
  archive and manifest checks, and Bash syntax checks performed.
* No change to the 191-tool registry or Unicode document/email capabilities.
  Gzip processing now enforces the expanded archive size limit.
* Browser testing policy prevented a final live reload/editor interaction;
  full rendering, OCR and conversion regression coverage are not asserted.
* See SECURITY-REVIEW.md for findings, test scope and residual risks.

## v3.4 layout-only revision
Centered introduction above Quick Converter, followed by the unified directory. All security and converter code retained; CSP hashes regenerated. Static order, syntax and archive checks repeated. No new browser conversion tests.
