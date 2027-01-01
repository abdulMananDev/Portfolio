import WorkPage, { studyMetadata } from "@/components/pages/WorkPage";
import { caseStudies } from "@/lib/case-studies";

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: Props) {
  return studyMetadata("en", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <WorkPage lang="en" slug={(await params).slug} />;
}
