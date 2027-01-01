import Root, { rootMetadata } from "@/components/pages/Root";
import { type Lang, translated } from "@/lib/i18n/languages";

export { viewport } from "@/components/pages/Root";

/** Only the languages listed here exist. Anything else is a dead link. */
export const dynamicParams = false;
export const generateStaticParams = () => translated.map((lang) => ({ lang }));

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  return rootMetadata((await params).lang as Lang);
}

export default async function Layout({ children, params }: Props) {
  return <Root lang={(await params).lang as Lang}>{children}</Root>;
}
