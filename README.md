# Notes

A simple notes app made with React. Notes and the theme are saved in the browser, so there's no database or backend.

## Run locally

Requires Node.js 20.19+ or 22.12+:

```bash
npm install
npm run dev
```

Use `npm run build` to make the production version.

## How the files work

### index.html

This is the page the browser loads first. It has a `root` element where React puts the app and loads `main.jsx`.

### src/main.jsx

This starts the React app. It wraps the app in the router and the notes and theme providers, so the pages can use them.

### src/App.jsx

This has the sidebar, note editor, settings page, and routes. React Router gives each note its own URL. The sidebar filters the list when searching, and the quote button uses `fetch` to get a quote for a new note.

### src/state.jsx

This keeps notes and the theme in context so components can use them without passing them through props. It uses state for changes and localStorage to keep the data after a reload.

### src/style.css

This loads Tailwind and has a few shared styles for things like buttons and note links. The `dark` styles let the app follow the theme setting.

### package.json and vite.config.js

The package file lists the tools the app needs and the commands to run it. The Vite config turns on the React and Tailwind plugins.

### public/_redirects

This tells Netlify to load the app for other URLs, so a note link can still open when the page is refreshed.

## Note data

Notes are stored as an array in localStorage. Each note looks like this:

```js
{ id: 'unique-id', title: 'A title', content: 'Note text', updatedAt: 1730000000000 }
```

The `id` tells notes apart, and `updatedAt` records when a note was last changed.

## Deployment

For Netlify, use `npm run build` as the build command and `dist` as the publish directory.

Notes only stay in the browser where they were created. Clearing browser data deletes them, and sending someone a note link won't send them the note. The quote button needs an internet connection.

## AI use

GitHub Copilot helped with the React code, routing, localStorage, quote API, Tailwind styling, deployment setup, and this README.