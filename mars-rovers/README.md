# Red Planet Rovers

A multi-page digital exhibit about NASA's Mars Rover Program, built as the final project for a Web Technologies course at UA Little Rock.

**Live site:** https://johnneyland.github.io/ifsc-11003/mars-rovers/

## Pages

| File | What's on it |
| --- | --- |
| `index.html` | Home: intro, program stats, rover cards |
| `rovers.html` | Profiles of Sojourner, Spirit, Opportunity, Curiosity and Perseverance (overview, launch and landing, discoveries, design features, images), plus a comparison table |
| `timeline.html` | Key mission events in order |
| `gallery.html` | 11 NASA photos with filter buttons |
| `mars-101.html` | Mars facts, a weight calculator and an FAQ |
| `about.html` | Design goals, accessibility features, feedback changes, image credits |
| `contact.html` | Contact form (opens the visitor's email app) |
| `404.html` | Custom "page not found" page that GitHub Pages shows for broken links |

## Folder structure

```
mars-rovers/
├── index.html, rovers.html, timeline.html, gallery.html, mars-101.html, about.html, contact.html, 404.html
├── css/styles.css      one external stylesheet (mobile-first, CSS variables)
├── js/main.js          one external script (no inline event handlers)
├── images/             NASA photos + favicon.svg
├── get-images.ps1      downloads the NASA photos (Windows)
└── get-images.sh       downloads the NASA photos (Mac/Linux)
```

## How it works

- **HTML:** every page uses `header`, `nav`, `main` and `footer` landmarks, one `h1`, and headings in order. A skip link is the first thing a keyboard user reaches.
- **CSS:** colors and fonts are CSS variables at the top of `styles.css`, so the design stays consistent. Layouts use Flexbox. The styles are mobile-first: phones get one column, and media queries at 640px and 900px add side-by-side layouts.
- **JavaScript (progressive enhancement):** the site works with JavaScript off. `main.js` adds a `js` class to `<html>` and then adds:
  1. **Menu button:** collapses the navigation on small screens.
  2. **Gallery filter:** buttons that show only one rover's photos.
  3. **FAQ show/hide:** turns each question into a button that opens its answer.
  4. **Mars weight calculator:** multiplies your weight by 0.38.
  5. **Sol counter:** counts Perseverance's days on Mars.

## Images

All photos are public domain from the [NASA Image and Video Library](https://images.nasa.gov). Credits are on `about.html`. No NASA logos are used, and the footer includes the required disclaimer.

## Testing

- W3C Nu HTML Checker: 0 errors on all 8 pages
- axe-core (WCAG 2.1 AA): 0 violations at desktop and mobile widths
- WAVE and Lighthouse: run on the live site (screenshots submitted on Blackboard)

---
This website was created as a student project for educational purposes. NASA is not affiliated with or endorsing this work.
