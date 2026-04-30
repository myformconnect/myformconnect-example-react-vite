# Developer Portfolio Template

<div align="center">
  <img src="./template-preview.png" alt="Portfolio template preview — light and dark sections" width="920" style="max-width: 100%; height: auto;" />
</div>

A modern, production-ready **personal portfolio** for developers, built with **React + Vite + TypeScript** and powered by [**MyFormConnect**](https://myformconnect.io/?utm_source=github&utm_medium=readme&utm_campaign=portfolio-template&utm_content=intro) for the contact form (no backend needed).

- Polished hero, about, skills, projects, and contact sections
- First-class **dark mode** with a toggle that respects OS preference and persists across visits
- Fully responsive, accessible defaults, and a clean design system you can theme via CSS variables
- All your content lives in **one config file** — no need to dig through components
- One-command **GitHub Pages** deploy to your own repo's `gh-pages` branch

> Forms by [MyFormConnect](https://myformconnect.io/?utm_source=github&utm_medium=readme&utm_campaign=portfolio-template&utm_content=callout) — sign up at [myformconnect.io](https://myformconnect.io/users/sign_up?utm_source=github&utm_medium=readme&utm_campaign=portfolio-template&utm_content=callout-signup), get a Form UUID, paste it in, and your contact form just works.

---

## Table of Contents

1. [Quickstart (TL;DR)](#quickstart-tldr)
2. [Prerequisites](#prerequisites)
3. [Step 1 — Install Node via nvm](#step-1--install-node-via-nvm)
4. [Step 2 — Fork this repo](#step-2--fork-this-repo)
5. [Step 3 — Clone your fork](#step-3--clone-your-fork)
6. [Step 4 — Install and run locally](#step-4--install-and-run-locally)
7. [Step 5 — Customize your portfolio](#step-5--customize-your-portfolio)
8. [Step 6 — Configure MyFormConnect](#step-6--configure-myformconnect)
9. [Step 7 — Build and deploy to GitHub Pages](#step-7--build-and-deploy-to-github-pages)
10. [Project structure](#project-structure)
11. [Available scripts](#available-scripts)
12. [Troubleshooting](#troubleshooting)
13. [Credits](#credits)

---

## Quickstart (TL;DR)

```bash
# 1) Fork this repo on GitHub, then clone YOUR fork:
git clone https://github.com/<your-username>/myformconnect-example-react-vite.git
cd myformconnect-example-react-vite

# 2) Use the project's Node version:
nvm install
nvm use

# 3) Install and run:
cd app
npm install
npm run dev
```

Open `http://localhost:5173` and start editing `app/src/portfolio.config.ts`.

---

## Prerequisites

You need:

- A **GitHub account** — [sign up](https://github.com/join)
- **Git** — [install](https://git-scm.com/downloads)
- **nvm** (Node Version Manager) — installs Node + npm together
- A **MyFormConnect** account (free) — [sign up](https://myformconnect.io/users/sign_up?utm_source=github&utm_medium=readme&utm_campaign=portfolio-template&utm_content=prereq)

---

## Step 1 — Install Node via nvm

If you already have Node 20+ installed, you can skip this step.

### macOS / Linux

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
```

Then close and reopen your terminal (or `source ~/.zshrc` / `source ~/.bashrc`).

### Windows

Use **nvm-windows**: <https://github.com/coreybutler/nvm-windows/releases>

### Verify and install Node

```bash
nvm --version           # confirm nvm is installed
nvm install             # uses the version from .nvmrc in this repo
nvm use                 # activates that version

node -v                 # should print v20.x.x
npm -v                  # should print 10.x.x
```

---

## Step 2 — Fork this repo

1. Go to the original repo on GitHub: <https://github.com/myformconnect/myformconnect-example-react-vite>
2. Click the **Fork** button (top-right) and create a fork under your own account.
3. Once forked, you'll have your own copy at `https://github.com/<your-username>/myformconnect-example-react-vite`.

> Forking gives you your own GitHub repo to push to and to deploy from. You'll edit and host **your fork**, not the original.

---

## Step 3 — Clone your fork

Clone **your fork**, not the original.

```bash
git clone https://github.com/<your-username>/myformconnect-example-react-vite.git
cd myformconnect-example-react-vite
```

The repo ships on the **`gh-pages`** branch (which is also the branch GitHub Pages will serve from). Stay on this branch for the typical workflow described below.

---

## Step 4 — Install and run locally

All app code lives in the `app/` folder.

```bash
cd app
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`). The site supports hot-reload — edits show up instantly.

---

## Step 5 — Customize your portfolio

All your personal content lives in a single file:

**`app/src/portfolio.config.ts`**

Edit:

- `profile` — your name, role, location, tagline, bio, avatar, resume URL, email
- `socials` — GitHub, LinkedIn, Twitter, etc.
- `skills` — grouped tech stack chips
- `projects` — your project cards (title, description, image, tags, live + source URLs)

### Replace images

Drop your own images into `app/public/images/` and update the paths in `portfolio.config.ts`.

The template ships with placeholder SVGs so the site looks complete out of the box:

```
app/public/images/
├── avatar.svg
├── project-1.svg
├── project-2.svg
└── project-3.svg
```

You can use any image format Vite supports (`.png`, `.jpg`, `.webp`, `.svg`, etc.). Reference them with a relative path:

```ts
image: './images/my-project.png'
```

### Tweak the theme

Colors, radii, and shadows are CSS variables in `app/src/App.css` under `:root[data-theme='light']` and `:root[data-theme='dark']`. Change a few tokens to make it your own.

### Update the page title and meta

Edit `<title>` and `<meta name="description">` in `app/index.html`.

---

## Step 6 — Configure MyFormConnect

The contact form posts directly to MyFormConnect — no server, no API keys.

1. Sign up at <https://myformconnect.io/users/sign_up?utm_source=github&utm_medium=readme&utm_campaign=portfolio-template&utm_content=step6-signup>.
2. In your MyFormConnect dashboard, **add your domain** (e.g. `https://<your-username>.github.io`).
3. Create a new **Contact** form and copy its **Form UUID**.
4. Open `app/src/mfc.ts` and replace the placeholder:

   ```ts
   export const MFC = {
     // ...
     contactFormUuid: 'YOUR_CONTACT_FORM_UUID', // ← replace this
   } as const
   ```

5. While developing locally, enable **Allow Local Development** in your form's settings so submissions from `localhost` are accepted. Disable it before going live.

Docs: <https://myformconnect.io/docs/getting-started?utm_source=github&utm_medium=readme&utm_campaign=portfolio-template&utm_content=step6-docs>

---

## Step 7 — Build and deploy to GitHub Pages

This template hosts directly from your fork — **no GitHub Actions, no extra services**. The deploy flow is:

1. Build the Vite app inside `app/`.
2. Copy the build output (`app/dist/`) to the **repo root** (where GitHub Pages serves from).
3. Commit and push.

### Build and stage the site

You can run the two steps separately:

```bash
cd app
npm run build              # produces app/dist/
npm run publish:ghpages    # copies app/dist/ -> repo root
```

…or chain them with the one-command shortcut:

```bash
cd app
npm run deploy             # build + publish:ghpages in one shot
```

The publish script:

- Preserves `app/`, `README.md`, `template-preview.png`, `.git`, `.gitignore`, `.nvmrc`, `.github/`, `LICENSE`, and `CNAME` (if present) at the repo root.
- Replaces everything else with the new build.
- Auto-creates a `.nojekyll` file at the repo root — this tells GitHub Pages to skip Jekyll processing so files starting with `_` (Vite's chunk naming) are served correctly.

### Commit and push

From the **repo root**:

```bash
cd ..
git add .
git commit -m "Deploy portfolio"
git push origin <branch>
```

Replace `<branch>` with `gh-pages` for the project-page flow (default below) or `main` for the user-page flow.

### Pick your hosting flow

There are two common ways to host the site. Pick one:

#### A) Project page (default) — `<username>.github.io/<repo-name>/`

Easiest. Works with any repo name. The default `gh-pages` branch flow.

1. Push the build to the **`gh-pages`** branch:
   ```bash
   git push origin gh-pages
   ```
2. Go to **Settings → Pages** in your fork on GitHub.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Set the branch to **`gh-pages`** and the folder to **`/ (root)`**, then save.
5. Your site will be live at:
   ```
   https://<your-username>.github.io/<repo-name>/
   ```

#### B) User / Organization page — `<username>.github.io/`

For hosting at the apex GitHub Pages URL with no subpath.

1. **Rename your fork** to exactly `<username>.github.io` (Settings → General → Rename).
2. Build and stage as above (`npm run deploy`), but push to **`main`** instead of `gh-pages`:
   ```bash
   git push origin main
   ```
3. Go to **Settings → Pages** and set **Branch: `main`, Folder: `/ (root)`**.
4. Your site will be live at:
   ```
   https://<your-username>.github.io/
   ```

> Make sure the domain you add in MyFormConnect matches the live origin exactly (without trailing path), e.g. `https://<your-username>.github.io`.

### Custom domain (optional)

Use your own domain instead of (or in addition to) the `github.io` URL.

1. Create a `CNAME` file at the **repo root** containing **just your domain on one line**, no protocol, no path:

   ```bash
   # at repo root
   echo "portfolio.example.com" > CNAME
   git add CNAME && git commit -m "Add custom domain"
   git push
   ```

   The file content should look like:

   ```
   portfolio.example.com
   ```

2. Configure DNS as described in [GitHub's custom domain docs](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site):
   - **Subdomain** (`portfolio.example.com`): add a `CNAME` DNS record pointing to `<your-username>.github.io`.
   - **Apex** (`example.com`): add four `A` records pointing to GitHub's Pages IPs (listed in the GitHub docs).

3. In **Settings → Pages**, enter the custom domain and tick **Enforce HTTPS** once the cert is issued.

The publish script preserves `CNAME` between deploys, so you only need to set it up once.

---

## Project structure

```
.
├── README.md                    ← you are here
├── template-preview.png         ← README preview image
├── .nvmrc                       ← Node version pin
└── app/                         ← Vite + React + TS source
    ├── index.html               ← page shell, meta, theme bootstrap
    ├── public/
    │   ├── favicon.svg
    │   └── images/              ← your portfolio images
    ├── src/
    │   ├── App.tsx              ← root layout + theme wiring
    │   ├── App.css              ← design tokens (light + dark)
    │   ├── index.css            ← base reset
    │   ├── main.tsx             ← React entry
    │   ├── mfc.ts               ← MyFormConnect config (Form UUID)
    │   ├── portfolio.config.ts  ← your content lives here
    │   ├── hooks/
    │   │   └── useTheme.ts      ← theme state + persistence
    │   └── components/          ← Header, Hero, About, Skills, Projects, Contact, Footer, ThemeToggle
    ├── scripts/
    │   └── publish-ghpages.mjs  ← copies dist/ to repo root
    ├── vite.config.ts
    ├── package.json
    └── tsconfig.json
```

After running `npm run publish:ghpages`, the build output (`index.html`, `favicon.svg`, `assets/`, `images/`) lands at the repo root for GitHub Pages to serve.

---

## Available scripts

Run inside `app/`:

| Script                       | What it does                                                  |
| ---------------------------- | ------------------------------------------------------------- |
| `npm run dev`                | Start the Vite dev server with hot-reload                     |
| `npm run build`              | Type-check and build for production into `dist/`              |
| `npm run preview`            | Preview the production build locally                          |
| `npm run lint`               | Run ESLint                                                    |
| `npm run publish:ghpages`    | Copy `dist/` to the repo root (also writes `.nojekyll`)       |
| `npm run deploy`             | One-shot: `build` + `publish:ghpages` (still need to commit + push) |

---

## Troubleshooting

**Form submissions show an error in dev**
Enable **Allow Local Development** in the MyFormConnect form's settings, or test the form on your deployed site.

**Form submissions silently fail in production**
Make sure the **domain** you added in MyFormConnect exactly matches the live origin (e.g. `https://<your-username>.github.io`). HTTPS matters.

**GitHub Pages shows a 404**
Confirm Pages is set to **Branch: `gh-pages`, Folder: `/ (root)`** in your fork's settings. Then push another commit to trigger a rebuild.

**Assets 404 on Pages**
This template uses `base: './'` in `vite.config.ts` so assets work whether the site is hosted at the repo root or a subpath. If you change `base`, redeploy.

**Wrong Node version**
Run `nvm use` from the repo root. The version is pinned in `.nvmrc`.

**Lockfile or `node_modules` issues**
```bash
cd app
rm -rf node_modules package-lock.json
npm install
```

---

## Credits

- Built with [Vite](https://vitejs.dev/) and [React](https://react.dev/)
- Forms powered by [MyFormConnect](https://myformconnect.io/?utm_source=github&utm_medium=readme&utm_campaign=portfolio-template&utm_content=credits) — easy form backends without writing servers
- Deployed to [GitHub Pages](https://pages.github.com/)

If this template helped you ship your portfolio, a star on the repo and a shout-out to MyFormConnect goes a long way.
