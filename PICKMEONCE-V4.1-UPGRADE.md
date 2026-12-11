# PickMeOnce v4.1 — expanded browser-only workspace

A single cumulative overlay ZIP that contains everything from the v4.0 workspace upgrade plus the v4.1 expansion. It is compatible with the supplied v3.8 site root or the previously installed v4.0 overlay. It does not contain the original converter assets and tool directories: preserve them.

## What is new

| Category | Tools in v4.1 |
|---|---:|
| Students | 26 |
| Professionals | 30 |
| Career | 16 |
| Productivity | 14 |
| Calculators | 30 |
| Writing | 25 |
| Developers | 29 |
| Total | 170 |

111 more tools than v4.0; 100 editable template pages (32 Word DOCX + TXT, 68 Excel XLSX + CSV), 15 original learning guides, 15 connected workflows. All 100 templates can also be edited as text, copied, or printed to PDF in-browser; native Office downloads are the original templates, not regenerated edited Office files. The 100 native files are prepared static files and may be opened in a compatible application if desired. Spreadsheet downloads are formatted starter sheets, not automatic formula models.

## Installation

1. Back up the full current website, including `assets/`, existing file-converter directories, CNAME, ads.txt, .nojekyll and domain verification files. If using Git, make a clean backup commit or branch.
2. Download and extract the ZIP into a separate folder, such as `C:\Users\SANDER\Downloads\PickMeOnce-v4.1-Workspace-Upgrade`.
3. Copy the extracted folder's **contents** into your existing site folder:
   `C:\Users\SANDER\Downloads\PickMeOnce-GitHub-SEO-v4.0\PickMeOnce-GitHub-SEO-v3.8`
4. Replace the duplicate files from this overlay. Do not remove any existing directories. On v3.8, only the homepage and both sitemaps are intentionally replaced; on v4.0, the previous workspace pages and workspace-assets are also updated. All previous workspace paths are retained.
5. Copy the merged files into the root of your existing cloned GitHub repository. Do not upload the ZIP itself. Review, commit and push using GitHub Desktop. No new domain, backend or database is required.
6. After deployment, test the live homepage, /workspace/, /students/gpa/, /professionals/meeting-minutes/, /career/resume/, /calculators/break-even/, /developers/csv-json/, /templates/monthly-budget/, /productivity/tasks/, and the original /merge-pdf/ and /word-to-pdf/ using test data. Test mobile and desktop, downloads, clipboard, and tracker persistence.
7. Check /ads.txt and the homepage AdSense verification meta; they are not removed. No advertising scripts were activated. Submit the updated sitemap.xml after routes are verified.

Optional PowerShell copy after extracting and backing up:

```powershell
$src = "$env:USERPROFILE\Downloads\PickMeOnce-v4.1-Workspace-Upgrade"
$dst = "C:\Users\SANDER\Downloads\PickMeOnce-GitHub-SEO-v4.0\PickMeOnce-GitHub-SEO-v3.8"
if (!(Test-Path "$src\index.html") -or !(Test-Path "$dst\assets")) {
    throw "Check source and destination paths. The destination must contain the existing converter assets."
}
Copy-Item -Path "$src\*" -Destination $dst -Recurse -Force
```

## Privacy and constraints

- New interactive calculations, text processing, builders and trackers run in JavaScript in the visitor's browser. No new external script, API key, telemetry, database, login, payment processor, or backend added. Internet access is required to initially fetch web pages/assets; full offline/PWA caching isn't implemented.
- Native templates are static downloadable content. The browser template editor exports text and the browser's print dialog can save PDFs.
- Tracker data persists in browser localStorage, not encrypted, not synchronized or shared across users. Only enter appropriate non-sensitive records; clear them using remove controls or site data. Export to text before clearing browser data.
- Draft builders assemble user inputs, not AI-generated facts. Calculators are illustrative estimates and use user-entered rates, not legal tax, loan, or investment advice.
- Review privacy policy for the local trackers and any future ads; current files are untouched. Review static-host eligibility and terms before monetizing, as noted in the previous advertising setup. Use an eligible hosting arrangement if required. AdSense verification is preserved but approval is not guaranteed.
- Retains all 442 original sitemap URLs and all 102 v4.0 workspace routes. 297 new workspace pages relative to v3.8, 739 sitemap entries in total.
- Roll back by restoring the previous backup or reverting the upgrade commit. Preserve original assets and pages and any saved browser data.
