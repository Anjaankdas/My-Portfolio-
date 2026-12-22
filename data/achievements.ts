// ============================================================
//  ACHIEVEMENTS & CERTIFICATIONS
//  Clearly distinguish competitions, engineering activities,
//  completed courses, and ongoing learning.
// ============================================================

export type AchievementItem = {
  id?: string;
  title: string;
  category: "Competition" | "Engineering";
  year?: string;
};

export type CertificationItem = {
  id?: string;
  title: string;
  issuer: string;
  status: "Completed" | "Ongoing";
  url?: string;
};

export const achievements: AchievementItem[] = [
  { id: "icpc-2023", title: "Qualified for the ICPC Preliminary Contest", category: "Competition", year: "2023" },
  { id: "tech-mayhem-2023", title: "Line Bot Pursuit — Tech-MAYHEM, RUET", category: "Competition", year: "2023" },
  { title: "Built Robo Soccer, Line Following Robot, and Drone — VU Robotics Society", category: "Engineering" },
  { title: "IoT Air Pollution Monitoring System under faculty supervision", category: "Engineering" },
  { title: "Active member, Varendra University Robotics Club", category: "Engineering" },
];

export const certifications: CertificationItem[] = [
  {
    id: "javascript-course",
    title: "The Complete JavaScript Course: From Zero to Expert!",
    issuer: "Udemy — Jonas Schmedtmann",
    status: "Completed",
    url: "",
  },
  {
    id: "aws-cloud-japanese-training",
    title: "AWS Cloud Computing + Japanese Language (JLPT N5 target)",
    issuer: "VU-SICIP, Varendra University — ADB-funded programme",
    status: "Ongoing",
    url: "",
  },
];
