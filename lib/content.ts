/**
 * Single source of truth for all landing page copy.
 *
 * Source: client script "LandingPage_02_DienXuatTruyenHinh.docx" (S01–S13, 2026-12-02),
 * cross-checked with the course profile "SL2-PROFILE DIỄN XUẤT TRUYỀN HÌNH.pdf" and the poster.
 * Items still awaiting the client are tagged `// ⚑`.
 */

export const site = {
  name: "Khóa đào tạo Diễn xuất Truyền hình",
  shortName: "Diễn xuất Truyền hình",
  headerLabel: ["Diễn xuất", "Truyền hình"],
  location: "Số 7 Nguyễn Thị Minh Khai, phường Sài Gòn, TP. Hồ Chí Minh",
} as const;

export const organizer = {
  name: "VTV Nam Bộ",
  fullName: "Trung tâm Truyền hình Việt Nam khu vực Nam Bộ (VTV Nam Bộ)",
  certifier: "Trường Cao đẳng Truyền hình (Đài Truyền hình Việt Nam)",
  /** Header logo lockup: VTV Nam Bộ | VTV College | VSCN | V-HUB (script S01). */
  logos: [
    { name: "VTV Nam Bộ", logo: "/images/brand/vtvnambo-logo.png", width: 397, height: 98, h: "h-6 sm:h-7" },
    { name: "VTV College — Trường Cao đẳng Truyền hình", logo: "/images/brand/vtvcollege-logo.png", width: 219, height: 156, h: "h-8 sm:h-9" },
    { name: "VSCN — VTV South Creators Network", logo: "/images/brand/vscn-logo-transparent.png", width: 600, height: 374, h: "h-8 sm:h-9" },
    { name: "V-HUB", logo: "/images/brand/vhub-logo.png", width: 596, height: 220, h: "h-6 sm:h-7" },
  ],
} as const;

export const contact = {
  phones: [
    { label: "0972.22.00.77", href: "tel:+84972220077" },
    { label: "0916.005.095", href: "tel:+84916005095" },
  ],
  email: { label: "hocvienvtv9@gmail.com", href: "mailto:hocvienvtv9@gmail.com" },
  facebook: { label: "Hoccungvtv9", href: "https://www.facebook.com/hoccungvtv9" },
} as const;

/**
 * Google Form for S11 — the client will send the link (2026-12-02). ⚑
 * Paste only the long ID from ".../forms/d/e/<ID>/viewform". While it is empty,
 * the registration card asks visitors to call the hotline instead.
 */
const FORM_ID = "1FAIpQLSdJOEIiOj3ljUy6X4-KuM-7tPFNJLNWjUGQdcpL9nmBmCOrRg"; // supplied by client 2026-12-02
export const REGISTRATION_FORM_URL = FORM_ID ? `https://docs.google.com/forms/d/e/${FORM_ID}/viewform` : "";
export const REGISTER_ANCHOR = "#dang-ky";
export const CTA_LABEL = "Đăng ký tư vấn";

export const navLinks = [
  { href: "#tong-quan", label: "Tổng quan" },
  { href: "#vi-sao", label: "Vì sao chọn" },
  { href: "#giang-vien", label: "Giảng viên" },
  { href: "#chuong-trinh", label: "Chương trình" },
  { href: "#lo-trinh", label: "Lộ trình" },
  { href: "#hoi-dap", label: "Hỏi đáp" },
] as const;

/* S01 · Hero ----------------------------------------------------------- */

export const hero = {
  eyebrow: "Kỹ thuật diễn xuất trước ống kính",
  headline: "Từ làm chủ cảm xúc đến làm chủ vai diễn trước ống kính",
  sub: "Rèn luyện hình thể, tiếng nói, tư duy nhân vật và kỹ thuật diễn xuất cùng đội ngũ nghệ sĩ, đạo diễn. Phát triển kỹ năng qua hai cấp độ, từ nền tảng đến nâng cao, kết hợp thực hành sân khấu và truyền hình.",
  highlights: ["2 cấp độ đào tạo", "Lộ trình tuần 1–8 mỗi khóa", "Thực hành trước máy quay"],
  secondaryCta: "Xem lộ trình học",
} as const;

/* S02 · Overview ------------------------------------------------------- */

export const overview = {
  title: "Diễn xuất không chỉ là học lời thoại",
  body: "Một vai diễn cần sự kết hợp giữa cảm xúc, hình thể, giọng nói và cách hiểu nhân vật. Khóa đào tạo Diễn xuất Truyền hình giúp bạn từng bước rèn luyện những kỹ năng đó, từ các tình huống đời thường đến thực hành kịch bản trước máy quay.",
  wantsTitle: "Bạn đang muốn…",
  wants: [
    "Tự tin hơn khi đứng trước khán giả và camera.",
    "Biểu đạt cảm xúc qua ánh mắt, cử chỉ, giọng nói và hành động.",
    "Biết cách phân tích nhân vật, hoàn cảnh và mục tiêu của vai diễn.",
    "Phát triển kỹ năng diễn xuất từ sân khấu đến truyền hình.",
  ],
} as const;

/* S03 · Why this course ------------------------------------------------ */

export const reasons = {
  title: "Rèn luyện kỹ thuật, trải nghiệm thực hành",
  items: [
    {
      title: "Học hỏi cùng nghệ sĩ và đạo diễn",
      body: "Tiếp cận kiến thức và kinh nghiệm diễn xuất từ đội ngũ giảng viên chính và khách mời.",
    },
    {
      title: "Làm chủ kỹ thuật biểu diễn",
      body: "Rèn luyện hình thể, tiếng nói sân khấu và khả năng phân tích tâm lý nhân vật.",
    },
    {
      title: "Thực hành hóa thân",
      body: "Luyện tập với tình huống diễn xuất, lời thoại và kịch bản sân khấu – truyền hình.",
    },
    {
      title: "Từ sân khấu đến ống kính",
      body: "Tìm hiểu sự khác biệt giữa biểu diễn trực tiếp và diễn xuất trước máy quay.",
    },
    {
      title: "Không gian thực hành",
      body: "Thực hành trực tiếp tại hệ thống trường quay và sân khấu.",
    },
  ],
  cta: "Tìm hiểu chương trình học",
} as const;

/* S04 · Main instructors ----------------------------------------------- */

export const instructors = {
  title: "Học hỏi cùng những người làm nghề",
  lead: "Đội ngũ giảng viên chính gồm các nghệ sĩ, đạo diễn và giảng viên trong lĩnh vực sân khấu – điện ảnh, hình thể và tiếng nói sân khấu.",
  items: [
    {
      name: "NSND Trần Minh Ngọc",
      role: "Nguyên Hiệu trưởng Trường Đại học Sân khấu Điện ảnh",
      photo: "/images/giang-vien/tran-minh-ngoc.jpg",
      w: 700,
      h: 653,
      pos: "50% 30%",
    },
    {
      name: "Đạo diễn Tuấn Khôi",
      role: "Phó Giám đốc Sân khấu kịch Thành Lộc",
      photo: "/images/giang-vien/tuan-khoi.jpg",
      w: 512,
      h: 768,
      pos: "50% 20%",
    },
    {
      name: "Đạo diễn Trần Viết Bằng",
      role: "Giảng viên hình thể Trường Đại học Sân khấu Điện ảnh",
      photo: "/images/giang-vien/tran-viet-bang.jpg",
      w: 555,
      h: 518,
      pos: "60% 30%",
    },
    {
      name: "NSƯT Cao Đức Xuân Hồng",
      role: "Giảng viên tiếng nói sân khấu – nghệ thuật biểu diễn, Trường Đại học Sân khấu Điện ảnh",
      photo: "/images/giang-vien/cao-duc-xuan-hong.jpg",
      w: 700,
      h: 1058,
      pos: "50% 15%",
    },
  ],
} as const;

/* S05 · Guest lecturers ------------------------------------------------ */

export const guests = {
  eyebrow: "Khách mời tham gia giảng dạy",
  title: "Gặp gỡ · Học hỏi · Truyền cảm hứng",
  lead: "Mở rộng góc nhìn về nghề diễn xuất cùng các nghệ sĩ, diễn viên và đạo diễn tham gia giảng dạy.",
  note: "Lịch tham gia giảng dạy của từng nghệ sĩ được thông tin khi tư vấn khóa học.",
  items: [
    { name: "NSƯT Công Ninh", photo: "cong-ninh", pos: "50% 25%" },
    { name: "ThS, NSND Trịnh Kim Chi", photo: "trinh-kim-chi", pos: "50% 12%" },
    { name: "Diễn viên Lương Thế Thành", photo: "luong-the-thanh", pos: "50% 30%" },
    { name: "NSƯT Hữu Châu", photo: "huu-chau", pos: "50% 40%" },
    { name: "NSND Kim Xuân", photo: "kim-xuan", pos: "50% 35%" },
    { name: "NSND Việt Anh", photo: "viet-anh", pos: "50% 35%" },
    { name: "Đạo diễn Lê Khắc Hoài Nam", photo: "le-khac-hoai-nam", pos: "50% 20%" },
    { name: "NSƯT Tuyết Thu", photo: "tuyet-thu", pos: "50% 15%" },
    { name: "Đạo diễn Nguyễn Thành Vinh", photo: "nguyen-thanh-vinh", pos: "50% 12%" },
    { name: "Đạo diễn, diễn viên Ngọc Tưởng", photo: "ngoc-tuong", pos: "50% 20%" },
    { name: "Thạc sĩ Thanh Thương", photo: "thanh-thuong", pos: "50% 25%" },
    { name: "Đạo diễn Lý Khắc Lynh", photo: "ly-khac-lynh", pos: "50% 20%" },
  ],
} as const;

/* S06 · Practice environment ------------------------------------------- */

export const practice = {
  title: "Trải nghiệm diễn xuất trên sân khấu và trước máy quay",
  body: "Thực hành trong không gian trường quay và sân khấu. Ở lộ trình nâng cao, học viên trình diễn trích đoạn có quay phim, dựng cảnh và làm quen với đạo cụ, ánh sáng, âm thanh.",
  photos: [
    { src: "/images/thuc-hanh/san-khau-truyen-hinh.jpg", w: 1200, h: 900, alt: "Các diễn viên biểu diễn trên sân khấu trường quay có màn hình LED dựng bối cảnh" },
    { src: "/images/thuc-hanh/truong-quay.jpg", w: 615, h: 461, alt: "Diễn viên thực hành cảnh quay trong trường quay truyền hình" },
    { src: "/images/thuc-hanh/hinh-the.jpg", w: 1200, h: 800, alt: "Bài tập hình thể sân khấu dưới ánh đèn" },
    { src: "/images/thuc-hanh/trich-doan-co-trang.jpg", w: 1024, h: 768, alt: "Trình diễn trích đoạn cổ trang trên sân khấu" },
    { src: "/images/thuc-hanh/san-khau-kich.jpg", w: 500, h: 333, alt: "Cảnh diễn kịch trên sân khấu với đạo cụ" },
  ],
} as const;

/* S07 · Curriculum ----------------------------------------------------- */

export const curriculum = {
  title: "Rèn luyện hình thể, tiếng nói và tư duy diễn xuất",
  modules: [
    {
      title: "Hình thể sân khấu",
      points: [
        "Kỹ thuật kiểm soát cơ thể, tư thế và di chuyển.",
        "Biểu cảm không lời: ánh mắt, cử chỉ, động tác.",
        "Thực hành bài tập hình thể theo âm nhạc, cảm xúc và trong không gian trừu tượng.",
        "Ứng dụng kỹ năng hình thể trong trình diễn sân khấu và bối cảnh truyền hình.",
      ],
    },
    {
      title: "Tiếng nói sân khấu",
      points: [
        "Luyện phát âm, nhả chữ, hơi thở và âm vực.",
        "Thực hành đọc thoại kịch bản sân khấu – truyền hình.",
        "Phương pháp biểu cảm qua giọng nói.",
        "Kỹ thuật tạo hình trước ống kính.",
      ],
    },
  ],
  advanced: {
    title: "Chuyên đề nâng cao",
    topics: [
      {
        title: "Phương pháp diễn xuất Stanislavski và Bertolt Brecht",
        body: "Diễn xuất từ nội tâm, thâm nhập sâu vào vai diễn; diễn xuất gián cách, đứng ngoài nhân vật.",
      },
      { title: "Đặc trưng kịch – truyền hình", body: "Phân tích các thể loại kịch: bi, hài, chính luận, tâm lý…" },
      { title: "Dàn cảnh kịch – truyền hình", body: "Vai trò của đạo diễn hình và quay phim trong hỗ trợ diễn xuất." },
    ],
  },
} as const;

/* S08 · Roadmap -------------------------------------------------------- */

export const roadmap = {
  title: "Hai cấp độ, từng bước phát triển vai diễn",
  levels: [
    {
      id: "khoa-1",
      tag: "Khóa I",
      name: "Xây dựng nền tảng",
      steps: [
        {
          when: "Tuần 1–2",
          what: "Khắc phục trở ngại tâm lý khi đứng trước khán giả và camera. Bài tập thư giãn, làm chủ cảm xúc, vượt qua sự ngại ngùng.",
        },
        {
          when: "Tuần 3–6",
          what: "Thực hành phương pháp Stanislavski: phân tích nhân vật, hoàn cảnh, mục tiêu. Diễn xuất các tình huống đời thường, tạo cảm giác tự nhiên.",
        },
        {
          when: "Tuần 7–8",
          what: "Diễn xuất các đoạn thoại ngắn trước camera. Thực hành quay thử và nhận phản hồi từ giảng viên.",
        },
        { when: "Cuối khóa", what: "Biểu diễn báo cáo cuối khóa: trình diễn tiểu phẩm ngắn có thoại và hành động." },
      ],
      cta: "Quan tâm Khóa I",
    },
    {
      id: "khoa-2",
      tag: "Khóa II",
      name: "Nâng cao",
      steps: [
        {
          when: "Tuần 1–2",
          what: "Phân tích trích đoạn văn học Việt Nam: nội dung, chủ đề, hoàn cảnh, tâm lý nhân vật, ngôn ngữ. Biểu diễn tiếp biến theo phong cách sân khấu, truyền hình.",
        },
        {
          when: "Tuần 3–6",
          what: "Thực hành các kịch bản ngắn sân khấu – truyền hình. Làm việc nhóm: phân vai, dàn cảnh, luyện tập.",
        },
        {
          when: "Tuần 7–8",
          what: "Trình diễn một đoạn trích sân khấu – truyền hình hoàn chỉnh có quay phim, dựng cảnh. Diễn xuất trước máy quay với đạo cụ, ánh sáng, âm thanh.",
        },
      ],
      cta: "Quan tâm Khóa II",
    },
  ],
  note: "Chưa biết nên bắt đầu từ cấp độ nào? Để lại thông tin để được tư vấn lộ trình phù hợp.",
} as const;

/* S09 · Certificate ---------------------------------------------------- */

export const certificate = {
  title: "Hoàn thành khóa học, nhận chứng chỉ",
  body: "Học viên hoàn thành khóa học được cấp chứng chỉ từ Trường Cao đẳng Truyền hình (Đài Truyền hình Việt Nam).",
} as const;

/* S10 · FAQ ------------------------------------------------------------ */

export const faqs = [
  {
    q: "Khóa học gồm những cấp độ nào?",
    a: "Chương trình gồm Khóa I – Xây dựng nền tảng và Khóa II – Nâng cao, với lộ trình từ tuần 1 đến tuần 8 ở mỗi khóa.",
  },
  {
    q: "Tôi chưa có kinh nghiệm diễn xuất nên tìm hiểu cấp độ nào?",
    a: "Khóa I tập trung vào xây dựng nền tảng, vượt qua sự ngại ngùng, rèn luyện cảm xúc và thực hành trước camera. Hãy đăng ký tư vấn để được hướng dẫn về điều kiện tham gia.",
  },
  {
    q: "Tôi sẽ được học những kỹ năng gì?",
    a: "Hình thể, tiếng nói sân khấu, phân tích nhân vật, phương pháp diễn xuất và thực hành kịch bản sân khấu – truyền hình.",
  },
  {
    q: "Cuối khóa có thực hành biểu diễn không?",
    a: "Khóa I có biểu diễn báo cáo bằng tiểu phẩm ngắn. Trong tuần 7–8 của Khóa II, học viên trình diễn trích đoạn hoàn chỉnh có quay phim, dựng cảnh.",
  },
  {
    q: "Ai cấp chứng chỉ sau khóa học?",
    a: "Trường Cao đẳng Truyền hình (Đài Truyền hình Việt Nam).",
  },
  {
    q: "Học phí, lịch khai giảng và địa điểm học cụ thể ra sao?",
    a: "Liên hệ tư vấn để được cung cấp thông tin tuyển sinh và lịch học phù hợp.",
  },
] as const;

/* S11 · Registration --------------------------------------------------- */

export const register = {
  title: "Bắt đầu hành trình diễn xuất của bạn",
  sub: "Để lại thông tin để được tư vấn về chương trình, cấp độ phù hợp, học phí và lịch khai giảng.",
  /** What the Google Form asks (script S11) — shown so visitors know what to prepare. */
  fields: [
    "Họ và tên, số điện thoại / Zalo, email",
    "Cấp độ quan tâm: Khóa I – Xây dựng nền tảng · Khóa II – Nâng cao · Chưa xác định, cần tư vấn",
    "Kinh nghiệm diễn xuất và nhu cầu học tập",
    "Thời gian thuận tiện để tư vấn: sáng, chiều hoặc tối",
  ],
  button: "Đăng ký tư vấn",
  privacy: "Thông tin đăng ký phục vụ việc tư vấn khóa học.",
} as const;

/* S12 · Thank-you message — paste into the Google Form's confirmation message. */
export const thankYou = {
  title: "Cảm ơn bạn đã đăng ký tư vấn!",
  body: "Thông tin đăng ký của bạn đã được ghi nhận. Bạn có thể liên hệ trực tiếp để tìm hiểu thêm về khóa đào tạo Diễn xuất Truyền hình.",
} as const;
