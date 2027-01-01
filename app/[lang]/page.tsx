import HomePage from "@/components/pages/HomePage";
import type { Lang } from "@/lib/i18n/languages";

type Props = { params: Promise<{ lang: string }> };

export default async function Page({ params }: Props) {
  return <HomePage lang={(await params).lang as Lang} />;
}
