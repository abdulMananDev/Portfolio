# Portfolio

Source for [malikmanan.com](https://www.malikmanan.com), built with Next.js, TypeScript, Tailwind CSS and WebGL.

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
npm run i18n    # finds missing or unused translations
```

## Where things live

- `lib/projects.ts`: the six projects, their colours, poster copy and links. Everything else reads from here.
- `lib/art.ts`: the drawing for each project. `draw` makes it, `play` makes it react.
- `lib/case-studies.ts`: case study content. New Fast Tea has its own page in `components/pages/TeaPage.tsx`.
- `components/pages`: the pages themselves. The files in `app/(en)` and `app/[lang]` only choose the language.
- `components/atlas`: the opening screen. The landscape is worked out in a web worker and drawn with WebGL.
- `components/Rows.tsx`: the chart of 200,000 dots under the opening screen.
- `components/skills`: "Take one away", where switching off a skill breaks a small demo. The tools in `skills.ts` come from the resume.
- `components/map`: the working map in the Territory Intelligence case study. Its accounts are made up. State outlines are in `lib/us-states.ts`.
- `components/Experience.tsx`: job history, taken from the resume. The demos are in `components/jobs`.
- `components/hours`: the working-hours tool in About. Manan's hours are at the top of `time.ts`.
- `components/card`: the business cards and island background in Contact. `public/abdul-manan-malik.vcf` is the contact visitors save.
- `components/footer`: Delhi's skyline. The sky, sun and moon follow the real time there.
- `components/About.tsx`: set `photo` and `notes` at the top to show them.
- `lib/site.ts`: site URL and social links. `NEXT_PUBLIC_SITE_URL` overrides the URL.
- `lib/night.ts`: night mode and its searchlight. It follows the visitor's device until they press the switch, then remembers their choice.
- `lib/skin.ts`: gives a block its day and night colours. Each project's night colours are in `lib/projects.ts`.
- `public/og/<slug>.png`: link previews, 1200 by 630. Each is a picture of the project's poster.
- `public/resume/`: downloadable resume.

The design rules (corners, shadows, colour, type, motion) are at the top of `app/globals.css`.

## Languages

English has no prefix. German, Spanish, Russian, Hindi and Arabic live at `/de`, `/es`, `/ru`, `/hi` and `/ar`. Arabic runs right to left.

English text stays in the code, wrapped in `t("…")`, `rich("…")` when it holds a link or a bold word, or `msg("…")` in data files. That English text is the key in `lib/i18n/messages/<language>.json`. Anything without a translation shows in English.

- **Changing text:** edit the English, run `npm run i18n -- --write` to update the files, then fill in the empty translations.
- **Adding a language:** add it to `lib/i18n/languages.ts` and `lib/i18n/server.ts`, run the same command, and translate the new file. If its letters aren't in the fonts yet, add one to `public/fonts`, `app/globals.css` and `components/pages/Root.tsx`.

The resume, the contact file, link previews and screenshots are in English only.

## Adding a project

Add it to `lib/projects.ts`, draw it in `lib/art.ts`, place its island in `components/atlas/islands.ts`, write it up in `lib/case-studies.ts`, and save its link preview.
