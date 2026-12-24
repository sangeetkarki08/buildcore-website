# BuildCore website: how it is published

Plain HTML/CSS/JS, no build step. The live site is **sangeetkarki.com.np**, served by GitHub Pages from the `main` branch of `sangeetkarki08/buildcore-website`. Keep the `CNAME` file.

## 1. Your details
`assets/config.js`: contact person, phone, WhatsApp, e-mail, `webUrl` (web version), `setupUrl` (offline installer), `version`. The same values are also written in the pages, so search and replace them if they change. The WhatsApp button stays hidden while `whatsapp` is empty.

## 2. Updating
Change a file, commit and push to `main`. The live site follows in about 3 to 5 minutes.
GitHub Pages allows 1 GB. The videos already use about 0.9 GB, so keep big files off `main`.

## 3. The offline installer
`BuildCore_Setup_2.61.0_exe.zip` (84 MB) is on the separate `downloads` branch, and `setupUrl` points to it. For a new version, add the new zip to that branch and change `setupUrl`, `version` and the text on `download.html`.
The one-click updates and PDF guides are in `downloads/` on `main`.

## 4. Videos
Lessons are listed in `assets/lessons.js` (21 lessons of series 2, 7 chapters, each with written steps; the old 25 are in `lessons_v1.js`).
The videos are in the `Buildcore Tutorial` folder and each lesson's `video:` points there (`Buildcore%20Tutorial/NN-name.mp4`), so they play straight from the site. A YouTube link also works.
Lessons without a video show "Video coming soon" and their steps.

## 5. Documents
- `tutorials.html` lets visitors choose **Video** (`#video`) or **Document** (`#document`). `docs.html` only forwards to it.
- `guide.html` is "Start and daily work". `guide-<module>.html` (14 pages) describe all 200 screens of web version 2.61.
- `assets/guide-index.js` lists the screens for the search on `tutorials.html`. If you rename a heading `id`, change it there too.
- `downloads/BuildCore_Web_User_Guide_2.61.pdf` holds all of it in one file.
- `assets/lessons.js`: W1 to W10 are written lessons for the web version.
- The site has no app screenshots: the Screenshots page and the `img` folder were removed in December 2026 (still in the git history).

## 6. The chat (Ask BuildCore)
`assets/site.js` adds it to every page. It is one file, `assets/buildcore-chat.js`, with the answers inside: no server, no AI cost, and questions are not sent anywhere.
The answers are the same as in the web version. To change them, edit `engine/help_howto.md` in the app's repository, run `make_chat.py` and replace the file here.

## 7. Being found on Google
- Five pages answer what contractors search for: `construction-erp-nepal`, `dpr-software`, `boq-ipc-billing-software`, `construction-inventory-software`, `construction-accounting-software-nepal`. They are linked from the home page and every footer.
- A new page needs its own title, description and `canonical` line, a line in `sitemap.xml`, and a link from another page.
- When a page changes much, change its `lastmod` in `sitemap.xml`. If the site moves to another domain, change `sangeetkarki.com.np` in every page, `sitemap.xml` and `robots.txt`.
- `assets/share.png` is the picture shown when a link is shared.
