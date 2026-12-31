# Nick Alexander — website

## Quick start

Run these from the project folder.

| What you want | Command |
|---|---|
| See changes as you edit | `npm run dev`, then open http://localhost:5173 |
| Stop it | Ctrl+C in the terminal |
| Check what will go live (the production build) | `npm run build && npm run preview` |
| Check phone layout | Works on the dev server or the production preview. Open it in Chrome, press Cmd+Option+I then Cmd+Shift+M, set width to about 390px |

Nothing goes live until it is committed and pushed to `main`. More detail is in `_context/wiki/`.

---

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
