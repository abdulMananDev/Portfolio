import TeaPage, { teaMetadata } from "@/components/pages/TeaPage";

export const metadata = teaMetadata("en");

export default function Page() {
  return <TeaPage lang="en" />;
}
