# GTM Compass | Andrew Park

[Visit GTM Compass](https://andy-park.github.io/compass/) · [Explore the toolkit](https://github.com/andy-park/gtm-compass)

![Pixel-art compass against a blue mountain landscape](assets/images/compass-1280.webp)

A personal product marketing portfolio and interactive starting point for founders and teams using AI to work through go-to-market decisions.

## About this repository

This repository contains the website. The frameworks, guides, templates, and AI instructions live in the separate [GTM Compass toolkit](https://github.com/andy-park/gtm-compass).

- Choose a GTM stage and copy a suggested prompt into your preferred AI assistant.
- Explore selected work and writing by Andrew Park.
- Responsive layout, light and dark themes, keyboard-accessible controls, and manual clipboard fallback.

## Implementation

Plain HTML, CSS, and JavaScript, with no application server, build step, account creation, or AI API integration. The website is hosted by GitHub Pages.

```sh
python3 -m http.server 8000
```

Open [localhost:8000](http://localhost:8000/). Clipboard access requires a supported secure context (HTTPS or localhost). If copying is unavailable, manually select and copy the prompt.

GitHub Pages publishes the repository root on `main`. When changing the site URL, update the canonical and social-sharing metadata in `index.html`.

## Privacy and feedback

The site generates prompts locally and stores theme preference in browser local storage. It does not itself send prompts to an AI provider or include an analytics tracker. GitHub Pages hosts the site; Google Fonts serves the typeface. External destinations and AI providers have their own privacy policies.

Report non-sensitive website issues in [GitHub Issues](https://github.com/andy-park/compass/issues). See [SECURITY.md](SECURITY.md) for private vulnerability reporting.

The project is independent and is not affiliated with or endorsed by Andrew's employer. Website content, artwork, and branding are not offered under a general reuse license.
