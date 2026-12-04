# Fahad Baig Portfolio Website

This is a GitHub Pages–ready portfolio website built with your real images and contact details.

## Included
- Responsive homepage with rotating hero images
- Filterable photography gallery
- About, services and contact sections
- Download button for your PDF portfolio
- Clean static HTML / CSS / JavaScript — no backend required

## Contact details currently used
- Email: ifahadbaig93@gmail.com
- WhatsApp: +91-9911224141

## How to publish on GitHub Pages
1. Open your GitHub repository.
2. Delete or replace the old website files.
3. Upload **everything inside this folder**.
4. Commit the changes.
5. In GitHub: **Settings → Pages**
6. Under **Build and deployment**, choose:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/ (root)`
7. Save.
8. Wait a minute and refresh your live site.

## Important
Make sure these files are present in the root of the repository:
- `index.html`
- `style.css`
- `script.js`
- `portfolio.json`
- `favicon.svg`
- `assets/`

## How to add more photos
1. Upload your new image files into an appropriate folder inside `assets/images/`.
2. Open `portfolio.json`.
3. Add a new object inside the `photos` array.

Example:
```json
{
  "id": 18,
  "src": "assets/images/events/new-photo.webp",
  "alt": "Short alt text",
  "category": "Events",
  "title": "New Event Photo",
  "description": "One-line description of the image.",
  "featured": false
}
```

## How to add videos later
This build is ready for a video section, but I left it without embedded videos because no video links were provided.

You can later extend `portfolio.json` with YouTube, Vimeo or MP4 entries, or ask for a second version and I can wire them in directly.

## Current category structure
- Events
- Performance
- Sports
- Real Estate
- Travel

## Notes
- I used the images you uploaded in this chat.
- I used your uploaded PDF as the downloadable portfolio.
- I did **not** add LinkedIn because you did not provide it.
- The video section is intentionally a placeholder CTA, not fake content.
