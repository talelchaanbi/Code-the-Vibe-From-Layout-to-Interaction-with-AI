# Code the Vibe – Product Gallery

A simple 3-card product gallery with hover effects, a light/dark theme toggle, and smooth fade-in animations. Built with HTML, CSS, and vanilla JavaScript (no frameworks).

## Features

- 3 responsive product cards with images, titles, and prices
- Hover effects: elevated card + subtle image zoom
- Theme toggle (light/dark) with system preference detection and localStorage persistence
- Smooth fade-in animations on load/scroll
- Respects `prefers-reduced-motion`

## Files

- `index.html` – Markup for the header, gallery, and footer
- `styles.css` – Theme variables, responsive layout, and animations
- `script.js` – Theme toggle logic and IntersectionObserver fade-in

## Run locally

Just open `index.html` in your browser. If you prefer a tiny dev server:

```bash
# Python 3
python3 -m http.server 5173
# Then open http://localhost:5173 in your browser
```

## How to use

- Click the toggle in the header to switch themes. Your choice is saved for next time.
- Scroll to see the fade-in animations. On devices/browsers with reduced motion enabled, transitions are minimized.

## Credits

- Product photos via [Unsplash](https://unsplash.com/)

## Deploy / GitHub

Initialize git and push to your repo (replace YOUR-REPO-URL):

```bash
git init
git add .
git commit -m "feat: 3-card product gallery with theme toggle and animations"
git branch -M main
git remote add origin YOUR-REPO-URL
git push -u origin main
```

Or, if you have GitHub CLI installed and authenticated:

```bash
gh repo create code-the-vibe-gallery --public --source . --remote origin --push
```
