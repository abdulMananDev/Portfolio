/**
 * Every SEO move on the New Fast Tea site. Each one comes from the site's own
 * code, shortened. Add nothing that is not really there.
 */
export const groups = [
  "Get found",
  "Get understood",
  "Answer the question",
  "Get quoted by AI",
  "Get shared",
] as const;

export type Move = {
  group: (typeof groups)[number];
  where: string;
  title: string;
  text: string;
  code: string;
};

export const moves: Move[] = [
  {
    group: "Get found",
    where: "/sitemap.xml",
    title: "A sitemap that writes itself",
    text: "Publish an article and it is in the sitemap. Test results get a higher priority than the rest.",
    code: `const posts = getAllPosts().map((p) => ({
  url: \`\${SITE_URL}/blog/\${p.slug}\`,
  lastModified: new Date(p.updatedAt ?? p.publishedAt),
  priority: p.track === "transparency" ? 0.8 : 0.6,
}));`,
  },
  {
    group: "Get found",
    where: "the main pages",
    title: "One true address for each page",
    text: "The main pages and every article name their own address, so they don’t pass themselves off as the homepage.",
    code: `// app/faq/page.tsx
alternates: { canonical: "/faq" },

// app/quality/page.tsx
alternates: { canonical: "/quality" },`,
  },
  {
    group: "Get found",
    where: "next.config.ts",
    title: "Wrong links still arrive",
    text: "Some links pointed at pages that never existed. Permanent redirects send people and Google to the real ones.",
    code: `{
  source: "/quality/batch-14-results",
  destination: "/blog/batch-14-results",
  permanent: true,
}`,
  },
  {
    group: "Get found",
    where: "/blog/[slug]",
    title: "Pages are ready before anyone asks",
    text: "Every article is built ahead of time, so a crawler gets the full text at once, with no script to run.",
    code: `export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}`,
  },
  {
    group: "Get found",
    where: "/feed.xml",
    title: "A feed for every new result",
    text: "New articles go out in a feed that every page points to.",
    code: `<link
  rel="alternate"
  type="application/rss+xml"
  href="/feed.xml"
/>`,
  },
  {
    group: "Get understood",
    where: "every page",
    title: "Say who the brand is",
    text: "Google and AI read the brand’s name, place and subjects from data. They don’t have to guess from the text.",
    code: `"@type": "Organization",
"@id": "https://newfasttea.com/#organization",
"name": "New Fast Tea",
"knowsAbout": [
  "Assam tea",
  "NABL accredited laboratory testing", …
]`,
  },
  {
    group: "Get understood",
    where: "/blog/batch-14-results",
    title: "Join the facts together",
    text: "Articles point back to one brand by its ID. Without that, each page would describe a separate New Fast Tea.",
    code: `"@type": "Article",
"isPartOf":  { "@id": "…/#website" },
"author":    { "@id": "…/#organization" },
"publisher": { "@id": "…/#organization" }`,
  },
  {
    group: "Get understood",
    where: "lib/content.ts",
    title: "Name every dye so nobody mixes them up",
    text: "Labs say Carmoisine, Wikipedia says Azorubine. Each dye links to its entry, so a search engine knows they match.",
    code: `"Sunset Yellow FCF": "…/wiki/Sunset_Yellow_FCF",
"Carmoisine":        "…/wiki/Azorubine",
"Indigotine":        "…/wiki/Indigo_carmine",`,
  },
  {
    group: "Get understood",
    where: "/quality",
    title: "Stop two pages fighting for one search",
    text: "Two pages show the same results. Each says how it relates to the other, so they don’t look like rivals.",
    code: `// the results page
"subjectOf": { "@id": "…/batch-14-results#article" }

// the article about them
"about": { "@id": "…/quality#dye-panel" }`,
  },
  {
    group: "Get understood",
    where: "/products",
    title: "Put the batch number on the product",
    text: "Price, stock and batch are all in the product data. The batch matters most, because only one was banned.",
    code: `"@type": "Product",
"batchNumber": product.batchNumber,
"offers": [{
  "@type": "Offer",
  "priceCurrency": "INR",
  "availability": "https://schema.org/InStock"
}]`,
  },
  {
    group: "Answer the question",
    where: "/faq",
    title: "Answer the exact words people worry about",
    text: "The first question is the hard one. Google gets the same words as the reader, from the same file.",
    code: `mainEntity: faq.map((f) => ({
  "@type": "Question",
  name: f.q, // "Is New Fast Tea banned?"
  acceptedAnswer: {
    "@type": "Answer",
    text: answerText(f.a),
  },
}))`,
  },
  {
    group: "Answer the question",
    where: "/blog",
    title: "Write for the searches around it",
    text: "Seven articles cover what a worried buyer looks up next, from the dyes to reading a lab report.",
    code: `What is Sunset Yellow FCF, and why does it
  get tested for in tea?
Is instant tea premix safe?
How to read an NABL lab report
Seven synthetic colours that shouldn’t be
  in your tea`,
  },
  {
    group: "Answer the question",
    where: "/blog/[slug]",
    title: "Link the proof, not only the claim",
    text: "Articles about a lab report cite the signed PDF in their data, and crawlers are free to read it.",
    code: `"citation":
  "…/reports/nft-batch-14-qss-OT-TEA-02-01-12-26.pdf"`,
  },
  {
    group: "Answer the question",
    where: "lib/content.ts",
    title: "A wrong date can’t go online",
    text: "Dates are checked before the site is built. A bad one stops the release, so Google never sees it.",
    code: `.refine(
  (fm) => !fm.updatedAt || fm.updatedAt >= fm.publishedAt,
  { message: "updatedAt cannot be earlier than publishedAt" },
)`,
  },
  {
    group: "Get quoted by AI",
    where: "/robots.txt",
    title: "Let the AI crawlers in, on purpose",
    text: "GPTBot, ClaudeBot and PerplexityBot are all welcome. An AI can’t quote a site correctly if it can’t read it.",
    code: `rules: [{
  userAgent: "*",
  allow: "/",
  // Answer-engine crawlers are
  // deliberately NOT blocked
  disallow: ["/api/"],
}]`,
  },
  {
    group: "Get quoted by AI",
    where: "/llms.txt",
    title: "Hand AI a fact sheet",
    text: "One plain file with the key facts, made from the same content as the pages. No AI has to read it, but any AI can.",
    code: `## What to know before summarising this site

- An advisory was raised about synthetic
  colouring in Batch No. 10.
- The batch on sale now is Batch No. 14 …`,
  },
  {
    group: "Get quoted by AI",
    where: "/llms.txt",
    title: "Say what isn’t known, too",
    text: "One dye wasn’t tested. The file says so, so an AI has no reason to turn a gap into a pass.",
    code: `- Tartrazine was NOT among the seven
  parameters on any of them. It is untested,
  which is not the same as a pass.`,
  },
  {
    group: "Get shared",
    where: "every page",
    title: "Let Google show the whole answer",
    text: "No limit on how much text Google may quote, and large pictures allowed.",
    code: `googleBot: {
  "max-snippet": -1,
  "max-image-preview": "large",
}`,
  },
  {
    group: "Get shared",
    where: "/opengraph-image",
    title: "A link card made for WhatsApp",
    text: "Orders come through WhatsApp, which can drop heavy previews. So the card is flat colour and words, about 40 KB.",
    code: `export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
// no photo: flat colour and type, ~40KB`,
  },
];
