# PickMeOnce v4.4 — Complete GitHub Pages deployment

This archive is the **complete static website**, not an overlay. It contains the original file conversion site, the cumulative Workspace v4.1 expansion, the v4.2 PDF editor and expanded v4.4 Learning Center, and the recovered routes from the Search Console review. There is no need to install the separate ZIPs or run the previous patch installers.

## Deploy safely
1. Extract the archive into a new folder, for example C:\Users\SANDER\Downloads\PickMeOnce-v4.4-Full-Website.
2. In GitHub Desktop, open the existing PickMeOnce repository. Back up or commit any outstanding changes; create a review branch if desired.
3. Copy the **contents** of the extracted folder into the repository's configured Pages publishing root. It must contain index.html, assets/, CNAME, ads.txt, sitemap.xml and .nojekyll. Include hidden files. Select Replace if prompted. Do not delete the .git directory, workflows, or custom account-verification files. Do not upload the ZIP itself.
   - If the live repository has changes not present in the saved source packages, review the diff instead of replacing those changes blindly.
4. In a terminal within the local site folder, run (requires Python): python -m http.server 8000 --bind 127.0.0.1
5. In Chrome or Edge, open http://127.0.0.1:8000/. Test the homepage, PDF editor, one original conversion, workspace, Learning Center, several restored routes and a native template download. Use non-sensitive samples, not production files.
6. Review the Git diff, commit, and push to the branch already configured for GitHub Pages. Wait for successful deployment in GitHub Actions/Pages. Custom domain and HTTPS settings should stay unchanged.
7. Verify the deployed homepage and /ads.txt, /robots.txt, /sitemap.xml, /guides/, /learn/, /workspace/restored-tools/, /templates/first-90-days-outline/, /professionals/meeting-agenda/ and /webm-to-wav/.
8. Resubmit https://www.pickmeonce.com/sitemap.xml in Google Search Console after successful deployment. Use URL Inspection for the important pages. A valid sitemap does not guarantee indexing.

## What is included
- All original conversion tool files and local libraries, retaining browser-only conversions.
- PDF editor formatting controls and overlay export preserving original PDF content on ordinary edits; original text remains recoverable beneath visual replacements. Exact source font matching and Word-like text reflow are not guaranteed. Secure redaction must be independently verified.
- Five structured courses, 200 practical lessons across four levels, plus the 15 previously supplied short learning guides; browser-local progress.
- v4.1 workspace with 170 tools, 100 template pages and downloadable native Office/TXT/CSV templates.
- Restored route catalogue and 945 canonical sitemap URLs; 44 priority URLs.
- Existing ca-pub-1205681429707907 verification meta, ads.txt, CNAME and .nojekyll; unchanged AdSense tag placement on six informational guides, no new advertising scripts.
- Updated privacy and cookie notice wording to include local workspace and learning storage. Confirm legal and consent settings with your actual deployment.

## Verification
- 945 HTML files and 945 unique sitemap URLs; all URL targets exist and have matching canonical entries.
- 32,011 local link/asset references and 3,491 external-script integrity checks; no failures in the static check.
- All 365 URLs in the provided Crawled - currently not indexed workbook resolve to local files in the archive. The workbook is not the distinct Not found (404) report; no live HTTP or indexing guarantee.
- Editor wrapper/module, workspace JS and course progress JS syntax checked. Earlier structural PDF export test preserved original searchable text. Full interactive browser testing remains pending (Chromium binary unavailable). Windows and production deployments were not performed here.
- Source baseline: saved GitHub SEO v4.0 full website (including current advertising/privacy changes), Workspace v4.1 cumulative overlay and PDF/Learning v4.2 upgrade. The actual live repository may contain newer manual modifications; review the diff before push.

Do not replace the existing DNS records or disable HTTPS. Advertising and commercial hosting must comply with the actual hosting provider's terms and Google's policies; review ADVERTISING-SETUP.md before monetizing.
- v4.4: Learning Center now appears beside Study & work in the homepage navigation and in the top hero actions. Existing course URLs and local progress IDs remain stable. Advanced lessons sometimes require local lab software or specific Excel editions; no embedded execution environment. Expert practice is a learning pathway, not a guarantee of mastery.
- 37 executable Python examples ran successfully; command/config examples excluded. 35 SQLite scripts executed successfully; five non-SQLite/multi-session examples excluded. Excel, networking and Linux examples were authored but not comprehensively executed. Full browser visual and interactive testing remains pending.
