# kitshn

This repository deploys with [kitshn](https://kitshn.yarden-zamir.com) v3.

- `kitshn.recipe.ts` names the app: an Active Site from the committed `site/` folder. Its backend at `/_kitshn/*` keeps the trip log's pictures (the collection `photos` and its uploads) and the edits made on the page (the shared key `edits.<user>`).
- `.github/workflows/kitshn.yml` calls `kitshn-deploy.yml`. It signs in to kitshn with GitHub OIDC, so the repo needs no deploy secrets.
- A push to `main` deploys production. Each pull request deploys a preview with its own empty backend. kitshn removes the preview when the pull request closes.
- The first deploy of a new repo waits until the owner approves it on the kitshn `/ask` page.
- Run `uv run src/build.py` and commit `site/` before you push. kitshn does not run the build.
- Readers need `view` on the card (the Room "Everyone" gives it). Editors need a Wire with `use`; they sign in at `/_kitshn/login` from the link at the foot of the log.
- `uv run tools/log_pull.py` folds the page's edits into `log/<user>/log.yaml`.
- Conventional commits. No Claude or session credits in commits or pull requests.
