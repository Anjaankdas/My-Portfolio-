// ============================================================
//  SKILLS — Organized by Software Engineering focus.
//  Only include verified hands-on skills; mark learning items clearly.
// ============================================================

export type SkillGroup = {
  id: string;
  slug: string;
  sortOrder: number;
  visible: boolean;
  title: string;
  items: { name: string; learning?: boolean }[];
};

export const skills: SkillGroup[] = [
  {
    id: "01",
    slug: "skill-group-01",
    sortOrder: 1,
    visible: true,
    title: "Programming Languages",
    items: [{ name: "Python" }, { name: "TypeScript" }, { name: "JavaScript" }, { name: "Java" }, { name: "C++" }, { name: "C" }],
  },
  {
    id: "02",
    slug: "skill-group-02",
    sortOrder: 2,
    visible: true,
    title: "Backend & API Development",
    items: [{ name: "FastAPI" }, { name: "REST APIs" }, { name: "Automated Testing" }],
  },
  {
    id: "03",
    slug: "skill-group-03",
    sortOrder: 3,
    visible: true,
    title: "Frontend Development",
    items: [{ name: "React" }, { name: "Next.js" }, { name: "Tailwind CSS" }, { name: "HTML" }, { name: "CSS" }],
  },
  {
    id: "04",
    slug: "skill-group-04",
    sortOrder: 4,
    visible: true,
    title: "AI & Software Integration",
    items: [{ name: "LLM / VLM Integration" }, { name: "Grounded AI Assistants" }],
  },
  {
    id: "05",
    slug: "skill-group-05",
    sortOrder: 5,
    visible: true,
    title: "Database & Caching",
    items: [{ name: "PostgreSQL" }, { name: "MySQL" }, { name: "Redis" }],
  },
  {
    id: "06",
    slug: "skill-group-06",
    sortOrder: 6,
    visible: true,
    title: "Cloud & Tools",
    items: [
      { name: "AWS", learning: true },
      { name: "Git" },
      { name: "GitHub" },
      { name: "Linux" },
      { name: "VS Code" },
      { name: "Docker", learning: true },
    ],
  },
  {
    id: "07",
    slug: "skill-group-07",
    sortOrder: 7,
    visible: true,
    title: "Embedded / IoT",
    items: [{ name: "ESP32" }, { name: "Arduino" }, { name: "Embedded C" }],
  },
];
