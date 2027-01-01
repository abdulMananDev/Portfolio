import TeaPage, { teaMetadata } from "@/components/pages/TeaPage";
import type { Lang } from "@/lib/i18n/languages";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  return teaMetadata((await params).lang as Lang);
}

export default async function Page({ params }: Props) {
  return <TeaPage lang={(await params).lang as Lang} />;
}
