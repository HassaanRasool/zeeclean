import { fileURLToPath } from "node:url";

const oldBrowsers = fileURLToPath(new URL("./postcss-old-browsers.cjs", import.meta.url));

const config = {
  plugins: {
    "@tailwindcss/postcss": {},
    // Browsers from before 2022 ignore everything inside @layer, which left the page with no styling.
    "@csstools/postcss-cascade-layers": {},
    [oldBrowsers]: {},
  },
};

export default config;
