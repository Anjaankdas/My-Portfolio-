// ============================================================
//  NOW — What Anjan is currently focused on (dated, honest).
//  Update the date whenever these items change.
// ============================================================

export type NowItem = {
  slug: string;
  title: string;
  detail: string;
  period: string;
  sortOrder: number;
  visible: boolean;
};

export const nowUpdated = "December 2026";

export const nowItems: NowItem[] = [
  {
    slug: "aws-cloud-training",
    title: "AWS Cloud Computing training",
    detail:
      "Vendor certification training under the VU-SICIP International Certification Program at Varendra University, alongside my R&D role at Fixensy.",
    period: "Since Dec 2026",
    sortOrder: 1,
    visible: true,
  },
  {
    slug: "japanese-n5",
    title: "Japanese language study — JLPT N5 target",
    detail:
      "Mandatory Japanese language training in the same programme, working toward the JLPT N5 level.",
    period: "Since Dec 2026",
    sortOrder: 2,
    visible: true,
  },
  {
    slug: "ielts-preparation",
    title: "IELTS preparation",
    detail: "Preparing for the IELTS exam, planned for March–April 2027.",
    period: "Exam planned Mar–Apr 2027",
    sortOrder: 3,
    visible: true,
  },
];
