# Mohammad Javad Pirhadi — Personal Website

A responsive, multi-page personal research and engineering portfolio built with plain HTML, CSS, and JavaScript. No framework or build step is required.

## Pages

- `index.html` — Home and profile overview
- `research.html` — Research interests and selected work
- `publications.html` — Publications
- `experience.html` — Professional and research experience
- `education.html` — Education
- `honors.html` — Honors and awards
- `teaching.html` — Teaching and mentoring
- `news.html` — Chronological news timeline
- `news/*.html` — Standalone pages for each news item

## Add images to News

The News timeline includes editable image placeholders. Put each image in `assets/news/` using the filenames listed in `assets/news/README.md`. The timeline and the standalone update page both use the same image file, so adding it once updates both places. The CVT5 acceptance item intentionally has no image slot.

## Update the portrait

Replace `assets/Pirhadi-pic.jpg` with another image using the same filename to update the home-page portrait. The current frame is set to the image's 3:4 aspect ratio.

## Publish with GitHub Pages (static HTML; no Jekyll required)

This portfolio is plain HTML, CSS, and JavaScript. The empty `.nojekyll` file in the repository root tells GitHub Pages to publish these files directly instead of passing them through Jekyll. This avoids unnecessary Jekyll plugins and GitHub-metadata API requests.

1. Create a public repository named `mohammadjavadpirhadi.github.io`.
2. Upload the **contents** of this folder to the repository root (not the enclosing `mj-pirhadi-portfolio` folder). Make sure the empty `.nojekyll` file is at the repository root, alongside `index.html`.
3. In **Settings → Pages**, choose **Deploy from a branch**, select `main`, and choose `/ (root)`.
4. Commit and push the change. GitHub Pages should publish the static files without running a Jekyll build.
5. The site will be available at `https://mohammadjavadpirhadi.github.io/`.

If you still see a Jekyll build in Actions after adding `.nojekyll`, check whether the repository has a custom workflow that explicitly runs `jekyll-build-pages` or `jekyll build`; the `.nojekyll` marker does not disable a separately configured workflow. In that case, remove or change that workflow and keep the Pages source set to **Deploy from a branch**.

The footer retains the site's copyright notice and credits ChatGPT as a development tool.
