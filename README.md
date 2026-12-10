# Aryaman Behera — Personal Website

A responsive, static personal portfolio website. It uses plain HTML, CSS and JavaScript, so there is no build step, framework, package manager or paid service required.

## Preview locally

1. Extract the ZIP.
2. Open `index.html` in a browser.
3. For a local server, run `python -m http.server 8000` in this folder and visit `http://localhost:8000`.

## Before publishing — important checklist

1. Open `script.js` and replace `hello@example.com` with an email address you are comfortable making public. Or leave it as-is until you decide.
2. Add your public Instagram, YouTube, LinkedIn and GitHub URLs in `SITE_SETTINGS.socials` if you want them added later. They are currently blank and not displayed.
3. Review every biography and experience statement in `index.html`. Keep only claims that are accurate and that you are comfortable making public. Add exact event names, dates, project details and evidence links when ready.
4. Replace `https://yourdomain.com/` in `sitemap.xml` with your real domain after you buy one. Update the sitemap comment in `robots.txt` with the same URL.
5. Replace the social preview graphic in `assets/social-preview.svg` if you want a personal photograph or custom artwork.
6. Search the files for `example.com` and `yourdomain.com` to ensure no placeholders remain.

## Deploy to Netlify

### Easiest: manual deploy

1. Sign in to Netlify.
2. Choose **Add new site** → **Deploy manually** (or drag-and-drop deploy).
3. Drag the extracted `aryaman-personal-site` folder into the deploy area.
4. Netlify will provide a temporary `*.netlify.app` address.

### Git-based deploy

1. Create a GitHub repository and upload the contents of this folder.
2. In Netlify, choose **Add new site** → **Import an existing project**.
3. Connect the repository. Set the publish directory to `.`. There is no build command.

## Search engine setup after launch

- Add and verify the live domain in [Google Search Console](https://search.google.com/search-console).
- Submit `https://YOUR-DOMAIN/sitemap.xml` after replacing the placeholder.
- Make sure the site is publicly accessible and not blocked from indexing.
- Search indexing and appearance are controlled by Google; this site cannot guarantee a particular result or AI Overview.

## Editing the site

- `index.html`: text, sections, page title, SEO description and structured data.
- `styles.css`: colours, layout, typography and responsive design.
- `script.js`: email setting and mobile navigation.
- `assets/`: favicon and social preview graphic.

## Privacy note

This is a public website. Do not publish your home address, personal phone number, private school records, date of birth or other information you do not want indexed. The current site intentionally uses only broad location information and does not include a phone number or street address.
