# Saunak Roy's portfolio

A dark, responsive portfolio built with React and Tailwind CSS. On desktop, the left column holds identity, navigation, and contact links while the right column scrolls through Introduction, Experience, and Projects. Mobile uses a single, naturally scrolling page.

## Development

```sh
npm ci
npm start
```

The development server runs at http://localhost:3000. Pass `-- --no-open` to avoid opening a browser automatically.

## Validation and production

```sh
npm test
npm run build
```

The build writes static assets to `dist/`. The existing GitHub Pages deployment command is `npm run deploy`.

The introduction, résumé experience, project descriptions, and external links live in `src/content.js`. Layout and active section navigation live in `src/App.jsx`; design tokens and responsive rules live in `src/styles.css`.

The `/projects` URL and the existing GitHub Pages 404 redirect both resolve to the homepage's work section. Navigation regression tests cover these links and query parameters.

The desktop content panel is keyboard-focusable and supports native anchor navigation. A reading-position ruler tracks scrolling, and project focus frames work with both pointer and keyboard input. A short CSS fade runs on arrival; reduced-motion preferences disable the fade, smooth scrolling, and transitions. No animation library or portrait is loaded by the page.

Local résumés (`public/*.pdf`) and images (`public/images/`) are ignored by Git and excluded from the production build. The site builds without these files.
