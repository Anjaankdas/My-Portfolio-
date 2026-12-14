// ============================================================
//  EXPERIENCE — Ordered most recent first.
//  Keep confidential employer/project details generalized.
// ============================================================

export type Experience = {
  role: string;
  company: string;
  period: string;
  type: string;
  current?: boolean;
  confidential?: boolean;
  points: string[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    role: "R&D Engineer",
    company: "Confidential Tech Company",
    period: "2026 — Present",
    type: "Full-time",
    current: true,
    confidential: true,
    points: [
      "Developing AI-powered document processing systems for enterprise workflows.",
      "Designing secure backend architecture, authentication flows, and audit logging.",
      "Conducting technical research and competitive analysis to guide new product features.",
    ],
    tags: ["AI / LLM", "Backend", "Security", "Research"],
  },
  {
    role: "Graphics Designer",
    company: "Independent / Client Projects",
    period: "Part-time",
    type: "Freelance",
    points: [
      "Designed social media creatives, promotional banners, and brand visuals.",
      "Maintained visual consistency across digital campaigns and brand assets.",
      "Collaborated with marketing teams to translate briefs into finished designs.",
    ],
    tags: ["Branding", "Social Media", "Photoshop", "Illustrator"],
  },
  {
    role: "Data Entry Associate",
    company: "Chorcha",
    period: "2025",
    type: "Remote",
    points: [
      "Entered and verified structured records with high accuracy.",
      "Maintained and organized digital datasets and internal records.",
    ],
    tags: ["Data Management", "Accuracy"],
  },
  {
    role: "Marketing Associate",
    company: "Maloncho",
    period: "Jan 2024 — Jul 2024",
    type: "Internship",
    points: [
      "Managed Facebook marketing campaigns and promotional content.",
      "Supported audience engagement initiatives through social media channels.",
    ],
    tags: ["Digital Marketing", "Content"],
  },
];
