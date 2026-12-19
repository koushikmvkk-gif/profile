# Koushik M — Portfolio

A responsive portfolio for robotics, embedded systems, AIoT and edge AI. This is a static site: no build step or framework is required.

## Live site

**https://koushikmvkk-gif.github.io/profile/**

## Publish and update

GitHub Actions deploys the contents of `main` to GitHub Pages whenever a commit is pushed. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions** once. The included workflow handles later deployments.

To preview locally, run `python -m http.server 8000` from the repository root and open `http://localhost:8000`.

## Edit the profile

- Update the text, links, projects, awards, certificates and gallery entries in `data.js`.
- Update layout and styling in `index.html` and `styles.css`; page behavior is in `app.js`.
- Keep image paths in `data.js` aligned with files in `assets/`.
- Add a resume at `assets/resume.pdf` and set the `resume` value in `data.js` when it is ready to share.
