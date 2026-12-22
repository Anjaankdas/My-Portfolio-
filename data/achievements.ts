// ============================================================
//  ACHIEVEMENTS & CERTIFICATIONS
//  Clearly distinguish competitions, engineering activities,
//  completed courses, and ongoing learning.
// ============================================================

export type AchievementItem = {
  id?: string; // stable anchor id — do not rename (CV links point here)
  slug: string;
  sortOrder: number;
  visible: boolean;
  title: string;
  category: "Competition" | "Engineering";
  year?: string;
};

export type CertificationItem = {
  id?: string; // stable anchor id — do not rename (CV links point here)
  slug: string;
  sortOrder: number;
  visible: boolean;
  title: string;
  issuer: string;
  status: "Completed" | "Ongoing";
  url?: string;
};

export const achievements: AchievementItem[] = [
  { id: "icpc-2023", slug: "icpc-2023", sortOrder: 1, visible: true, title: "Qualified for the ICPC Preliminary Contest", category: "Competition", year: "2023" },
  { id: "tech-mayhem-2023", slug: "tech-mayhem-2023", sortOrder: 2, visible: true, title: "Line Bot Pursuit — Tech-MAYHEM, RUET", category: "Competition", year: "2023" },
  { slug: "vu-robotics-builds", sortOrder: 3, visible: true, title: "Built Robo Soccer, Line Following Robot, and Drone — VU Robotics Society", category: "Engineering" },
  { slug: "iot-air-pollution-supervised", sortOrder: 4, visible: true, title: "IoT Air Pollution Monitoring System under faculty supervision", category: "Engineering" },
  { slug: "vu-robotics-club", sortOrder: 5, visible: true, title: "Active member, Varendra University Robotics Club", category: "Engineering" },
];

export const certifications: CertificationItem[] = [
  {
    id: "javascript-course",
    slug: "javascript-course",
    sortOrder: 1,
    visible: true,
    title: "The Complete JavaScript Course: From Zero to Expert!",
    issuer: "Udemy — Jonas Schmedtmann",
    status: "Completed",
    url: "",
  },
  {
    id: "aws-cloud-japanese-training",
    slug: "aws-cloud-japanese-training",
    sortOrder: 2,
    visible: true,
    title: "AWS Cloud Computing + Japanese Language (JLPT N5 target)",
    issuer: "VU-SICIP, Varendra University — ADB-funded programme",
    status: "Ongoing",
    url: "",
  },
];
