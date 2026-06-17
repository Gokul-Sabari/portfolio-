# Gokul Sabari K — Portfolio

A React + Vite portfolio site. Clean, content-first, "Google engineer" style —
no templated hero gradients, metrics presented like a real engineering dashboard.

## Run it locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

## Deploy free on GitHub Pages

### 1. Push this project to a GitHub repo

```bash
git init
git add .
git commit -m "Portfolio site"
git branch -M main
git remote add origin https://github.com/<your-username>/portfolio.git
git push -u origin main
```

Replace `<your-username>` with your actual GitHub username. Name the repo
`portfolio` (or anything — just update `vite.config.js` to match, see below).

### 2. Match the base path to your repo name

Open `vite.config.js`. The `base` field MUST match your repo name:

```js
export default defineConfig({
  plugins: [react()],
  base: '/portfolio/',   // <-- change 'portfolio' to your repo name
})
```

If you instead create a repo literally named `<your-username>.github.io`
(a "user site"), set `base: '/'` instead — that repo gets served at the
domain root with no sub-path.

### 3. Deploy

```bash
npm run deploy
```

This runs `vite build` then pushes the `dist/` folder to a `gh-pages` branch
using the `gh-pages` package (already in `package.json`).

### 4. Turn on Pages in GitHub

In your repo: **Settings → Pages → Source → Deploy from a branch → `gh-pages` / root**.
Save. Wait 1–2 minutes.

Your site is now live at:

```
https://<your-username>.github.io/portfolio/
```

or, if you used the `<your-username>.github.io` repo name:

```
https://<your-username>.github.io/
```

### Re-deploying after edits

```bash
npm run deploy
```

That's it — no separate domain purchase, no hosting bill. GitHub Pages is
free indefinitely for public repos.

## Want a real custom domain (still free)?

Two free options if you want something other than `github.io`:

- **`.is-a.dev` / `.js.org` / similar community subdomains** — free, but
  require a PR to a public registry and only work for tech-relevant names
  (e.g. `gokulsabari.is-a.dev`).
- **Freenom-style free TLDs** — generally unreliable for resumes/professional
  use; not recommended for something you're sending to HR.

The realistic best path for "free + professional" is the `github.io`
subdomain from the steps above — recruiters are used to seeing it and it
signals you know GitHub Pages, which is itself a small positive signal for
an engineering candidate.

If you later want a real `.com`/`.dev` (cheap, not free — roughly $10–15/yr),
buy it from any registrar and point its DNS to GitHub Pages via a `CNAME`
file in `public/` — ask me when you're ready and I'll set that up.

## Project structure

```
src/
  data.js              All resume content lives here — edit this to update copy
  components/
    Nav.jsx
    Hero.jsx
    ImpactStrip.jsx     The metrics "dashboard" strip under the hero
    Experience.jsx
    Projects.jsx
    Stack.jsx
    Contact.jsx
  App.jsx
  index.css             Design tokens (colors, fonts, spacing)
public/
  Gokul_Sabari_K_Resume.pdf   Linked from the nav "Resume" button
```

To update any content (new job, new project, new metric), edit `src/data.js` —
no need to touch component files.
