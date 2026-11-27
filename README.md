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

## Publish with GitHub Pages

1. Create a public repository named `mohammadjavadpirhadi.github.io`.
2. Upload the contents of this folder to the repository root (not the enclosing folder).
3. In **Settings → Pages**, choose **Deploy from a branch**, select `main`, and choose `/ (root)`.
4. The site will be available at `https://mohammadjavadpirhadi.github.io/`.

The footer retains the site's copyright notice and credits ChatGPT as a development tool.
