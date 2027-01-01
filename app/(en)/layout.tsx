import Root, { rootMetadata } from "@/components/pages/Root";

export { viewport } from "@/components/pages/Root";
export const metadata = rootMetadata("en");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Root lang="en">{children}</Root>;
}
