// ============================================================
//  DESIGN WORK — Secondary graphic design portfolio.
// ============================================================

export const designCategories = ["All", "Social", "Banner", "Branding"] as const;

export type DesignItem = {
  title: string;
  category: Exclude<(typeof designCategories)[number], "All">;
  src: string;
  client?: string;
};

export const designWork: DesignItem[] = [
  { title: "Campaign Post 01", category: "Social", src: "/design/placeholder-1.svg" },
  { title: "Campaign Post 02", category: "Social", src: "/design/placeholder-2.svg" },
  { title: "Offer Banner", category: "Banner", src: "/design/placeholder-3.svg" },
  { title: "Brand Kit", category: "Branding", src: "/design/placeholder-4.svg" },
  { title: "Campaign Post 03", category: "Social", src: "/design/placeholder-5.svg" },
  { title: "Web Hero Banner", category: "Banner", src: "/design/placeholder-6.svg" },
  { title: "Logo Concept", category: "Branding", src: "/design/placeholder-7.svg" },
  { title: "Event Poster", category: "Social", src: "/design/placeholder-8.svg" },
];

// Keep empty until real case studies are provided
export const designCaseStudies: {
  title: string;
  image: string;
  brief: string;
  approach: string;
  result: string;
}[] = [];
