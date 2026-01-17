export type StoryTopic = {
  id: string;
  title: string;
  desc: string;
  href: string;
  image: string;
};

export const storyTopics: StoryTopic[] = [
  {
    id: "giai-ma-lan-da",
    title: "Giải mã làn da",
    desc: "Tìm routine phù hợp với da bạn.",
    href: "/cau-chuyen/giai-ma-lan-da",
    image: "/skincare.png",
  },
  {
    id: "giai-ma-mai-toc",
    title: "Giải mã mái tóc",
    desc: "Chọn sản phẩm không làm nặng tóc.",
    href: "/cau-chuyen/giai-ma-toc",
    image: "/cat-2.png",
  },
  {
    id: "tim-kem-nen",
    title: "Tìm kem nền chuẩn da",
    desc: "Gợi ý tone và finish hợp.",
    href: "/cau-chuyen/tim-kem-nen",
    image: "/cat-3.png",
  },
  {
    id: "kiem-tra-routine",
    title: "Kiểm tra routine của bạn",
    desc: "Soát lại các bước skincare.",
    href: "/cau-chuyen/kiem-tra-routine",
    image: "/promo-1.png",
  },
  {
    id: "chon-mau-dung-thu",
    title: "Chọn màu đúng thứ",
    desc: "Son/má hồng hợp undertone.",
    href: "/cau-chuyen/chon-mau",
    image: "/promo-2.png",
  },
  {
    id: "kham-pha-xu-huong",
    title: "Khám phá xu hướng",
    desc: "Những item đang hot.",
    href: "/cau-chuyen/xu-huong",
    image: "/promo-3.png",
  },
  {
    id: "chon-mui-huong",
    title: 'Chọn mùi hương “chân ái”',
    desc: "Gợi ý theo vibe của bạn.",
    href: "/cau-chuyen/mui-huong",
    image: "/promo-4.png",
  },
  {
    id: "thu-makeup-ngay",
    title: "Thử makeup ngay",
    desc: "Gợi ý layout makeup nhanh.",
    href: "/cau-chuyen/makeup",
    image: "/background.png",
  },
];
