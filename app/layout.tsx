import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Oswald } from "next/font/google";
import { contact, organizer, roadmap, site } from "@/lib/content";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

/* Condensed display face for headlines — echoes the poster's title lettering. */
const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700"],
  display: "swap",
});

// TODO: set NEXT_PUBLIC_SITE_URL to the production domain before publishing.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const title = "Khóa đào tạo Diễn xuất Truyền hình | VTV Nam Bộ · VTV College";
const description =
  "Rèn luyện hình thể, tiếng nói, tư duy nhân vật và kỹ thuật diễn xuất trước ống kính cùng NSND Trần Minh Ngọc, đạo diễn Tuấn Khôi, đạo diễn Trần Viết Bằng, NSƯT Cao Đức Xuân Hồng. 2 cấp độ, lộ trình 8 tuần mỗi khóa, chứng chỉ của Trường Cao đẳng Truyền hình.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "khóa học diễn xuất",
    "diễn xuất truyền hình",
    "học diễn xuất TP.HCM",
    "diễn xuất trước ống kính",
    "lớp diễn xuất VTV",
    "VTV Nam Bộ",
    "VTV College",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: organizer.name,
    title,
    description,
    url: "/",
    images: [
      {
        url: "/images/course/og-dien-xuat.jpg",
        width: 1200,
        height: 1200,
        alt: "Poster Khóa đào tạo Diễn xuất Truyền hình — VTV Nam Bộ, VTV College",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/course/og-dien-xuat.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0e0d0f",
  width: "device-width",
  initialScale: 1,
};

const provider = {
  "@type": "Organization",
  name: organizer.fullName,
  telephone: contact.phones[0].label,
  email: contact.email.label,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: site.name,
  itemListElement: roadmap.levels.map((l, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Course",
      name: `${site.name} — ${l.tag}: ${l.name}`,
      description: l.steps.map((s) => `${s.when}: ${s.what}`).join(" "),
      inLanguage: "vi",
      // Venue and schedule are given at consultation (script S10, Q6) — so no CourseInstance here.
      provider: { ...provider, address: { "@type": "PostalAddress", streetAddress: site.location, addressCountry: "VN" } },
    },
  })),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className={`${beVietnam.variable} ${oswald.variable}`} suppressHydrationWarning>
      <head>
        {/* Enables reveal animations only when JS runs — content stays visible otherwise. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
