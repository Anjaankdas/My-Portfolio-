// ============================================================
//  SKILLS — Organized by Software Engineering focus.
//  Only include verified hands-on skills; mark learning items clearly.
// ============================================================

export type SkillGroup = {
  id: string;
  title: string;
  items: { name: string; learning?: boolean }[];
};

export const skills: SkillGroup[] = [
  {
    id: "01",
    title: "Programming Languages",
    items: [{ name: "Python" }, { name: "JavaScript" }, { name: "Java" }, { name: "C++" }, { name: "C" }],
  },
  {
    id: "02",
    title: "Backend & API Development",
    items: [{ name: "FastAPI" }, { name: "REST APIs" }, { name: "Automated Testing" }],
  },
  {
    id: "03",
    title: "Frontend Development",
    items: [{ name: "React" }, { name: "Tailwind CSS" }, { name: "HTML" }, { name: "CSS" }],
  },
  {
    id: "04",
    title: "AI & Software Integration",
    items: [{ name: "LLM / VLM Integration" }],
  },
  {
    id: "05",
    title: "Database & Caching",
    items: [{ name: "PostgreSQL" }, { name: "MySQL" }, { name: "Redis" }],
  },
  {
    id: "06",
    title: "Tools & Platforms",
    items: [{ name: "Git" }, { name: "GitHub" }, { name: "Linux" }, { name: "VS Code" }],
  },
  {
    id: "07",
    title: "Blockchain & IoT",
    items: [
      { name: "Solidity", learning: true },
      { name: "Ethereum", learning: true },
      { name: "IPFS" },
      { name: "ESP32" },
      { name: "Arduino" },
      { name: "Embedded C" },
    ],
  },
  {
    id: "08",
    title: "Graphic Design",
    items: [{ name: "Photoshop" }, { name: "Illustrator" }, { name: "Figma" }, { name: "Canva" }],
  },
];
