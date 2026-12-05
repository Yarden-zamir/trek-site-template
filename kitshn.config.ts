import { defineApp } from "kitshn";

// kitshn serves the built `site` folder as a static site.
// Limit: the uploader and the sign-in do not run, so the page cannot take uploads or edits.
// Revisit when a trek needs editing on the live page: deploy `compose.yml` as a kitshn compose app.
export default defineApp({
  "cf-app": { assets: { folder: "site" }, hostname: "trek-site-template.yarden-zamir.com" },
  room: "Everyone",
  previews: { hostname: "trek-site-template-pr-{pr}.yarden-zamir.com" },
});
