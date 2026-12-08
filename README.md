# Notes

A simple React notes app. Notes and the selected theme are stored in this browser's localStorage; there is no database or application backend. Data is specific to the browser and device, and clearing site data removes it.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Run `npm run build` to create a production build and `npm run preview` to preview it.

## Note data

Notes are stored as a JSON array under the `notes` localStorage key. Each note has this shape:

```js
{ id: 'unique-id', title: 'A title', content: 'Note text', updatedAt: 1730000000000 }
```

`id` is a UUID, and `updatedAt` is a Unix timestamp in milliseconds. The `theme` key stores either `"light"` or `"dark"` as a JSON string.

## Routes and deployment

The home route shows an empty state, `/notes/:noteId` opens a note, and `/settings` controls appearance and deletion. The quote button requests a random quote from `https://dummyjson.com/quotes/random`; an internet connection is needed for that feature.

For Netlify, connect this repository, use `npm run build` as the build command, and set `dist` as the publish directory. `public/_redirects` supplies the SPA fallback so direct links and refreshes reach React Router. Notes in a shared link only exist in the browser where they were created; the URL does not transfer their contents.

## AI use

GitHub Copilot assisted with the project setup, React components and contexts, routing, localStorage, API handling, Tailwind styling, deployment configuration, and documentation. Review and understand the implementation before submitting, and follow your course's AI-use rules.