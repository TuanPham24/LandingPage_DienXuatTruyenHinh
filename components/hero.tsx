import Image from "next/image";
import { Camera, Layers, CalendarRange } from "lucide-react";
import { CTA_LABEL, REGISTER_ANCHOR, hero } from "@/lib/content";
import { OrganizerLogos } from "./organizer-logos";
import { ButtonLink, Container, Eyebrow } from "./ui";

const highlightIcons = [Layers, CalendarRange, Camera];

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-secondary-strong text-white">
      <div aria-hidden className="absolute -right-40 -top-40 -z-10 size-[640px] rounded-full bg-primary/25 blur-[140px]" />
      <div aria-hidden className="absolute -bottom-48 -left-32 -z-10 size-[420px] rounded-full bg-primary-deep/30 blur-[120px]" />

      <Container className="pb-16 pt-[calc(var(--top-h)+2.5rem)] lg:pb-24 lg:pt-[calc(var(--top-h)+4rem)]">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14">
          {/* Copy */}
          <div>
            <Eyebrow tone="dark">{hero.eyebrow}</Eyebrow>
            <h1
              id="hero-title"
              className="mt-5 font-display text-[clamp(2.5rem,1.6rem+4.2vw,4.75rem)] font-bold uppercase leading-[1.4] tracking-[-0.01em]"
            >
              {/* Extra line height + gap: stacked Vietnamese diacritics (Ễ, Ấ, Ề) need room above each line. */}
              <span className="mb-[0.6em] block text-[0.42em] font-semibold leading-tight tracking-[0.04em] text-accent-gold">Khóa đào tạo</span>
              <span className="block">Diễn xuất</span>
              <span className="block text-primary">Truyền hình</span>
            </h1>

            <p className="mt-6 max-w-xl text-[1.1875rem] font-semibold leading-snug text-white sm:text-[1.375rem]">{hero.headline}</p>
            <p className="mt-4 max-w-xl text-[1.0625rem] leading-relaxed text-secondary-muted">{hero.sub}</p>

            <ul className="mt-7 flex flex-wrap gap-2">
              {hero.highlights.map((h, i) => {
                const Icon = highlightIcons[i];
                return (
                  <li
                    key={h}
                    className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] px-3.5 py-2 text-[0.875rem] font-semibold ring-1 ring-white/15"
                  >
                    <Icon aria-hidden className="size-4 text-primary-on-dark" />
                    {h}
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap [&>a]:whitespace-nowrap">
              <ButtonLink href={REGISTER_ANCHOR} arrow>
                {CTA_LABEL}
              </ButtonLink>
              <ButtonLink href="#lo-trinh" variant="ghost-dark">
                {hero.secondaryCta}
              </ButtonLink>
            </div>

            {/* Full partner lockup — the header only fits all four logos from xl up. */}
            <OrganizerLogos className="mt-9 xl:hidden" />
          </div>

          {/* Key visual — the course poster (artists, camera, stage) */}
          <figure className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
            <div className="film-strip rounded-t-card" aria-hidden />
            <Image
              src="/images/course/poster-dien-xuat.jpg"
              alt="Poster Khóa đào tạo Diễn xuất Truyền hình với chân dung giảng viên và khách mời: NSND Trần Minh Ngọc, đạo diễn Tuấn Khôi, NSƯT Cao Đức Xuân Hồng, đạo diễn Trần Viết Bằng, NSƯT Hữu Châu, NSND Trịnh Kim Chi, NSND Kim Xuân, diễn viên Lương Thế Thành, NSND Việt Anh"
              width={1400}
              height={1400}
              priority
              sizes="(min-width: 1024px) 540px, (min-width: 640px) 560px, 100vw"
              className="block aspect-square h-auto w-full object-cover"
            />
            <div className="film-strip rounded-b-card" aria-hidden />
          </figure>
        </div>
      </Container>
    </section>
  );
}
