# Akeletos website

The static Astro site introduces three planned infrastructure products. The
navigation, overview cards and product pages use the same content in
`src/data/products.ts`.

## Local development

Use Node.js 22.22.0 or later and npm. The pinned design system dependency
requires SSH read access to the private Akeletos/design-system repository
during installation.

```sh
npm ci
npm run dev
```

Open the local URL printed by Astro, including the `/website/` base path.

## Production build

```sh
npm run check:design
npm run check
npm run build
npm run preview
```

Local builds default to `https://akeletos.github.io/website/`. Set
`SITE_URL` to the full public URL, including its path, to change the base
path and canonical URLs. For example, to test a domain root locally, run
`SITE_URL=https://akeletos.com/ npm run build` and use the same variable for
preview.

The build writes the four pages, bundled assets and both font licenses to
`dist/`. Only that directory is needed for static hosting. Visitors do not
need GitHub access. Keep private repository credentials out of untrusted
pull request builds.

## GitHub Pages

The `Publish website` workflow builds pushes to `main` and can also be
started manually on that branch. The `website-build` environment restricts
the `DESIGN_SYSTEM_DEPLOY_KEY` secret to `main`. Its public key grants
read-only access to the design system. Installation runs with npm lifecycle
scripts disabled and the key is removed before the design and type checks.
The workflow does not share the npm cache between runs.

The build reads the public URL from GitHub Pages and sets `SITE_URL` so
assets, navigation and canonical links use the configured domain and path.
After a domain change, rerun the workflow on `main` to rebuild those URLs.

A separate job in the `github-pages` environment deploys only the
`dist/` artifact. Pull requests do not trigger this workflow.
