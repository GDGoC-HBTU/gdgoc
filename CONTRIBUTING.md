# Contributing to GDGoC HBTU

We welcome bug fixes, accessibility improvements, documentation and new features.
Read the [code of conduct](CODE_OF_CONDUCT.md) before contributing.
Report vulnerabilities [privately](SECURITY.md).

## Run the website

Fork the project if you do not have write access. Clone your fork or the
[official repository](https://github.com/GDGoC-HBTU/gdgoc), then run the following
commands in the project directory using Node.js 22 and pnpm 10.33.2.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). Next.js serves the frontend.
Cloudflare Pages Functions and R2 assets require a separate Cloudflare
environment. Some images may be missing in a frontend-only preview.

## Submit a change

1. Start from the latest `main`. Create a branch with a descriptive name such as
   `fix/mobile-navigation` or `docs/event-submissions`.
2. Follow the existing TypeScript and component conventions. Keep changes focused.
3. Run `pnpm exec eslint` with the paths you changed, then run `pnpm build`.
   For UI changes, check narrow and wide screens, keyboard navigation and both themes.
4. Push your branch and open a pull request against `GDGoC-HBTU/gdgoc` on `main`.
   Explain the change, include test results and attach screenshots for UI work.
5. Request a maintainer review. Document any migrations, deployment steps or
   configuration changes. Never run tests against live chapter data.

## Rights and privacy

Submit only work you have permission to share. Original code contributions
are submitted under the [MIT license](LICENSE). Keep third-party notices intact
and follow the [branding policy](BRANDING.md). Obtain permission before
publishing member details or photographs. Never commit credentials, local
configuration secrets or private exports.
