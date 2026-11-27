# Logoo

A tiny logo creator built with plain HTML, CSS and JavaScript. No build step, no dependencies.

Place dots on a 4x4, 6x6 or 8x8 grid, size each dot independently, and let the goo effect blend neighbouring dots together. Export the result as SVG or PNG.

## Run locally

Open `index.html` in a browser, or serve the folder:

    python3 -m http.server 8000

## Deploy to GitHub Pages

1. Create a new repository and push these files to the `main` branch.
2. Go to **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Your site will be live at `https://<username>.github.io/<repo>/` after a minute or so.

## Files

- `index.html` page structure
- `style.css` dark/light themes and layout
- `script.js` grid, goo geometry and SVG/PNG export
