import Image from "next/image";
import { guests } from "@/lib/content";
import { Container, SectionHeading } from "./ui";

/** S05 · Guest lecturers — round portraits, as in the course profile. */
export function Guests() {
  return (
    <section id="khach-moi" aria-labelledby="guests-title" className="relative isolate overflow-hidden bg-primary-deep py-20 text-white lg:py-28">
      {/* Diagonal red bands from the profile's guest slides */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[repeating-linear-gradient(135deg,transparent_0_120px,rgb(255_255_255/0.04)_120px_240px)]"
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-secondary-strong to-transparent" />
      <Container>
        <SectionHeading id="guests-title" tone="dark" align="center" className="[&>p:last-child]:text-white/85" eyebrow={guests.eyebrow} eyebrowClassName="!text-white" title={guests.title} lead={guests.lead} />

        <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
          {guests.items.map((g) => (
            <li key={g.name} data-reveal className="flex flex-col items-center text-center">
              <div className="relative size-32 overflow-hidden rounded-full bg-secondary-strong ring-4 ring-white/15 sm:size-36">
                <Image
                  src={`/images/khach-moi/${g.photo}.jpg`}
                  alt={`Chân dung ${g.name}`}
                  fill
                  sizes="144px"
                  style={{ objectPosition: g.pos }}
                  className="object-cover"
                />
              </div>
              <p className="mt-4 max-w-[12rem] text-[0.9375rem] font-semibold leading-snug">{g.name}</p>
            </li>
          ))}
        </ul>

        <p data-reveal className="mx-auto mt-12 max-w-xl text-center text-[0.9375rem] text-white/75">
          {guests.note}
        </p>
      </Container>
    </section>
  );
}
