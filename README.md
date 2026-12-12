# Kuldeep Paint and Wooden Polish Work website

A plain static website: `index.html`, `style.css`, `app.js`, `i18n.js` (English, Hindi and Punjabi text) and `images/`.
There is no build step.

## Put it on Render (free static site)

1. Create a free GitHub account and a new repository, for example `kuldeep-paint-website`.
2. Upload all files in this folder to the repository ("Add file" › "Upload files"), keeping the `images` folder.
3. On render.com: **New** › **Static Site** › connect GitHub › pick the repository.
4. Settings:
   - Build command: leave empty
   - Publish directory: `.`
5. Click **Create Static Site**. Your test link looks like `https://kuldeep-paint.onrender.com`.

Every time you upload changed files to GitHub, Render updates the site by itself.

## Later: use your own domain

In Render, open the site › **Settings** › **Custom Domains** › add `paint-polish.com`, then add the DNS records Render shows at the company where you bought the domain.

## Things to change before going fully live

- Phone number: replace `919803316109` in `index.html` and `i18n.js` (format: country code + number, no spaces, for example `919876543210`).
- Painting rate: `RATE_LO` and `RATE_HI` at the top of `i18n.js`.
