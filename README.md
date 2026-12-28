# Promptilicious

A free library of copy-and-paste texture prompts. Static site: no backend, no sign-up.

Built with React, TypeScript and Vite, with plain CSS and Oxlint.

## Development

```sh
npm install
npm run dev
```

| Command           | What it does                            |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Start the dev server                    |
| `npm run build`   | Type-check and build to `dist/`         |
| `npm run lint`    | Run Oxlint                              |
| `npm run preview` | Serve the production build locally      |

## Adding a prompt

1. Add a square, transparent WebP to `src/assets/textures/`, named after the texture (`jersey-knit.webp` for "Jersey knit").
2. Add the prompt as a text file with the same name to `src/data/prompts/` (`jersey-knit.txt`).
3. Add an entry with its `number` and `name` to `src/data/prompts.ts`.

To change a prompt, edit its text file.
