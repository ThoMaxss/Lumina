// data/experts.ts
export type Expert = {
  id: number;
  name: string;
  slug: string;
  avatar?: string; // "" hoặc undefined => placeholder
};

export const experts: Expert[] = [
  {
    id: 1,
    name: "ThS. Nguyễn Văn A",
    slug: "nguyen-van-a-1",
    avatar: "", // placeholder
  },
  {
    id: 2,
    name: "ThS. Nguyễn Văn B",
    slug: "nguyen-van-b-2",
    avatar: "", // placeholder
  },
  {
    id: 3,
    name: "ThS. Nguyễn Thị C",
    slug: "nguyen-thi-c-3",
    avatar: "", // placeholder
  },
  {
    id: 4,
    name: "ThS. Trần Minh D",
    slug: "tran-minh-d-4",
    avatar: "", // placeholder
  },
  {
    id: 5,
    name: "ThS. Lê Thanh E",
    slug: "le-thanh-e-5",
    avatar: "", // placeholder
  },
  {
    id: 6,
    name: "ThS. Phạm Mạnh F",
    slug: "pham-manh-f-6",
    avatar: "", // placeholder
  },
  {
    id: 7,
    name: "ThS. Vũ Thị G",
    slug: "vu-thi-g-7",
    avatar: "", // placeholder
  },
  {
    id: 8,
    name: "ThS. Hoàng Ngọc H",
    slug: "hoang-ngoc-h-8",
    avatar: "", // placeholder
  },
];
