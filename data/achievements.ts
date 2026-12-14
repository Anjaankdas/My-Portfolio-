// ============================================================
//  ACHIEVEMENTS & CERTIFICATIONS
//  Clearly distinguish competitions, engineering activities,
//  completed courses, and ongoing learning.
// ============================================================

export type AchievementItem = {
  title: string;
  category: "Competition" | "Engineering";
  year?: string;
};

export type CertificationItem = {
  title: string;
  issuer: string;
  status: "Completed" | "Ongoing";
  url?: string;
};

export const achievements: AchievementItem[] = [
  { title: "Qualified for the ICPC Preliminary Contest", category: "Competition", year: "2023" },
  { title: "Line Bot Pursuit — Tech-MAYHEM, RUET", category: "Competition", year: "2023" },
  { title: "Built Robo Soccer, Line Following Robot, and Drone — VU Robotics Society", category: "Engineering" },
  { title: "IoT Air Pollution Monitoring System under faculty supervision", category: "Engineering" },
  { title: "Active member, Varendra University Robotics Club", category: "Engineering" },
];

export const certifications: CertificationItem[] = [
  {
    title: "The Complete JavaScript Course: From Zero to Expert!",
    issuer: "Udemy — Jonas Schmedtmann",
    status: "Completed",
    url: "",
  },
  {
    title: "Solidity Smart Contract Development",
    issuer: "Cyfrin Updraft",
    status: "Ongoing",
    url: "",
  },
];
