# Jaehun Cho Academic Homepage

Static academic homepage built with pure HTML, CSS, and vanilla JavaScript. No build step is required.

## File Structure

- `index.html`: Page content, sections, and structured metadata.
- `assets/css/style.css`: Responsive light card layout and POSTECH Red (`#A61955`, Pantone 215 C) theme tokens.
- `assets/js/script.js`: Publication filter tabs (`All`, `Published`, `Working Papers`).
- `assets/images/profile-placeholder.svg`: Placeholder portrait image.

## Updating Personal Assets and Links

1. **Profile photo.** Save your photo as `assets/images/profile.jpg` and update the `src` attribute in `index.html` inside `<figure class="avatar-box">`.
2. **Updating CV PDF.** Replace `assets/CV.pdf` whenever you have a newer version of your CV.
3. **Adding a publication.** Duplicate an `<article class="pub-item" data-category="published">` or `data-category="working"` block in `index.html`. If you add a figure thumbnail later, place `<img src="..." alt="..." class="pub-img">` inside `.pub-item` before `.pub-content`.

## Local Preview

Run a local static server from this directory:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Deploying to GitHub Pages

1. Commit your edits and push to the `master` branch of `jhcho0706.github.io`:
   ```bash
   git add .
   git commit -m "Update homepage"
   git push origin master
   ```
2. In repository **Settings > Pages**, confirm **Source** is set to deploy from the `master` branch root (`/`).
3. Your site is live at `https://jhcho0706.github.io`.
