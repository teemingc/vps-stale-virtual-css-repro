# Stale component styles after HMR

Reproduction for https://github.com/sveltejs/vite-plugin-svelte/issues/1463

1. `npm install && npm run dev`, then open the page. The heading is blue.
2. Change `blue` to `magenta` in `src/color.txt`.
3. The heading stays blue. Saving `src/App.svelte` or reloading the page makes it magenta.

`vite.config.js` has a postcss plugin that reads `src/color.txt` and reports it as a dependency of every
stylesheet, like `@csstools/postcss-global-data` does. `svelte.config.js` adds a preprocessor that waits
300 ms so the failure happens on every edit. Without it the failure is intermittent.
