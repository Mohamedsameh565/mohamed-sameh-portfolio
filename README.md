# Mohamed Sameh — Portfolio

Personal portfolio of **Mohamed Sameh**, a React front-end developer. Dark,
orange-accent design with an intro loader, typing role rotator, scroll-driven
statement section, skills, services, four live projects with detail modals,
training & education, and contact cards.

Live projects featured:

- **MOTOHUB** — motorcycle store · https://moto-hub-store.vercel.app
- **beit-home** — property catalogue · https://beit-home-vnrv.vercel.app
- **TWELFTH** — football kit store concept · https://twelfth-tau.vercel.app
- **SAFFRON** — dark restaurant website concept · https://saffron-restaurant-iota.vercel.app

## Tech stack

- React 19 + Vite
- Hand-rolled CSS: one CSS Module per component, CSS variables for the theme
- No extra runtime dependencies

## Run locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Build

```bash
npm run build
npm run preview   # optional: preview the production build locally
```

The production output lands in `dist/`.

## Deploy on Vercel from GitHub

1. Push this project to a GitHub repository.
2. On [vercel.com](https://vercel.com), choose **Add New → Project** and import
   the repository.
3. Vercel detects Vite automatically. Keep the defaults:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Output directory: `dist`
4. Click **Deploy**. Every later push to the main branch redeploys automatically.

No environment variables are needed.

## Project structure

```
public/
  Mohamed-Sameh-CV.pdf     # downloadable CV (hero button)
  favicon.svg              # MS monogram favicon
src/
  assets/                  # portrait + project cover images (imported)
  data/portfolio.js        # projects, skills, services, socials, contact cards
  hooks/useReveal.js       # scroll-reveal IntersectionObserver hook
  components/              # one folder per component: Name.jsx + Name.module.css
    Loader/ Navbar/ Hero/ About/ Statement/ Skills/
    Services/ Projects/ Training/ Contact/ Footer/
    Cursor/ SectionTitle/
  App.jsx                  # page composition + loader timing
  index.css                # theme variables, background, reveal classes
  main.jsx                 # entry point
index.html                 # title, meta description, favicon
```

## Updating content

- **CV:** replace `public/Mohamed-Sameh-CV.pdf` with the new file (keep the same
  name) — the Download CV button points at it.
- **Photo:** replace `src/assets/portrait.jpg`.
- **Project covers:** replace `src/assets/motohub-cover.jpg`,
  `src/assets/beit-home-cover.jpg`, `src/assets/twelfth-cover.jpg`, or
  `src/assets/saffron-cover.jpg`.
- **Text, links, skills, services:** edit `src/data/portfolio.js` — projects,
  skills, services, socials and contact cards all live there.
- **Colors:** edit the CSS variables at the top of `src/index.css`
  (`--orange`, `--bg`, `--text`, …).
