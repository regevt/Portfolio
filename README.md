# Regev Makes

A log of my projects in woodworking, 3D printing, electronics and CNC.
Each page covers how I built it, what I used and what I learned.

Live at [regevmakes.nl](https://regevmakes.nl).

## Built with

- React 19 and TypeScript, on Create React App
- React Router
- Plain CSS, with a light and a dark theme
- [highlight.js](https://highlightjs.org/) for colored code blocks
- [Web3Forms](https://web3forms.com/) for the contact form
- [GoatCounter](https://www.goatcounter.com/) for counting visits
- Hosted on GitHub Pages

## Commands

```bash
npm install
npm start        # run the site on http://localhost:3000
npm test         # run the tests
npm run images   # prepare new photos (needs ImageMagick)
npm run build    # build the site into build/
npm run deploy   # build and publish to GitHub Pages
```

## Project structure

```
public/
  CNAME                  the site's domain
  images/<project>/      photos and videos for each project
  images/thumbs/         small photos for the cards, made by npm run images
scripts/
  prepareImages.js       shrinks photos, removes metadata, makes thumbnails
  createPages.js         makes an HTML file for each project after a build
src/
  Pages/<Project>/       one folder per project
    <Project>.tsx        the page layout, address, tags and images
    strings.ts           the page's English and Dutch text
  Pages/index.ts         the list of projects, in display order
  Components/            menu bar, cards, specs, contact form, rich text
  Views/                 the home page and the project page frame
  hooks/                 language, theme, screen size and visit counting
  i18n/strings.ts        interface and home page text in both languages
  Context/Store.tsx      language and theme settings
  App.css                colors and theme variables
```

## Adding a project

1. Put the photos in `public/images/<project>/` and run `npm run images`.
   This replaces the photos with smaller ones, so keep the originals elsewhere.
   It handles JPG and PNG only. Remove metadata from videos and GIFs yourself.
2. Copy an existing folder in `src/Pages/` and change its text, `id`, `slug`,
   `projectName`, `image` and `tags`. `projectName` is the photo folder, and
   `slug` is the address: `/project/<slug>`.
3. Add the page to `src/Pages/index.ts`.
4. For a new tag, add its name to `src/i18n/strings.ts`.

## Writing text

| Write | To get |
|---|---|
| `**text**` | bold text |
| `[text](url)` | a link |
| `\n` | a line break |
| `` `code` `` | inline code |
| ```` ```cpp ```` … ```` ``` ```` on separate lines | a code block |

To show a code file, import it and add `{ code, language: "cpp" }` to the
paragraphs, as the Metronome page does.

## Dutch

Dutch is off until its text is proofread. To turn it on, set `DUTCH_ENABLED`
to `true` in `src/Context/Store.tsx`.
