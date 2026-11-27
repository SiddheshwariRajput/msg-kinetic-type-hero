# Kinetic Typography Hero

A responsive, three-file HTML/CSS/JavaScript landing page featuring:
- Letter-by-letter headline reveal with a staggered entrance.
- Animated gradient text using CSS background clipping.
- Rotating circular SVG text badge.
- Scroll-linked headline scaling and manifesto word movement.
- Reduced-motion support and a screen-reader-friendly full headline.
- Responsive layouts for mobile, tablet, laptop, and desktop.

## Files

- `index.html` — page structure and Google Fonts CDN links.
- `style.css` — design tokens, layout, animation, and responsive rules.
- `script.js` — text splitting and scroll interactions.

## Run locally

1. Unzip the project.
2. Open the `msg-kinetic-type-hero` folder.
3. Double-click `index.html` to open it in a browser.

For a local development server, open a terminal in the project folder and run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish to GitHub

Create a **public** GitHub repository named `msg-kinetic-type-hero`. Then, from this folder, run:

```bash
git init
git add index.html style.css script.js README.md
git commit -m "Build kinetic typography hero"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/msg-kinetic-type-hero.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. If Git says that `origin` already exists, use:

```bash
git remote set-url origin https://github.com/YOUR-USERNAME/msg-kinetic-type-hero.git
git push -u origin main
```

## Deploy on Netlify

### Option A — import from GitHub (recommended)

1. Sign in at https://app.netlify.com/.
2. Select **Add new site** → **Import an existing project**.
3. Choose **GitHub** and authorize Netlify if prompted.
4. Select the `msg-kinetic-type-hero` repository.
5. Set **Build command** to blank.
6. Set **Publish directory** to `.` (a single dot).
7. Select **Deploy site**.
8. Wait for the deploy to finish.
9. Open the generated `https://....netlify.app` URL.
10. Test the page on both desktop and a phone.

### Option B — drag and drop

1. Sign in at https://app.netlify.com/.
2. Open the Netlify team dashboard.
3. Drag the unzipped `msg-kinetic-type-hero` folder onto the manual deploy drop area.
4. Wait for the upload and deployment to finish.
5. Open the generated Netlify URL.

## Customize

- Replace the headline text in `index.html`.
- Change colors and spacing in the `:root` variables at the top of `style.css`.
- Change the contact email in `index.html` from `hello@example.com` to your real email.
- Change the title, description, and author metadata in the `<head>` if you publish it under your own name.

## Before submitting

- Check the layout at 360px, 768px, 1024px, and 1440px viewport widths.
- Confirm there is no horizontal scrolling.
- Check the browser console for errors.
- Verify the Google Fonts load while online.
- Capture a clean desktop screenshot around 1440 × 900 pixels for the component thumbnail.
- Keep the repository public if the task reviewer needs to access the source.
