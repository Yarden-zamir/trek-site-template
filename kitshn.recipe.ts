import { cfApp, defineApp } from "kitshn";

// kitshn serves the built `site` folder as a static site.
// Limit: the uploader and the sign-in do not run, so the page cannot take uploads or edits.
// Revisit when a trek needs editing on the live page: deploy `compose.yml` as a kitshn compose app.
export default defineApp(
  cfApp({
    assets: "site",
    hostname: true,
    suggest: { room: "Everyone" },
    previews: true,
  }),
);
