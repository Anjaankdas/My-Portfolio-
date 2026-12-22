// ============================================================
//  PROJECTS — Ordered by relevance to Software, AI & Backend.
//  Omit placeholder images when real screenshots are unavailable.
// ============================================================

export type Project = {
  title: string;
  category: "Blockchain & AI" | "IoT" | "Robotics" | "AI" | "Software";
  summary: string;
  image?: string;
  specs: { label: string; value: string }[];
  highlights: string[];
  tags: string[];
  github?: string;
  demo?: string;
  status: string;
};

export const projects: Project[] = [
  {
    title: "Blockchain-Based Secure Medical Record Exchange",
    category: "Blockchain & AI",
    summary:
      "A patient-owned medical data exchange where patients grant and revoke access on-chain, records stay client-side encrypted, and federated AI models assist diagnosis without sharing raw data.",
    specs: [
      { label: "Network", value: "Ethereum Sepolia · Solidity" },
      { label: "Storage & Crypto", value: "IPFS · AES-256-GCM (client-side)" },
      { label: "AI & Privacy", value: "XGBoost (ROC-AUC 0.80) · Federated Learning (3 clients)" },
    ],
    highlights: [
      "On-chain consent management with granular grant/revoke audit logging",
      "Encrypted medical records pinned to IPFS with hashes anchored on-chain",
    ],
    tags: ["Python", "Solidity", "IPFS", "Federated Learning", "AES-256-GCM"],
    github: "https://github.com/Anjaankdas/secure-medical-record-thesis",
    demo: "",
    status: "B.Sc. Thesis",
  },
  {
    title: "Personal Portfolio Website",
    category: "Software",
    summary:
      "A responsive portfolio built to present my software engineering work clearly, with a grounded AI assistant that answers only from verified profile data.",
    specs: [
      { label: "Stack", value: "Next.js · TypeScript · Tailwind CSS" },
      { label: "Features", value: "AI assistant · Contact form · SEO metadata" },
      { label: "Deployment", value: "Cloudflare Workers" },
    ],
    highlights: [
      "Structured profile, project, and certification data kept separate from presentation components",
      "Confidentiality rules prevent the assistant from inventing or revealing private project details",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Cloudflare"],
    github: "https://github.com/Anjaankdas/My-Portfolio-",
    demo: "https://anjan-portfolio.antudas954.workers.dev/",
    status: "Live",
  },
  {
    title: "Tree Vibration Monitoring System",
    category: "IoT",
    summary:
      "An embedded IoT system that captures subtle tree vibrations for plant health monitoring and converts the signal into audible output for bio-acoustics research.",
    specs: [
      { label: "Hardware", value: "ESP32 · ADXL345 accelerometer" },
      { label: "Firmware", value: "Embedded C · Arduino IDE" },
      { label: "Output", value: "Real-time telemetry + audio" },
    ],
    highlights: [
      "Real-time vibration signal acquisition and processing",
      "Designed for smart agriculture and forestry research",
    ],
    tags: ["ESP32", "ADXL345", "Embedded C"],
    github: "",
    demo: "",
    status: "Academic Project",
  },
  {
    title: "IoT-Based Air Pollution Monitoring System",
    category: "IoT",
    summary:
      "A sensor-driven environmental monitoring system measuring air quality metrics in real time. Developed under the supervision of Mohammad Faisal Al-Naser, Lecturer, Varendra University.",
    specs: [
      { label: "Platform", value: "ESP32 / Arduino" },
      { label: "Sensing", value: "Gas & air quality sensors" },
      { label: "Output", value: "Live monitoring readings" },
    ],
    highlights: [
      "Continuous real-time air quality data collection",
      "Completed as a faculty-supervised research project",
    ],
    tags: ["IoT", "Embedded C", "Sensors"],
    github: "",
    demo: "",
    status: "Supervised Project",
  },
  {
    title: "Competition Robots — Robo Soccer, LFR & Drone",
    category: "Robotics",
    summary:
      "Autonomous and remote-controlled robots built with the Varendra University Robotics Society, including a Line Following Robot that competed in Line Bot Pursuit at Tech-MAYHEM 2023, RUET.",
    specs: [
      { label: "Builds", value: "Robo Soccer · LFR · Drone" },
      { label: "Event", value: "Tech-MAYHEM 2023, RUET" },
      { label: "Team", value: "VU Robotics Society" },
    ],
    highlights: [
      "Hands-on hardware integration and embedded control logic",
      "Inter-university robotics competition experience",
    ],
    tags: ["Arduino", "Motor Control", "Sensors"],
    github: "",
    demo: "",
    status: "Club Projects",
  },
];
