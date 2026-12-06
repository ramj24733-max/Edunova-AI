# Connect Eiki to an open model

The website stays hosted on GitHub Pages. This small Cloudflare Worker securely calls Cloudflare Workers AI, using the open-weight Llama 3.1 8B Instruct model. No API key is placed in the public website.

## One-time setup

1. Create a Cloudflare account and enable Workers AI. Check the current plan and model usage limits in Cloudflare before enabling it; AI usage may have quotas or charges.
2. Install Node.js, then install Wrangler: `npm install -g wrangler`.
3. In a terminal, go into this `cloudflare-worker` folder and sign in: `wrangler login`.
4. Edit `wrangler.toml` and set `ALLOWED_ORIGIN` to the exact origin of the published site. For a project site it is often `https://YOUR-USERNAME.github.io`; the project path is not part of the origin.
5. Deploy from this folder: `wrangler deploy`.
6. Copy the Worker URL Wrangler prints. In the website folder, edit `config.js` and set `window.EDUNOVA_API_URL` to that URL.
7. Commit and push the website files to the GitHub repository with Pages enabled. The Worker files can live in the same repository; Pages serves the site folder while Wrangler deploys the Worker separately from `cloudflare-worker`.

## GitHub Pages

The site is plain HTML, CSS, and JavaScript, so it works with GitHub Pages. If the repository root is the Pages source, keep `index.html`, `style.css`, `app.js`, `config.js`, and `logo.png` at the published root. If publishing from a `docs/` folder, place those five site files there. The `cloudflare-worker/` folder is deployed separately and is not required by Pages.

## Notes

`config.js` is public and should contain only the Worker URL. Never put a Cloudflare API token or other secret in the website. The Worker accepts requests only from the configured site origin and limits question length. The browser game works offline and needs no AI service.
