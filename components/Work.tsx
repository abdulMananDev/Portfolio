"use client";
import { projects } from "@/lib/projects";
import { useWords } from "./language/Speak";
import Poster from "./Poster";

export default function Work() {
  const { t } = useWords();
  return (
    <section id="work" aria-labelledby="work-title">
      <h2 id="work-title" className="sr-only">
        {t("Selected work")}
      </h2>
      {projects.map((p) => (
        <div key={p.slug} className="contents">
          <div id={`poster-${p.slug}`} aria-hidden="true" />
          <div
            className="stack"
            // Posters cover each other, so bring one back when keyboard focus enters it
            onFocus={(e) => {
              if (e.target.matches(":focus-visible"))
                e.currentTarget.previousElementSibling?.scrollIntoView();
            }}
          >
            <Poster project={p} as="h3" />
          </div>
        </div>
      ))}
    </section>
  );
}
