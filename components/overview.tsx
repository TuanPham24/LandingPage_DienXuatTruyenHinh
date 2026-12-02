import Image from "next/image";
import { Check } from "lucide-react";
import { overview } from "@/lib/content";
import { Container, SectionHeading } from "./ui";

/** S02 · Course overview + "Bạn đang muốn…" */
export function Overview() {
  return (
    <section id="tong-quan" aria-labelledby="overview-title" className="bg-white py-20 lg:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <SectionHeading id="overview-title" eyebrow="Tổng quan khóa học" title={overview.title} lead={overview.body} />

            <div data-reveal className="mt-10 rounded-card bg-surface-alt p-6 sm:p-7">
              <h3 className="text-lg font-bold">{overview.wantsTitle}</h3>
              <ul className="mt-4 grid gap-3">
                {overview.wants.map((w) => (
                  <li key={w} className="flex gap-3 text-[1rem] leading-snug">
                    <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-primary-strong text-white">
                      <Check aria-hidden className="size-3.5" strokeWidth={3} />
                    </span>
                    {w}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <figure data-reveal className="relative">
            <Image
              src="/images/thuc-hanh/san-khau-truyen-hinh.jpg"
              alt="Học viên diễn xuất một cảnh đời thường trên sân khấu trường quay"
              width={1200}
              height={900}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="aspect-[4/3] h-auto w-full rounded-panel object-cover"
            />
            <Image
              src="/images/thuc-hanh/hinh-the.jpg"
              alt="Bài tập hình thể sân khấu theo nhóm dưới ánh đèn"
              width={1200}
              height={800}
              sizes="(min-width: 1024px) 240px, 40vw"
              className="absolute -bottom-8 -left-4 hidden aspect-[3/2] h-auto w-[44%] rounded-card object-cover ring-8 ring-white sm:block lg:-left-10"
            />
          </figure>
        </div>
      </Container>
    </section>
  );
}
