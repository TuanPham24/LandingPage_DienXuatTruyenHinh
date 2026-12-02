import Image from "next/image";
import { instructors } from "@/lib/content";
import { Container, SectionHeading } from "./ui";

/** S04 · Main instructors — 4 portrait cards. */
export function Instructors() {
  return (
    <section id="giang-vien" aria-labelledby="instructors-title" className="bg-white py-20 lg:py-28">
      <Container>
        <SectionHeading id="instructors-title" eyebrow="Giảng viên chính" title={instructors.title} lead={instructors.lead} />

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {instructors.items.map((p) => (
            <li key={p.name} data-reveal className="group flex flex-col overflow-hidden rounded-card bg-secondary-strong text-white">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={p.photo}
                  alt={`Chân dung ${p.name}`}
                  fill
                  sizes="(min-width: 1024px) 270px, 50vw"
                  style={{ objectPosition: p.pos }}
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-secondary-strong to-transparent" />
              </div>
              <div className="flex flex-1 flex-col border-t-4 border-primary px-3.5 pb-5 pt-3.5 sm:px-5 sm:pb-6 sm:pt-4">
                <h3 className="text-[0.9375rem] font-bold leading-snug sm:text-lg">{p.name}</h3>
                <p className="mt-1.5 text-[0.8125rem] leading-snug text-secondary-muted sm:text-[0.875rem]">{p.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
