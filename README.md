# Notes

A React notes app that saves notes and theme settings in the browser. There is no backend or database.

## Run locally

Requires Node.js 20.19+ or 22.12+:

```bash
npm install
npm run dev
```

Run `npm run build` to build the app.

## Note data

Notes are stored as an array in localStorage. Each note has:

```js
{ id: 'unique-id', title: 'A title', content: 'Note text', updatedAt: 1730000000000 }
```

`id` is a unique ID and `updatedAt` is a timestamp in milliseconds.

## Deployment

On Netlify, use `npm run build` as the build command and `dist` as the publish directory. The redirect file lets note links work on refresh.

Notes stay in the browser where they were created. Clearing browser data deletes them, and a note link does not share its contents. The quote feature requires an internet connection.

## AI use

GitHub Copilot helped with the React code, routing, localStorage, quote API, Tailwind styling, deployment setup, and this README.