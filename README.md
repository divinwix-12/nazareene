# Church of the Nazarene, Gatenga: website

A multi-page static website for the Church of the Nazarene in Gatenga (Kicukiro, Kigali, Rwanda).
No build step: open `index.html` in a browser, or host the folder on any static host (GitHub Pages, Netlify, etc.).

## Pages

| File | Contents |
| --- | --- |
| `index.html` | Hero, about intro, scroll-driven 3D Bible, ministries slider, global stats, Instagram strip |
| `about.html` | Story and timeline, mission and vision, core values, logo meaning, Nazarene Essentials, beliefs, leadership |
| `ministries.html` | Worship, NYI, NDI, children, NMI, NCM, plus the Be · Do · Go band |
| `gallery.html` | Photo grid with lightbox and an Instagram call-to-action |
| `visit.html` | What to expect, map and location, FAQ |

## Palette

```css
--mint-cream: #f7fff7ff;
--green: #217d26ff;
--graphite: #343434ff;
--bright-gold: #ffda1fff;
```

Type: **Inter Tight** for headings and body, **Instrument Serif** (italic) for accents. Both are self-hosted in `assets/fonts/`.

## Adding photos (from Instagram @nazarene_gatenga)

Every image slot shows a designed placeholder until a photo with the matching file name is put in `assets/img/`.
Nothing else needs to change. The site picks the photo up automatically and applies the house treatment:
black and white with high contrast, plus a green tint that fades to full colour on hover. Photos therefore match
even if they were shot in different light.

| File name | Where it appears |
| --- | --- |
| `hero.jpg` | Home: full-screen hero (landscape, at least 2000px wide) |
| `intro-1.jpg`, `intro-2.jpg`, `intro-3.jpg` | Home: "Your church family" section |
| `ministry-worship.jpg`, `ministry-youth.jpg`, `ministry-discipleship.jpg`, `ministry-children.jpg`, `ministry-missions.jpg`, `ministry-compassion.jpg` | Home slider and the Ministries page |
| `visit.jpg` | "Join us" banners (Home, About, Ministries, Visit) |
| `gallery-01.jpg` … `gallery-24.jpg` | Gallery page (the first six also appear on Home) |
| `about-hero.jpg`, `story.jpg` | About page |
| `ministries-hero.jpg` | Ministries page header |
| `visit-hero.jpg` | Visit page header |
| `team/leader-1.png` … `team/leader-4.png` | About → "Meet our leaders" (**transparent cut-out PNGs**) |

The **Meet our leaders** section stays hidden until at least one `team/leader-N.png` exists.
Edit the names and roles in `about.html` (search for "Pastor’s name").

The photos currently in `assets/img/` come from the church's Instagram (@nazarene_gatenga). The pastor's cut-out
(`team/leader-1.png`) was made from the "Sunday Service" poster, with the background removed.

## Content to confirm

- Service times. These come from the Instagram poster: "Every Sunday from 8:00 AM to 11:00 PM". The site shows **8:00 – 11:00 AM**, assuming "PM" was a typo.
- The exact map pin. The map currently shows the Gatenga area (`visit.html`, the `iframe` `src`).
- The local story of the Gatenga congregation, such as its founding year (`about.html` → "Our story" timeline).
- Other leaders' names, roles and portraits (`about.html`, `team/leader-2.png` … `leader-4.png`).

Denomination content (mission, vision, core values, Nazarene Essentials, beliefs, history, statistics and ministries)
comes from [nazarene.org](https://nazarene.org/). The logo files in `assets/img/` come from the official
[Church of the Nazarene logo page](https://nazarene.org/logo/).

## Tech

- `assets/css/style.css`: all styles, with design tokens at the top
- `assets/js/main.js`: all interaction (GSAP, ScrollTrigger, SplitText and Lenis are vendored in `assets/vendor/`)
- Honours `prefers-reduced-motion`: smooth scroll, pinning and reveals switch off
- Bible verses use the World English Bible (public domain)
