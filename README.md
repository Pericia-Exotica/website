# Website

Static version of carolinamagro.pt, made for GitHub Pages. Plain HTML, CSS and JavaScript, with no build step.

## Publish

In **Settings > Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`. All links are relative, so the site works at `https://pericia-exotica.github.io/website/` and on a custom domain.

## Edit

- **Text:** each page is its own `index.html` (`sobre-mim/`, `servicos/`, and so on). The menu and footer are repeated in every page. The clinics appear on the home page and in `onde-me-encontrar/`.
- **English version:** the same six pages are in `en/` (`en/about/`, `en/services/`, and so on). Make each text change in both languages. The EN/PT link in the header connects each page to its translation.
- **Colours and fonts:** the variables at the top of `assets/css/site.css`.
- **Logo and photos:** `assets/img/`. Keep the file name to replace an image everywhere.
- **Contact form:** GitHub Pages can't process forms, so the form is in `onde-me-encontrar/index.html` and `en/where-to-find-me/index.html` but hidden. The comment above it says how to turn it on with a form service.

## Preview

    python3 -m http.server

Then open http://localhost:8000.

## Credits

Gloock and Hanken Grotesk (SIL Open Font License, see `assets/fonts/`) and Font Awesome Free icons (CC BY 4.0).
