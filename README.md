# Seamless

A personal, local-only editor for seamless Instagram carousels and collages.

## Run it

```bash
npm install
npm run app
```

Open http://localhost:5199 and install it from Chrome (the ⊕ icon in the address bar) so it gets its own window and its storage is protected.

## Keep the address fixed

Projects and photos live in the browser storage of `http://localhost:5199`. A different port or host is a different, empty storage, so always use that exact URL.

The dev server (`npm run dev`, port 5198) uses its own separate scratch data.
