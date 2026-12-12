# Clinical Connectomics Lab website

A plain HTML/CSS/JS site. No build step, no frameworks, nothing to install.
If it breaks, it is almost certainly a missing comma in `js/data.js`. Ask me how I know.

## What's in here

```
index.html          Home
research.html       About our research (four research interests)
publications.html   Papers, with search and topic filters
team.html           PI, lab members, associated faculty
campus.html         UF, Fixel Institute, McKnight Brain Institute
join.html           Join our lab + taking part in studies
css/style.css       All styling. The palette lives at the top.
js/data.js          Papers, news, members, faculty. Edit this most often.
js/site.js          Shared header/footer, animations, list rendering
assets/             Logo files and favicon
```

## Everyday edits

- **Add a paper:** copy one entry in `js/data.js` under `papers`, change the fields. Tags: `conn`, `ml`, `mod`, `net`, `clin`. Add `featured: true` to highlight it.
- **Add a news item:** add a line at the top of `news` in `js/data.js`.
- **Add a person:** add an entry to `members`. Put a photo in `assets/team/` and set `photo: "assets/team/name.jpg"`.
- **Photos (PI + campus):** put the files in `assets/photos/` and fill in the paths under `photos` at the top of `js/data.js`. Empty paths keep the initials and drawings. Portrait about 4:5 for the PI, landscape about 3:2 for campus; under 400 KB each keeps pages fast.
- **Light/dark switch:** lives in the header. It remembers each visitor's choice; with no choice it follows their computer's setting. Colors for both modes are at the top of `css/style.css`.
- **Lab name:** the name appears in the header and footer (`js/site.js`) and in each page `<title>`.

## Preview on your computer

Open a terminal in this folder and run:

```
python3 -m http.server 8000
```

Then go to http://localhost:8000. (Opening the HTML file directly also works for most pages.)

## Put it on GitHub Pages

1. Create a new repository on GitHub, for example `clinical-connectomics-lab`.
2. Upload every file and folder in here (drag and drop on the repository page works), keeping the folder structure. Include the empty `.nojekyll` file.
3. In the repository go to **Settings > Pages**. Under "Build and deployment", pick **Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
4. After a minute the site is live at `https://YOUR-USERNAME.github.io/clinical-connectomics-lab/`.

Tip: if you name the repository `YOUR-USERNAME.github.io`, the site lives at the root `https://YOUR-USERNAME.github.io/`.

## Custom domain later

1. Buy the domain (e.g. `clinicalconnectomics.org`).
2. In **Settings > Pages > Custom domain**, enter it. GitHub adds a `CNAME` file to the repo.
3. At your domain registrar, add the DNS records GitHub lists (four `A` records for the apex domain, or a `CNAME` record pointing `www` to `YOUR-USERNAME.github.io`).
4. Back in Settings > Pages, tick **Enforce HTTPS** once it becomes available.

Before launch, check with UF Health / College of Medicine communications whether they want UF branding or a ufl.edu address.

## Still to do

- [ ] Full author lists for the BMJ Neurology Open paper and the MDCP reply (`js/data.js`, marked TODO)
- [ ] Add papers not listed yet (e.g. the 2026 Movement Disorders paper)
- [ ] Names and photos for the research assistant and undergraduate
- [ ] PI photo, campus photos
- [ ] Google Scholar / ORCID links
- [ ] Final lab name
