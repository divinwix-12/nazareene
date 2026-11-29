# Church of the Nazarene, Gatenga: website

A multi-page website for the Church of the Nazarene in Gatenga (Kicukiro, Kigali, Rwanda), built with
**Next.js** (App Router, TypeScript) and **Framer Motion**, with **Lenis** smooth scrolling.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to ./out
```

`npm run build` produces a plain static site in `out/` (`output: "export"` in `next.config.ts`). Upload that
folder to any static host: Netlify, Vercel, Cloudflare Pages or GitHub Pages. To preview the build locally,
run `npx serve out`.

## Pages

| Route | Contents |
| --- | --- |
| `/` | Hero, about intro, swipe-to-read 3D Bible, ministries slider, Sunday service, global stats, Instagram strip |
| `/about/` | Story and timeline, mission and vision, core values, logo meaning, Nazarene Essentials, beliefs, leadership |
| `/ministries/` | Worship, NYI, NDI, children, NMI, NCM, plus the Be · Do · Go band |
| `/gallery/` | 24-photo grid with lightbox |
| `/watch/` | Live stream and recent Sunday services from YouTube (Nazarene TV, @nazarenegatenga) |
| `/visit/` | What to expect, map and location, FAQ |

### YouTube

- The player on `/watch/` plays the channel's uploads playlist, so it always starts at the newest service or live stream with no redeploy. **Watch live** opens `youtube.com/@nazarenegatenga/live`, which YouTube sends to the current stream.
- The "Recent services" list (date and preacher) is read from the channel's feed at **build time** (`lib/youtube.ts`). It refreshes on each deploy; if the feed can't be reached, `lib/videos.snapshot.json` is used. To refresh it weekly, add a Vercel Deploy Hook and call it on a schedule.

## Where things live

```
app/                 routes (page.tsx per page), layout, global styles, fonts, favicon
components/
  Transition.tsx     curtain page transitions + logo preloader (first visit per session)
  Motion.tsx         Reveal, RevealGroup, SplitText, WordFill, Media (parallax image), Counter, Marquee
  Bible.tsx          the swipe-to-read 3D Bible (drag, tap, arrows, keyboard)
  Hero.tsx           home hero (frame-to-full-bleed on scroll)
  Sections.tsx       ministries rail, value stack, logo meaning, accordion, gallery + lightbox
  Header.tsx, Footer.tsx, Links.tsx (TLink / magnetic Btn), Blocks.tsx, Mark.tsx
lib/content.ts       ALL text: service times, pastor, ministries, beliefs, values, verses, FAQs
public/img/          photos (from Instagram @nazarene_gatenga) and logo files
```

To change any text, edit `lib/content.ts`. To swap a photo, replace the file in `public/img/` and keep the name.

## Palette and type

```css
--mint-cream: #f7fff7ff;
--green: #217d26ff;
--graphite: #343434ff;
--bright-gold: #ffda1fff;
```

**Inter Tight** for headings and body, **Instrument Serif** italic for accents. Both are self-hosted via `next/font/local`.
In headings, wrap a word in `*asterisks*` (for example `"Plan your *visit*"`) to set it in the serif accent.

## Motion

- Every animation uses Framer Motion: `useScroll` and `useTransform` for scroll-linked effects, plus
  `whileInView`, variants and `AnimatePresence`.
- The Bible is turned by the visitor: swipe or drag across it, tap either half, use the arrows and dots, or press ← →.
  One `page` motion value (0–4) drives the tilt, the cover, each leaf, the captions and the dove.
- `MotionConfig reducedMotion="user"` respects the visitor's reduced-motion setting. The Bible's
  pages then change instantly instead of animating.

## Photos

The photos in `public/img/` come from the church's Instagram (@nazarene_gatenga). They are shown in black and white
with high contrast and turn to colour on hover. The pastor's cut-out (`public/img/team/leader-1.png`) was made from
the "Sunday Service" poster, with the background removed. To add leaders, add entries to `LEADERS` in `lib/content.ts`
and cut-out PNGs in `public/img/team/`.

## Content to confirm

- Service times. The Instagram poster says "Every Sunday from 8:00 AM to 11:00 PM". The site shows **8:00 – 11:00 AM**, assuming "PM" was a typo.
- The exact map pin. The map shows the Gatenga area (`SITE.mapEmbed` in `lib/content.ts`).
- The local story of the Gatenga congregation, such as its founding year (`TIMELINE`).
- Other leaders' names, roles and portraits (`LEADERS`).
- Set `metadataBase` in `app/layout.tsx` once the site has a domain, so link previews use full URLs.

Denomination content (mission, vision, core values, Nazarene Essentials, beliefs, history, statistics and ministries)
comes from [nazarene.org](https://nazarene.org/). The logo mark comes from the official
[Church of the Nazarene logo page](https://nazarene.org/logo/). Bible verses use the World English Bible (public domain).
