# Inessa's Music Studio — Ready to Deploy

This folder is the complete, built version of your website. To put it on the internet:

## Deploy in 60 seconds

1. Go to https://app.netlify.com/drop
2. Drag this entire folder onto the page
3. Done — your site is live

Netlify will give you a URL like `https://random-name-12345.netlify.app`. You can rename it in the site settings to something cleaner like `inessas-music-studio.netlify.app`.

## Important: Set up the contact form

The contact form needs to be connected to Formspree to actually work. Right now it has a placeholder URL and submissions won't go anywhere. To fix this:

1. Sign up at https://formspree.io using inessanmore@gmail.com
2. Create a new form, copy the form endpoint URL (looks like `https://formspree.io/f/abc123xyz`)
3. Open the file `assets/index-XXXX.js` in a text editor
4. Find: `https://formspree.io/f/YOUR_FORM_ID_HERE`
5. Replace it with your actual Formspree URL
6. Save and re-upload to Netlify

(Or come back to me and I'll rebuild with your URL baked in — much easier.)

## Files in this folder

- `index.html` — the main page
- `favicon.svg` — the gold piano icon for browser tabs
- `assets/` — the JavaScript and CSS that make everything work
- `_redirects` — Netlify routing config
