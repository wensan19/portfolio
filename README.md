# Wen San Portfolio

Personal portfolio built with plain HTML, CSS and JavaScript, hosted on GitHub Pages.

## Views

- `index.html`: passport view with collectible stamps, featured projects and all sections
- `simple.html`: plain, easy to read version of the same content

## Editing content

All text is in `data.js`. Images are in `assets/img` and the résumé is `assets/Goh-Wen-San-Resume.pdf`.

To add a DataCamp certificate, add the course title and the id from the end of its statement of accomplishment link to the matching group in the `datacamp` list in `data.js`.

## Run locally

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

Each passport stamp opens its own page (`projects.html`, `experience.html` and so on). Projects are grouped as Work, Hackathons, Personal and School using the `type` field in `data.js`.
