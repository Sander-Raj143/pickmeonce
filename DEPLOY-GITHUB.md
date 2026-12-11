# PickMeOnce File Studio v3.7 — GitHub Pages SEO edition

Prepared for https://www.pickmeonce.com/ and the existing sander-raj143/pickmeonce repository.

## Upload on Windows (recommended: GitHub Desktop)

This ZIP contains a top-level directory. Extract it before uploading. Do not upload the ZIP itself.

1. Open GitHub Desktop and sign in to your GitHub account.
2. Select File > Clone repository and choose sander-raj143/pickmeonce. If already cloned, select that repository and Fetch origin, then Pull origin if available.
3. Open the cloned local repository (Repository > Show in Explorer).
4. Copy **the contents** of the extracted PickMeOnce-GitHub-SEO-v3.7 folder into the repository root, not the enclosing folder. Replace the old index.html when Windows prompts. Do not replace/delete the .git folder. Leave unrelated existing files unchanged.
5. Confirm the root contains index.html, robots.txt, sitemap.xml, CNAME, .nojekyll, favicon.ico, assets/, tools/, word-to-pdf/, merge-pdf/ and the other tool folders. Enable display of hidden files and file extensions in Explorer.
6. GitHub Desktop shows the changed and added files. Commit to main with a message such as "PickMeOnce v3.7 SEO upgrade". Push origin.
7. In GitHub repository Settings > Pages, keep Deploy from a branch, main, / (root), custom domain www.pickmeonce.com, and Enforce HTTPS. Wait for the Pages deployment to finish under Actions.
8. Open https://www.pickmeonce.com/, https://www.pickmeonce.com/word-to-pdf/ and https://www.pickmeonce.com/merge-pdf/. Try a non-sensitive sample conversion and download the result.
9. Open https://www.pickmeonce.com/robots.txt and https://www.pickmeonce.com/sitemap.xml. Google Search Console > Sitemaps: submit sitemap.xml. URL Inspection: request indexing of the homepage and priority pages.

There are more than 100 files, so use GitHub Desktop or Git rather than the browser's file uploader. GitHub Pages hosts static HTML; there is no server-side conversion. Keep your existing Cloudflare DNS, domain verification TXT record, CNAME and HTTPS configuration.

## What changed

- 426 unique dedicated tool URLs: 191 previously featured tools and 235 existing quick-converter pairs; all still use the original local conversion implementation.
- 436 sitemap entries (homepage, all-tools directory, 426 tool pages and eight company pages).
- Unique canonical URLs, titles, descriptions, Open Graph metadata, site and page JSON-LD, a branded favicon, crawlable internal links, tool instructions, limitations, related links and FAQs.
- The homepage remains self-contained with inline conversion libraries. The individual hosted pages use seven integrity-checked same-origin JavaScript assets shared between all tool pages. No CDN or external conversion API.
- The homepage layout, featured catalog, quick converter, saved tools, PDF editor and Unicode document/email conversion engines are retained. The additional 235 pairs are accessible through the SEO directory but do not duplicate the existing 191-card grid.

## Limitations

The search engine chooses whether and when to index the pages and how to rank or display results. Some tools are browser/codec/font dependent and the prior support matrix records which conversion outputs were tested. New SEO routing and source integrity are checked in this release; not all 426 conversion outputs have been rerun. Conversion results may differ from the original source formatting. The hosted pages require the shared assets to load from this site before processing; the standalone homepage still embeds its libraries. GitHub Pages does not supply your Ubuntu Nginx response headers.

This is a GitHub Pages deployment package, not a replacement Ubuntu installer: no install/update shell scripts are required here.

## v3.7
Eight company pages and footer added. See ADVERTISING-SETUP.md. Ads disabled.

## v3.7 AdSense verification
Root ads.txt and homepage verification meta tag included. No advertising scripts enabled. After deployment check /ads.txt and the homepage source, then select Meta tag in AdSense and Verify.

## v3.8 update
Copy all package contents to repository root, including assets, guides and both sitemaps. Retain any domain verification files. After deployment submit sitemap.xml or start with sitemap-priority.xml in Search Console. Inspect homepage and priority pages, then test conversions. Recheck PageSpeed Insights on mobile. Do not delete existing URLs.
