# React localStorage Concepts

A simple Vite + React project that demonstrates localStorage concepts.

## Run

```bash
npm install
npm run dev
```

## Concepts covered

- `localStorage.setItem()`
- `localStorage.getItem()`
- `localStorage.removeItem()`
- `localStorage.clear()`
- Storing strings
- Storing objects with `JSON.stringify()`
- Reading objects with `JSON.parse()`
- Storing arrays/todos
- Persisting UI theme
- Auto-saving form drafts
- Syncing changes between browser tabs using the `storage` event
- Inspecting localStorage values

## Important notes

localStorage only stores strings.

Do not store sensitive data like passwords, tokens, or private user information in localStorage.

localStorage is synchronous, so avoid storing huge amounts of data.
