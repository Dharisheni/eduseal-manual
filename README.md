# EduSeal User Manual

A standalone, role-based static documentation site for EduSeal. No application backend, database, credentials or installation dependencies are included.

## Preview
Double-click index.html, or run `python3 -m http.server 8000` inside this folder and open http://localhost:8000.

## Deploy to GitHub Pages
1. Create a new public repository named eduseal-manual. Leave the existing private application repository unchanged.
2. Upload the files and folders INSIDE this directory to its root. The index.html file must be next to style.css, script.js and assets.
3. Commit to main. Open Settings > Pages, choose Deploy from a branch, main and /(root), and save.
4. Wait for deployment. Use the URL shown by GitHub under Settings > Pages.
5. Add that verified URL to EduSeal and your UAT invitation. If .nojekyll is not uploaded by Finder, create an empty file named .nojekyll at the repository root through Add file > Create new file (optional for this static site).

## Screenshots and verification
Only processed screenshot copies are included. Some were cropped or masked to avoid distributing secret passphrases, contact information, student records, time-limited pairing codes and other personal information. Review all screenshots before making the repository public. Replace them with synthetic-record screenshots where possible. The verifier dashboard, admin user management, admin registration, admin document management and dedicated issuer security settings are text-only because screenshots were not supplied. No Tamper Experiment tab is included.

The guide does not claim to provide legal issuer identification or perfect detection. Printed-copy verification is reference and OCR comparison, not digital-watermark extraction from paper. The PDF option uses the browser print dialog. The UAT form link is not included because no URL was supplied.

## Updating an existing manual
This visual edition includes role-based screenshot cards, shorter numbered actions, visual pointers on selected screenshots, searchable navigation and responsive layouts. Only index.html, style.css and script.js need replacing if the existing assets folder contains the same WebP filenames. Keep assets and .nojekyll in the repository.
