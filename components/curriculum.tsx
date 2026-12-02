import { Mic, PersonStanding, Sparkles } from "lucide-react";
import { curriculum } from "@/lib/content";
import { Container, SectionHeading } from "./ui";

const moduleIcons = [PersonStanding, Mic];

/** S07 · Curriculum — two skill modules + advanced topics. */
export function Curriculum() {
  return (
    <section id="chuong-trinh" aria-labelledby="curriculum-title" className="bg-surface-alt py-20 lg:py-28">
      <Container>
        <SectionHeading id="curriculum-title" eyebrow="Chương trình đào tạo" title={curriculum.title} />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {curriculum.modules.map((m, i) => {
            const Icon = moduleIcons[i];
            return (
              <article key={m.title} data-reveal className="flex flex-col rounded-panel border border-line bg-white p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="inline-flex size-12 items-center justify-center rounded-xl bg-primary-container text-primary-strong">
                    <Icon aria-hidden className="size-6" />
                  </span>
                  <span className="font-display text-4xl font-bold text-primary/25">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold uppercase">{m.title}</h3>
                <ul className="mt-5 space-y-3 border-t border-line pt-5">
                  {m.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[0.9375rem] leading-snug">
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-primary-strong" />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}

          <article data-reveal className="flex flex-col rounded-panel bg-secondary-strong p-6 text-white sm:p-7">
            <div className="flex items-center justify-between">
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-white/10 text-primary-on-dark">
                <Sparkles aria-hidden className="size-6" />
              </span>
              <span className="font-display text-4xl font-bold text-white/20">03</span>
            </div>
            <h3 className="mt-5 font-display text-2xl font-bold uppercase">{curriculum.advanced.title}</h3>
            <dl className="mt-5 space-y-4 border-t border-white/10 pt-5">
              {curriculum.advanced.topics.map((t) => (
                <div key={t.title}>
                  <dt className="font-semibold leading-snug text-primary-on-dark">{t.title}</dt>
                  <dd className="mt-1 text-[0.9375rem] leading-snug text-secondary-muted">{t.body}</dd>
                </div>
              ))}
            </dl>
          </article>
        </div>
      </Container>
    </section>
  );
}
