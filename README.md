# Nafij Hasan’s portfolio

A responsive engineering portfolio built with Next.js App Router, TypeScript, Tailwind CSS, Motion for React and Lucide. It includes dark and light themes, a five-stage workflow illustration, and four featured projects.

[Requirements and acceptance checks](./SRS.md) · [Editable content](./src/content/portfolio.ts) · [GitHub](https://github.com/nafijhasandev) · [LinkedIn](https://www.linkedin.com/in/nafij-hasan-131903337/) · [Email](mailto:nafijhasan.sh@gmail.com)

## Run locally

Use Node.js 22 or 24 and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The site runs without API keys. Fonts, the portrait, and the SVG illustrations are local.

## Update the portfolio

Edit [`src/content/portfolio.ts`](./src/content/portfolio.ts) and rebuild after changes.

- **Profile** — Change the name, role, introduction, email, GitHub and LinkedIn in `profile`. The email link opens the visitor’s mail app.
- **Brand** — [`icon.svg`](./src/app/icon.svg) supplies the NH monogram for the header, footer and browser tab. The wordmark uses `profile.name`.
- **Background** — Five translucent shapes drift behind the homepage introduction. Adjust their color, tilt and motion in [`hero-background.css`](./src/components/hero-background.css). The effect follows mouse movements on desktop, leaves touch scrolling alone and stays still with reduced motion.
- **Colors** — Both themes pair the four navy and blue shades from the [reference palette](https://coolors.co/palette/0d1321-1d2d44-3e5c76-748cab-f0ebd8) with the original whites in [globals.css](./src/app/globals.css). The coding board uses mint green on navy and deep green on white.
- **About and Contact** — The [circuit pattern](./src/components/network.tsx) frames the About portrait and the Contact links. Adjust the placement and drift in [network.css](./src/components/network.css).
- **Skills** — Edit `skillOrbits` to choose the labels that circle the code icon. The full list stays still. Adjust the rings and floating shapes in [skills.css](./src/components/skills.css).
- **Projects and Experience** — The [section backgrounds](./src/components/section-pattern.css) use a square grid for Projects and dots for Experience, Leadership and Education. A mouse highlights the area under the pointer. Touch input leaves the patterns unchanged. Reduced motion keeps all section backgrounds still.
- **Cursor** — Mouse movement leaves a fading rainbow trail behind the content in both themes. [The simulation](./src/components/cursor-ink.ts) uses WebGL 2 and floating-point color buffers. Browsers without support get a hue-changing glow. Headings and paragraphs lift and enlarge slightly on hover. Touch input and reduced motion skip these effects.
- **Coding demo** — The terminal types `whoami` once, then displays Nafij’s ASCII name, role, languages and Olympiad recognition. Edit the banner in [code-demo.tsx](./src/components/code-demo.tsx). The Stack row and language buttons both use `codeExamples`. Select Bash, C++, C# .NET, Python or C to view an example. Pause and resume with the toolbar control. Reduced motion shows complete examples immediately. Playback displays text locally and never runs a shell or executes code.
- **Photo and recognition** — The [portrait](./public/nafij-hasan.jpg) appears beside the About introduction at its original aspect ratio. On desktop it assembles from particles once when it enters view. Moving the mouse over it pushes nearby particles aside. They return to the sharp original photo when the mouse leaves. Touch input and reduced motion show the original photo. Adjust the animation in [portrait.tsx](./src/components/portrait.tsx). To change the photo, update `profile.portrait` and the image dimensions in [`about.tsx`](./src/components/about.tsx). Edit `olympiad` to update the recognition in About, the coding demo and Leadership.
- **About titles** — The terminal prompt under the name types the entries in `aboutTitles`. Select the prompt to read them together.
- **How I Work** — Edit `processSteps` to update the right-to-left ticker. Hover over the steps or press and hold to freeze them. Reduced motion shows the titles and steps as static lists. The Workflow button opens the separate illustration defined by `workflow`. Close the dialog with Escape or the close button.
- **Skills and background** — Edit `skills`, `experience`, `achievements`, and `education`. Work and training entries omit dates. Links under Work experience jump to Leadership and Education.
- **Projects** — Give each project a unique slug, title, category, stack, summary and contribution. Choose an illustration in [preview.tsx](./src/components/preview.tsx). Add an optional `study` for engineering details, including a suggested test plan. Only include AI where applicable.
- **Project links** — Use `source` for a public repository and `playStore` for a Google Play listing. Missing or malformed links stay hidden.
- **CV** — Place a public PDF such as `resume.pdf` in `public/` and set `profile.cv` to the filename. Leave the field empty to hide the download.

## Verify and run a production build

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm test
npm start
```

The tests start a temporary production server on port 3133. To use an existing Chrome installation in PowerShell, set `$env:BROWSER_CHANNEL = "chrome"` before `npm test` and skip the Chromium install. The tests cover the profile, navigation, projects, external link visibility, cursor effects, themes, coding demo and workflow dialog.

The public site is hosted at [nafijhasandev.github.io](https://nafijhasandev.github.io/), deployed from the `main` branch of [nafijhasandev.github.io](https://github.com/nafijhasandev/nafijhasandev.github.io). The original `nafij_portfolio` repository is retained. To update the root site, push to the new hosting repository. The Pages workflow sets `GITHUB_PAGES=true` and `SITE_URL=https://nafijhasandev.github.io`. The build uses `GITHUB_REPOSITORY` to determine whether a repository prefix is required. This Next.js version writes the static export to `.next-pages/`. Local development and regular builds continue to use root URLs.

For other deployments, set `SITE_URL` to the production origin. The metadata also supports `VERCEL_PROJECT_PRODUCTION_URL`. Without either value, local previews use localhost for share images and omit canonical URLs. Keep private values out of the public content file.
