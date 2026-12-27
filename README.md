# Smile Khatri: mechanical engineering portfolio

Live at https://skhatri0221.github.io. Plain HTML and CSS, no build step: GitHub Pages serves these files as they are.

| Path | What it is |
| --- | --- |
| `index.html` | Home page and project grid |
| `projects/` | One page per project |
| `about.html` | Bio, experience, skills |
| `assets/style.css` | All styling. Colours and font are at the top |
| `assets/img/` | Compressed images used by the site |
| `assets/video/` | Eclipse flight video |
| `img/` | Full-size originals. Not used by the pages |

## Preview locally

    python -m http.server 8000

Then open http://localhost:8000.

## Add a project

1. Save images to `assets/img/`, ideally WebP and under 1800 px wide. Transparent CAD renders look best on the cards.
2. Copy a page in `projects/`, rename it, and replace the text and images. In each `<figure>`, `--r` is the image's width divided by its height, and `--w` is the widest it should display.
3. In `index.html`, copy a `<a class="card">` block and update it. On the image frame, use class `cad` for renders and `photo` for photos. An optional second image (`built`) shows on hover.
4. Update the Previous and Next links at the bottom of the neighbouring project pages.
