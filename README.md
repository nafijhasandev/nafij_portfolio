# Nafij Hasan’s portfolio

A responsive engineering portfolio built with Next.js App Router, TypeScript, Tailwind CSS, Motion for React and Lucide. It includes dark and light themes, a five-stage workflow illustration, and three sample project pages.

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
- **Coding demo** — Select Bash, C++, C# .NET or Python to view a terminal example. Pause and resume with the toolbar control. Reduced motion shows complete examples immediately. Edit the commands, source lines and expected outputs in `codeExamples`. Playback displays text locally and never runs a shell or executes code.
- **Photo and recognition** — The [portrait](./public/nafij-hasan.jpg) appears beside the About introduction at its original aspect ratio. To change the photo, update `profile.portrait` and the image dimensions in [`about.tsx`](./src/components/about.tsx). Edit `profile.achievement` to update the Olympiad recognition in About and the coding demo.
- **Workflow** — The Workflow button next to “How I Work” opens the five-stage illustration. Edit the stage names in `workflow`. Close the dialog with Escape or the close button.
- **Skills and experience** — Replace the skill examples before setting `skills.sample` to `false`. Fill in the organization, dates, responsibilities and contributions in `experience` with verified details.
- **Projects** — Give each project a unique URL slug and complete the fields in `Project`. Use the `assistant`, `board` or `automation` preview, or create a visual in [`preview.tsx`](./src/components/preview.tsx). Keep `sample: true` until the project contains real work. Replace learning goals with actual lessons before switching the flag.
- **Project links** — Add optional `source` and `demo` fields with complete HTTPS URLs. Verify that each page is public and correct. Missing or malformed links stay hidden.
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

The tests start a temporary production server on port 3133. To use an existing Chrome installation in PowerShell, set `$env:BROWSER_CHANNEL = "chrome"` before `npm test` and skip the Chromium install. The tests check the supplied profile, sample projects and initial link visibility. Update those expectations when replacing the examples.

For a public deployment, set `SITE_URL` to the full production origin before building. The metadata also supports `VERCEL_PROJECT_PRODUCTION_URL`. Without either value, local previews use localhost for share images and omit canonical URLs. Keep private values out of the public content file.
