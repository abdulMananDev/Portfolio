# Portfolio

Source for [malikmanan.com](https://www.malikmanan.com), built with Next.js, TypeScript, Tailwind CSS and WebGL.

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Where things live

- `lib/projects.ts`: the six projects, their colours, poster copy and links. Everything else reads from here.
- `lib/art.ts`: the drawing for each project. `draw` makes it, `play` makes it react.
- `lib/case-studies.ts`: case study content. New Fast Tea has its own page in `app/work/new-fast-tea`.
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

## Adding a project

Add it to `lib/projects.ts`, draw it in `lib/art.ts`, place its island in `components/atlas/islands.ts`, write it up in `lib/case-studies.ts`, and save its link preview.
