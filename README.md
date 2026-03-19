# SONIQUE 🎵

> The last music app you'll ever need.

**Built by Rifat Radli Hidayat**

---

## Overview

SONIQUE is a premium, offline-first music player web app. Free forever, no ads, no tracking.

- ✅ 100% Free
- ✅ Works Offline (drag & drop your files)
- ✅ No Ads, No Tracking
- ✅ Supports MP3, FLAC, WAV, AIFF, OGG, AAC, M4A
- ✅ 10-Band Equalizer
- ✅ Shuffle, Repeat, Crossfade
- ✅ Keyboard shortcuts
- ✅ Beautiful high-end UI

---

## Deploy to GitHub Pages

### Step 1: Create a GitHub repository
```bash
git init
git add .
git commit -m "Initial commit — SONIQUE"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/sonique.git
git push -u origin main
```

### Step 2: Enable GitHub Pages
1. Go to your repo → **Settings** → **Pages**
2. Under **Source**, select **GitHub Actions**
3. The workflow in `.github/workflows/deploy.yml` will auto-deploy on every push to `main`

Your site will be live at: `https://YOUR_USERNAME.github.io/sonique/`

---

## Deploy to Vercel

### Option A: Via Vercel CLI
```bash
npm i -g vercel
vercel
```
Follow the prompts. The `vercel.json` is already configured.

### Option B: Via Vercel Dashboard
1. Go to [vercel.com](https://vercel.com) → **Add New Project**
2. Import your GitHub repository
3. Framework preset: **Other** (static site)
4. Root directory: `.` (leave default)
5. Click **Deploy**

---

## Run Locally

```bash
npx serve . -p 3000
# Open: http://localhost:3000
```

---

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Space` | Play / Pause |
| `→` | Next track |
| `←` | Previous track |
| `S` | Toggle shuffle |
| `R` | Toggle repeat |

---

## Project Structure

```
sonique/
├── index.html              # Landing page
├── app/
│   └── index.html          # Music player app
├── src/
│   ├── styles/
│   │   └── main.css        # Landing page styles
│   └── components/
│       ├── cursor.js       # Custom cursor
│       ├── animations.js   # Scroll animations
│       └── player-demo.js  # Landing page demo player
├── vercel.json             # Vercel config
├── package.json
├── .gitignore
└── .github/
    └── workflows/
        └── deploy.yml      # GitHub Pages auto-deploy
```

---

© 2025 SONIQUE · Built by **Rifat Radli Hidayat**
