# Naya Indonesia prototype (Mandy Copy)

A copy of the Claude artifact "Naya-Indonesia Prototype (Mandy Copy)", exported on 21 December 2026 (artifact version 1797839404-a363).

## What is in here

- `index.html` and `assets/`: the artifact's 502 files, byte for byte as the artifact serves them.
- This is the **built** version of the app (bundled, minified JavaScript, CSS, images and a database engine). The artifact holds no editable source code (no React/TypeScript files), so there is nothing here to rebuild from.
- `index.html` loads `assets/index-DmaqeTJY.r30.js`, the newest build. Files ending in `.r22` to `.r29` are older builds the artifact kept; the app doesn't load them.
- `assets/pglite-BdRI_ZYT.wasm` is the in-browser database engine. It was too large to download from the artifact, so it was taken from the public `@electric-sql/pglite` 0.3.16 package; its SHA-256 matches the artifact's file exactly.

## Run it

Serve the folder over HTTP (opening the file directly won't load the scripts), for example:

```
npx serve .
```

or

```
python3 -m http.server 8000
```

Then open the address it prints. It needs internet for Google Fonts.
