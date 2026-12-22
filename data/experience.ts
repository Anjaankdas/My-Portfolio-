// ============================================================
//  EXPERIENCE — Ordered most recent first.
//  Company name and general work may be public; keep project/client details generalized.
// ============================================================

export type Experience = {
  slug: string;
  sortOrder: number;
  visible: boolean;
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
    slug: "fixensy-rd-engineer",
    sortOrder: 1,
    visible: true,
    role: "R&D Engineer",
    company: "Fixensy · Infrastructure & Platform",
    period: "Oct 2026 — Present",
    type: "Full-time",
    current: true,
    confidential: true,
    points: [
      "Developing AI-powered document processing systems for enterprise workflows.",
      "Designing secure backend architecture, authentication flows, and audit logging.",
      "Conducting technical research and competitive analysis to guide new product features.",
    ],
    tags: ["Python", "FastAPI", "React", "PostgreSQL", "Redis", "LLM Integration", "Backend Security"],
  },
  {
    slug: "reviewdibo-creative-lead",
    sortOrder: 2,
    visible: true,
    role: "Creative Lead",
    company: "ReviewDibo",
    period: "Aug 2026 — Present",
    type: "Remote",
    current: true,
    points: [
      "Leading creative and design work for online content.",
    ],
    tags: ["Creative Direction", "Design", "Digital Content"],
  },
  {
    slug: "chorcha-data-entry",
    sortOrder: 3,
    visible: true,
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
];
