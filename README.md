# nowicki.ai

Personal portfolio site of Piotr Nowicki: Senior Technology Operations Specialist & AI Champion, DevOps enthusiast.

## Stack

Plain static HTML, CSS and vanilla JS. No build step, no dependencies.

```
index.html      page content
css/styles.css  styles (dark navy / purple / neon-blue theme)
js/main.js      particle-wave background, scroll reveal
assets/         favicon, images
```

## Local preview

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Placeholders

Content marked `[PLACEHOLDER]` (or links with `data-placeholder`) is guessed and must be replaced:
profile photo, LinkedIn URL, e-mail, about text, experience dates, projects, tech stack.

## Hosting (free)

Works on GitHub Pages or Cloudflare Pages as-is (serve the repository root).
For a custom domain on GitHub Pages add a `CNAME` file containing `nowicki.ai` and point DNS to GitHub.
