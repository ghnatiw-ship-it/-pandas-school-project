# Pandas

7-page classroom website about giant pandas.

## Open locally

```bash
cd /Users/grahamhnatiw/Local/Pandas
python3 -m http.server 8020
```

Then open `http://localhost:8020`.

## Deploy on Render

This project is configured as a Render static site in [render.yaml](/Users/grahamhnatiw/Local/Pandas/render.yaml).

1. Push `/Users/grahamhnatiw/Local/Pandas` to a GitHub or GitLab repository.
2. In Render, choose `New` -> `Blueprint`.
3. Connect the repository and create the static site.
4. Render will publish the site from the repo root and assign an `onrender.com` URL.
5. Add a custom domain in the Render dashboard if you want a permanent branded URL.

Render static sites are served over Render's CDN and auto-update on each push. Source: https://render.com/docs/static-sites and https://render.com/docs/blueprint-spec

## GitHub setup

```bash
cd /Users/grahamhnatiw/Local/Pandas
git init
git add .
git commit -m "Initial panda project site"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

After that, connect the GitHub repo to Render using the included `render.yaml`.
