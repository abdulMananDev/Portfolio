import type { Metadata } from "next";
import NotFound from "@/components/NotFound";
import Root from "@/components/pages/Root";
import { translated } from "@/lib/i18n/languages";
import { messagesFor } from "@/lib/i18n/server";

export const metadata: Metadata = {
  title: "404 | Abdul Manan Malik",
  description: "That page doesn't exist.",
  robots: { index: false, follow: true },
};

/** One page for every dead link. It finds its language in the browser. */
export default function GlobalNotFound() {
  return (
    <Root lang="en">
      <NotFound
        messages={Object.fromEntries(
          translated.map((l) => [l, messagesFor(l, ["shell"])]),
        )}
      />
    </Root>
  );
}
