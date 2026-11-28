# Regev Makes

A workshop log of my weekend projects: woodworking, 3D printing, electronics and CNC.
Each project page covers what I made, what I used, what went wrong and what worked.

The site is available in English and Dutch, with a light and a dark theme.

## Built with

- React 19 and TypeScript, on Create React App
- React Router (hash routing, so it works on GitHub Pages)
- Plain CSS with custom properties for theming
- [Web3Forms](https://web3forms.com/) for the contact form
- Hosted on GitHub Pages

## Running it locally

```bash
npm install
npm start        # dev server on http://localhost:3000
npm test         # unit tests
npm run build    # production build in build/
npm run deploy   # build and publish to GitHub Pages
```

## Project structure

```
public/
  images/<project>/      photos and videos for each project
src/
  Pages/<Project>/       one folder per project
    <Project>.tsx        the page layout and images
    strings.ts           the page's English and Dutch text
  Pages/index.ts         the list of projects, in display order
  Components/            menu bar, cards, specs, contact form, rich text
  Views/                 the home page and the project page frame
  i18n/strings.ts        interface text (menu, buttons, labels) in both languages
  Context/Store.tsx      language and theme, remembered in localStorage
  App.css                colour palette and theme variables
```