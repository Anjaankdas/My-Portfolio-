// ============================================================
//  PROJECTS — Backend/cloud first, then thesis, IoT, robotics.
//  Mini case-study format: problem -> built -> outcome.
//  Named links only where they truly exist.
// ============================================================

export type Project = {
  slug: string;
  sortOrder: number;
  visible: boolean;
  featured?: boolean;
  title: string;
  category: "Blockchain & AI" | "IoT" | "Robotics" | "AI" | "Software";
  summary: string;
  problem: string;
  built: string;
  outcome?: string;
  image?: string;
  imageAlt?: string;
  specs: { label: string; value: string }[];
  highlights: string[];
  tags: string[];
  github?: string;
  demo?: string;
  status: string;
};

export const projects: Project[] = [
  {
    slug: "personal-portfolio-website",
    sortOrder: 1,
    visible: true,
    featured: true,
    title: "Personal Portfolio Website",
    category: "Software",
    summary:
      "A responsive portfolio built to present my software engineering work clearly, with a grounded AI assistant that answers only from verified profile data.",
    problem:
      "Recruiters need a fast, credible summary of my backend and cloud work — and generic portfolio templates either hide the proof or overstate it.",
    built:
      "A Next.js and TypeScript site with structured content data separated from presentation, SEO metadata, a contact form, and an AI assistant constrained to verified profile facts with confidentiality rules.",
    outcome: "Live on Cloudflare Workers with Git-based auto-deploy.",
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
    demo: "https://anjan-portfolio.anjan-kumar-das.workers.dev/",
    status: "Live",
  },
  {
    slug: "secure-medical-record-thesis",
    sortOrder: 2,
    visible: true,
    featured: true,
    title: "Blockchain-Based Secure Medical Record Exchange",
    category: "Blockchain & AI",
    summary:
      "A patient-owned medical data exchange where patients grant and revoke access on-chain, records stay client-side encrypted, and federated AI models assist diagnosis without sharing raw data.",
    problem:
      "Medical records are fragmented across providers, and patients rarely control who can access them or see an audit trail of that access.",
    built:
      "My B.Sc. thesis: on-chain consent management with grant/revoke audit logging, client-side AES-256-GCM encryption with records pinned to IPFS, and a federated XGBoost model trained across 3 clients without pooling raw data.",
    outcome: "Federated model reached ROC-AUC 0.80 in thesis evaluation.",
    image: "/projects/medical-blockchain.svg",
    imageAlt: "Diagram-style illustration of the secure medical record exchange",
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
    slug: "tree-vibration-monitoring",
    sortOrder: 3,
    visible: true,
    title: "Tree Vibration Monitoring System",
    category: "IoT",
    summary:
      "An embedded IoT system that captures subtle tree vibrations for plant health monitoring and converts the signal into audible output for bio-acoustics research.",
    problem:
      "Subtle vibration signals from trees are hard to observe directly, which limits low-cost plant-health and bio-acoustics observation.",
    built:
      "An ESP32-based sensing node with an ADXL345 accelerometer and Embedded C firmware that captures vibration in real time and converts it to audible output.",
    image: "/projects/tree-vibration.svg",
    imageAlt: "Diagram-style illustration of the tree vibration monitoring system",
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
    slug: "iot-air-pollution-monitoring",
    sortOrder: 4,
    visible: true,
    title: "IoT-Based Air Pollution Monitoring System",
    category: "IoT",
    summary:
      "A sensor-driven environmental monitoring system measuring air quality metrics in real time. Developed under the supervision of Mohammad Faisal Al-Naser, Lecturer, Varendra University.",
    problem:
      "Local air-quality readings are rarely available in real time, making everyday pollution levels hard to observe and discuss with data.",
    built:
      "A faculty-supervised ESP32/Arduino system using gas and air-quality sensors to collect and display live monitoring readings.",
    image: "/projects/air-pollution.svg",
    imageAlt: "Diagram-style illustration of the IoT air pollution monitoring system",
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
    slug: "competition-robots",
    sortOrder: 5,
    visible: true,
    title: "Competition Robots — Robo Soccer, LFR & Drone",
    category: "Robotics",
    summary:
      "Autonomous and remote-controlled robots built with the Varendra University Robotics Society, including a Line Following Robot that competed in Line Bot Pursuit at Tech-MAYHEM 2023, RUET.",
    problem:
      "University robotics competitions demand reliable sensing, motor control, and fast iteration under fixed event rules and deadlines.",
    built:
      "Robo Soccer, Line Following Robot, and drone builds with Arduino-based motor control and sensor logic, developed with the VU Robotics Society.",
    outcome: "Line Following Robot competed in Line Bot Pursuit at Tech-MAYHEM 2023, RUET.",
    image: "/projects/robotics.svg",
    imageAlt: "Diagram-style illustration of the competition robots",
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
