import { REGISTER_ANCHOR, roadmap } from "@/lib/content";
import { ButtonLink, Container, SectionHeading, cn } from "./ui";

/** S08 · Roadmap — Khóa I and Khóa II week-by-week timelines. */
export function Roadmap() {
  return (
    <section id="lo-trinh" aria-labelledby="roadmap-title" className="bg-white py-20 lg:py-28">
      <Container>
        <SectionHeading id="roadmap-title" eyebrow="Lộ trình học" title={roadmap.title} />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {roadmap.levels.map((l, li) => {
            const dark = li === 1;
            return (
              <article
                key={l.id}
                id={l.id}
                data-reveal
                aria-labelledby={`${l.id}-title`}
                className={cn(
                  "flex scroll-mt-[calc(var(--top-h)+1rem)] flex-col rounded-panel p-6 sm:p-8",
                  dark ? "bg-secondary-strong text-white" : "border border-line bg-surface-alt",
                )}
              >
                <p
                  className={cn(
                    "inline-flex w-fit rounded-md px-2.5 py-1 font-display text-[0.875rem] font-semibold uppercase tracking-[0.08em]",
                    dark ? "bg-primary text-white" : "bg-primary-strong text-white",
                  )}
                >
                  {l.tag}
                </p>
                <h3 id={`${l.id}-title`} className="mt-3 font-display text-3xl font-bold uppercase">
                  {l.name}
                </h3>

                <ol className="relative mt-7 flex-1 space-y-6">
                  {/* Timeline rail */}
                  <span aria-hidden className={cn("absolute bottom-3 left-[7px] top-3 w-0.5", dark ? "bg-white/15" : "bg-line-strong")} />
                  {l.steps.map((s) => (
                    <li key={s.when} className="relative pl-9">
                      <span
                        aria-hidden
                        className={cn(
                          "absolute left-0 top-1 size-4 rounded-full border-4",
                          dark ? "border-secondary-strong bg-primary-on-dark" : "border-surface-alt bg-primary-strong",
                        )}
                      />
                      <p className={cn("font-display text-[1.0625rem] font-semibold uppercase tracking-wide", dark ? "text-primary-on-dark" : "text-primary-strong")}>
                        {s.when}
                      </p>
                      <p className={cn("mt-1 text-[0.9375rem] leading-relaxed", dark ? "text-secondary-muted" : "text-ink/85")}>{s.what}</p>
                    </li>
                  ))}
                </ol>

                <ButtonLink href={REGISTER_ANCHOR} variant={dark ? "white" : "primary"} arrow className="mt-8 w-full sm:w-auto sm:self-start">
                  {l.cta}
                </ButtonLink>
              </article>
            );
          })}
        </div>

        <p data-reveal className="mt-8 text-center text-[0.9375rem] text-muted">
          {roadmap.note}{" "}
          <a href={REGISTER_ANCHOR} className="font-semibold text-primary-strong underline-offset-2 hover:underline">
            Đăng ký tư vấn →
          </a>
        </p>
      </Container>
    </section>
  );
}
