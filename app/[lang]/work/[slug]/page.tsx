import WorkPage, { studyMetadata } from "@/components/pages/WorkPage";
import { caseStudies } from "@/lib/case-studies";
import type { Lang } from "@/lib/i18n/languages";

export const dynamicParams = false;

type Props = { params: Promise<{ lang: string; slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { lang, slug } = await params;
  return studyMetadata(lang as Lang, slug);
}

export default async function Page({ params }: Props) {
  const { lang, slug } = await params;
  return <WorkPage lang={lang as Lang} slug={slug} />;
}
