# Portfolio

Source for [malikmanan.com](https://www.malikmanan.com), built with Next.js, TypeScript, Tailwind CSS and Framer Motion.

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Where things live

- `lib/case-studies.ts`: case study content. Screenshots go in `public/projects/<slug>/` as `screen-1.jpg` to `screen-3.jpg`; keep `showNo: true` until they exist.
- `components/Work.tsx`: homepage project cards.
- `components/Experience.tsx`: job history.
- `lib/site.ts`: site URL and social links. `NEXT_PUBLIC_SITE_URL` overrides the URL.
- `public/resume/`: downloadable resume.
