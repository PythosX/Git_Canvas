# GitCanvas v1.0 changes

Enhancement of Expressive Profile (MIT, metawka). The architecture and all existing features are unchanged.

## New
- `src/render/themes.ts`: theme engine. Five themes (Cyber Terminal, Hacker Workstation, Quantum Fusion, Synthwave Developer, Arctic Developer), each with hand-tuned dark and light variants, mapped onto the existing Material 3 palette roles.

## Modified
- `src/render/types.ts`: optional `theme?: ThemeId` in `Config`.
- `src/render/palette.ts`: optional 4th argument `theme`; M3 path unchanged when absent.
- `src/render/index.ts`: passes `c.theme` to `palette()`, exports theme helpers, credit text.
- `src/render/blocks.ts`: credit text "Made with GitCanvas".
- `src/app/App.tsx`: theme in palette/CSS variables, migration, remix, image colour clears theme, wordmark, tagline.
- `src/app/editors.tsx`: "GitCanvas Themes" section (cards, mini preview, swatches, selected state); custom colour actions switch the theme off.
- `src/app/i18n.ts`: English and Russian strings.
- `src/app/styles.css`: theme cards, wordmark, subtle developer accents active only with a theme.
- `src/app/data.ts`, `src/app/install.ts`, `index.html`, `action.yml`, `README.md`: branding.

## Not changed on purpose
`vite.config.ts` base path, `REPO_URL`/`SITE_URL`, the `metawka/expressive-profile@v1` action reference and workflow file name in the generated archive, `proxy/`, `package.json`/`package-lock.json`, `LICENSE`.

## Before deploying
Run `npm ci && npm run build`. This regenerates `action/render.mjs` so the Action bundle understands `theme`.
The generated workflow still calls `metawka/expressive-profile@v1`; to have hourly Action runs apply themes, publish this repo as your own action and point `uses:` in `WORKFLOW` (`src/app/data.ts`) at it.
