# PORTFOLIO_PROJECT_CONTEXT.md

> **Persistent Source of Truth** for upgrading **Anjan Kumar Das's** personal portfolio (`https://anjan-das.vercel.app/`) into an internationally professional Software Engineering portfolio.
> **Last Updated:** Phase 4 — Technical Hardening, SEO, Accessibility & Final QA Complete

---

## 1. Project Overview

- **Owner:** Anjan Kumar Das
- **Live URL:** `https://anjan-das.vercel.app/`
- **Repository:** Personal portfolio (`anjan-portfolio` v1.0.0)
- **Primary Objective:** Upgrade the existing one-page portfolio into an internationally competitive, clean, maintainable Software Engineering & IT portfolio suitable for international job applications.
- **Current Phase:** Phase 4 Complete (All 4 phases implemented; `tsc --noEmit`, `next build`, and local HTTP endpoint checks passed; browser visual QA and live API key tests require user environment/Chrome remote debugging).

---

## 2. Professional Identity & Positioning

### Primary Professional Identity (Must Lead Everything)
- **Software Engineering**
- **Backend Development**
- **Cloud Computing**
- **AI-powered Software Systems**
- **Full-Stack Development**

### Secondary Skill (Must Remain Clearly Secondary)
- **Graphic Design** (supporting visual/UI sensibility, placed below core engineering sections)

---

## 3. Critical Project Rules & Restrictions

These rules remain active across **all** phases:
1. **Improve, do not rebuild** — Work within the existing portfolio rather than rewriting from scratch.
2. **One-page website** — Keep all content on a single page (`app/page.tsx`).
3. **Preserve tech stack** — Keep Next.js, React, TypeScript, Tailwind CSS v4, and Vercel deployment unless a genuine technical issue requires a change.
4. **Maintain working functionality** — Keep theme toggle, scroll progress, smooth section navigation, CV download, Web3Forms contact form (+ `mailto:` fallback), Design lightbox, and AI Chatbot working.
5. **No fabricated content** — Never invent experience, projects, achievements, certifications, metrics, or skills. Only use user-confirmed facts.
6. **Strict confidentiality** — Never expose confidential project names, client names, internal system names, private URLs, or proprietary company information (both in UI and in `lib/knowledge.ts` / `data/*`).
7. **Software Engineering first** — Primary identity must be Software Engineering; Graphic Design must remain secondary.
8. **Restrained UI** — Avoid unnecessary animations, excessive gradients, and decorative clutter.
9. **Responsive & maintainable** — Every change must be mobile-friendly, accessible, and clean.

---

## 4. Technology Stack

| Layer | Technology | Version / Notes |
|---|---|---|
| Framework | Next.js (App Router) | `^15.5.28` |
| UI Library | React / React DOM | `^19.1.1` |
| Language | TypeScript | `5.9` (`strict: true`) |
| Styling | Tailwind CSS + PostCSS | `^4.3.3` (`@tailwindcss/postcss`) |
| Fonts | `@fontsource-variable/inter`, `space-grotesk`, `jetbrains-mono` | `^5.3.0` |
| Icons | `lucide-react` + custom SVGs (`components/icons.tsx`) | `^1.40.0` |
| AI Chatbot | Next.js Route Handler (`/api/chat`) -> Gemini REST API + Groq REST API fallback | SSE streaming |
| Rate Limiting | `@upstash/ratelimit` + `@upstash/redis` (with in-memory fallback) | `^2.2.0` / `^1.40.0` |
| Contact Form | Web3Forms (`NEXT_PUBLIC_WEB3FORMS_KEY`) + `mailto:` fallback | Client-side fetch |
| Analytics | `@vercel/analytics` | `^2.0.1` |
| Hosting | Vercel | `https://anjan-das.vercel.app` |
| Data Storage | Static TypeScript modules (`data/*.ts`) | No database |

---

## 5. Existing Architecture

```text
app/
  api/chat/route.ts       # Streaming AI chatbot API (Gemini -> Groq fallback + rate limit)
  globals.css             # Tailwind v4 @theme inline, dark/light tokens, custom utility classes
  layout.tsx              # Root layout, fonts, metadata, JSON-LD Person schema, theme script, Analytics
  opengraph-image.tsx     # Dynamic 1200x630 PNG OpenGraph image
  page.tsx                # One-page composition of all sections + footer + ChatBot
  robots.ts               # Robots.txt disallowing /api/
  sitemap.ts              # XML sitemap for root URL
components/
  About.tsx               # Section 01: ID-badge portrait, bio, education, languages
  Achievements.tsx        # Section 06: Achievements list + Certifications cards
  ChatBot.tsx             # Floating terminal-style AI assistant with markdown rendering
  Contact.tsx             # Section 07: Direct email/location/socials + Web3Forms form
  DesignWork.tsx          # Section 04: Filterable masonry gallery + lightbox + case studies
  Experience.tsx          # Section 02: Vertical timeline with confidential lock badge
  Hero.tsx                # Top hero: status pill, name/role/tagline, CTAs, socials, RnDPipeline
  Navbar.tsx              # Fixed header, active section observer, theme toggle, CV download, scroll bar
  Oscilloscope.tsx        # Unused legacy canvas waveform component (not imported in page.tsx)
  Projects.tsx            # Section 03: 2-column grid of project cards with "Datasheet" spec tables
  RnDPipeline.tsx         # Interactive 4-stage SVG/RAF diagram (Research -> Prototype -> Test -> Ship)
  Section.tsx             # Reusable section wrapper with // index — label header & .trace line
  Skills.tsx              # Section 05: "Component inventory" cards with IC-pin .chip badges
  icons.tsx               # GitHub, LinkedIn, Behance SVG icons
  ui.tsx                  # Reveal (IntersectionObserver scroll-fade wrapper)
data/
  achievements.ts         # Achievements & certifications arrays
  chatbot.ts              # Extra context, suggested questions, greeting
  design.ts               # Design categories, gallery items, case studies
  experience.ts           # Work experience timeline items
  process.ts              # 4 stages for RnDPipeline
  profile.ts              # Core profile, education, languages, navLinks
  projects.ts             # Project cards data
  skills.ts               # Grouped skill inventory
lib/
  knowledge.ts            # Compiles data/* into chatbot system prompt + confidentiality rules
  ratelimit.ts            # Upstash Redis / in-memory rate limiter (5/min, 30/day)
public/
  cv.pdf                  # Downloadable CV (~4.03 MB)
  design/placeholder-*.svg # 8 placeholder SVGs
  images/profile.jpg      # Portrait (~152 KB)
  images/profile-2026.jpg # Duplicate portrait (~152 KB)
  projects/*.svg          # 4 placeholder project SVGs
```

---

## 6. Existing Features

- **Dark / Light Theme Toggle:** Persisted in `localStorage` (`theme`), initialized before hydration in `app/layout.tsx` to avoid flash.
- **Sticky Navigation & Scroll Progress:** Active section highlighting via `IntersectionObserver`, mobile hamburger menu, CV download button, and bottom 2px scroll-progress bar.
- **Interactive R&D Pipeline (`RnDPipeline.tsx`):** Animated 4-stage cycle (`Research -> Prototype -> Test -> Ship`) with pause-on-hover, click-to-jump stages, and `prefers-reduced-motion` support.
- **Projects with Technical Datasheets:** Category/status badges, spec key-value tables, tech tags, and optional GitHub/demo links.
- **Filterable Design Gallery & Lightbox:** Category tabs (`All`, `Social`, `Banner`, `Branding`), full-screen modal with `Escape` and `ArrowLeft`/`ArrowRight` keyboard navigation, and optional Case Studies block.
- **Contact Form:** Honeypot `botcheck`, validation, Web3Forms submission with `mailto:` fallback if API key is absent.
- **AI Lab Assistant (`ChatBot.tsx`):** Streaming responses from Gemini/Groq grounded strictly in `data/*`, supporting English and Bangla, with suggested prompts and rate limiting.

---

## 7. Current Design System

- **Theme Concept:** "The Engineer's Lab" (blueprint grid background, lab panels, monospaced technical labels)
- **Dark Palette (Default):** `--bg: #0b1120`, `--bg-2: #0f172a`, `--panel: #111a2e`, `--text: #e2e8f0`, `--muted: #94a3b8`, `--signal: #22d3ee` (cyan), `--amber: #f59e0b`, `--ok: #34d399`
- **Light Palette:** `--bg: #f3f6fb`, `--panel: #ffffff`, `--text: #0f172a`, `--muted: #475569`, `--signal: #0e7490`
- **Typography:**
  - Display: `Space Grotesk Variable`
  - Body: `Inter Variable`
  - Mono / Labels: `JetBrains Mono Variable`

---

## 8. Confirmed Content (Observed in Repository)

- **Name:** Anjan Kumar Das
- **Location:** Rajshahi, Bangladesh
- **Email:** `antudas954@gmail.com`
- **GitHub:** `https://github.com/Anjaankdas`
- **Education:** B.Sc. in Computer Science & Engineering, Varendra University (2026), CGPA 3.60 / 4.00
- **Languages:** Bangla (Native), English (Fluent)
- **Experience (Confirmed):**
  - Current full-time R&D Engineer (2026 — Present, confidential employer/project details: AI-powered document processing systems, secure backend architecture, authentication, audit logging, product research)
  - Part-time Graphics Designer (employer & dates currently placeholder)
  - Data Entry Associate at Chorcha (2025, Remote)
  - Marketing Associate at Maloncho (Jan 2024 — Jul 2024, Internship)
- **Projects (Confirmed in `data/projects.ts`):**
  1. Blockchain-Based Secure Medical Record Exchange (B.Sc. Thesis — Ethereum Sepolia, Solidity, IPFS, AES-256-GCM, XGBoost ROC-AUC 0.80, Federated Learning)
  2. Tree Vibration Monitoring System (Academic — ESP32, ADXL345, Embedded C)
  3. IoT-Based Air Pollution Monitoring System (Supervised by Mohammad Faisal Al-Naser, Lecturer, Varendra University)
  4. Competition Robots — Robo Soccer, LFR & Drone (VU Robotics Society, Tech-MAYHEM 2023 at RUET)
- **Skills (Confirmed in `data/skills.ts`):**
  - Languages: C, C++, Java, JavaScript, Python
  - AI & Backend: LLM / VLM Integration, FastAPI, REST APIs, PostgreSQL, MySQL, Redis, Automated Testing
  - Frontend: React, HTML, CSS, Tailwind CSS
  - Blockchain: Solidity (learning), Ethereum (learning), Remix IDE, IPFS
  - IoT & Embedded: ESP32, Arduino, Embedded C, Sensors (ADXL345)
  - Design: Photoshop, Illustrator, Figma, Canva
  - Tools: Git, GitHub, VS Code, Linux
- **Achievements & Certifications (Confirmed in `data/achievements.ts`):**
  - Qualified for the ICPC Preliminary Contest (2023)
  - Line Bot Pursuit — Tech-MAYHEM, RUET (2023)
  - Built Robo Soccer, Line Following Robot and Drone — VU Robotics Society
  - IoT Air Pollution Monitoring System under faculty supervision
  - Active member, Varendra University Robotics Club
  - Cyfrin Updraft: Solidity Smart Contract Development (Ongoing)
  - Udemy (Jonas Schmedtmann): The Complete JavaScript Course: From Zero to Expert! (Completed)

---

## 9. Missing Information & Placeholders to Resolve with User

1. **Social & Portfolio Links:**
   - Real LinkedIn URL (currently `https://www.linkedin.com/in/your-linkedin-id`)
   - Real Behance / Dribbble URL (currently `https://www.behance.net/your-behance-id`, or remove if none)
2. **Experience Details:**
   - How to display the current confidential employer (e.g., `"Confidential Tech Company"` or `"Stealth / Confidential"` instead of `"Company X"`), and exact start month/year.
   - Real name and dates for `"Company Y"` (Graphics Designer), or whether to anonymize/remove.
   - Whether to keep or de-emphasize non-engineering roles (Data Entry Associate, Marketing Associate).
3. **Software / Backend / Cloud / AI Projects:**
   - Currently `data/projects.ts` has **zero** pure Software Engineering, Backend, Cloud, or AI-powered software system projects (aside from the AI component of the blockchain thesis). Need user-confirmed public/personal/academic software projects, GitHub repo URLs, and live demo URLs.
   - Real project screenshots/diagrams to replace `public/projects/*.svg` placeholders.
   - Exact MCU/sensor/output details for the Air Pollution project (currently marked `// TODO`).
4. **Cloud Computing & Additional Verified Skills:**
   - Which specific Cloud platforms/services (e.g., AWS, GCP, Azure, Vercel, Docker, CI/CD) the user has hands-on experience with.
5. **Graphic Design Content:**
   - Real design images to replace `public/design/placeholder-*.svg`, or whether to slim down the Design section / remove the template-text `designCaseStudies`.
6. **Certifications & CV:**
   - Certificate verification URLs (currently `""`).
   - Confirmation that `public/cv.pdf` (~4.03 MB) is up-to-date and whether it should be compressed/replaced.
7. **Chatbot Model Configuration:**
   - Verify whether `GEMINI_MODEL` is set on Vercel or if `GEMINI_DEFAULT` (`gemini-3.8-flash`, `gemini-3.5-flash-lite`) in `app/api/chat/route.ts` needs updating to current valid model IDs.

---

## 10. Development Roadmap (Proposed)

- **Phase 1 (Completed):** Complete Codebase Audit & Context Establishment (`PORTFOLIO_PROJECT_CONTEXT.md`).
- **Phase 2 & 3 (Implemented):**
  - **Professional Identity:** Updated `data/profile.ts` and `app/layout.tsx` to lead with `Software Engineer` (`Backend & Cloud Computing · AI-Powered Software Systems`), fixed `"an Software Engineer"` grammar to `"a Software Engineer"`, and updated SEO keywords.
  - **Section Order (`app/page.tsx` & `data/profile.ts`):** Reordered to `Hero` -> `About (01)` -> `Skills (02)` -> `Experience (03)` -> `Projects (04)` -> `Achievements (05)` -> `Design Portfolio (06)` -> `Contact (07)`.
  - **Placeholder & Confidentiality Cleanup:** Replaced `"Company X"` / `"Company Y"` / `"20XX — 20XX"` and `your-linkedin-id` / `your-behance-id` placeholders; guarded empty LinkedIn links in `Hero.tsx` and `Contact.tsx`; removed incomplete `designCaseStudies`; removed placeholder project SVG previews in `Projects.tsx`; tightened `lib/knowledge.ts` confidentiality rules.
  - **Visual & UI Refinement:** Softened blueprint grid and shadows in `app/globals.css`; removed decorative `.trace::after` pulse, `.led` blink, Hero `animate-bounce`, `RnDPipeline` `animate-ping`, About `"R&D · Lab Access"` badge, and `Section` rotated diamond; reorganized `Skills` into 8 clean categories (`lg:grid-cols-4`); separated `Achievements` into Competitions, Engineering & Academic Activities, Completed Certifications, and Ongoing Learning; switched `DesignGallery` to a clean `aspect-[4/3]` responsive grid.
  - **Preserved Features:** Dark/light theme toggle, sticky `Navbar` with active section observer & scroll progress, interactive `RnDPipeline`, filterable `DesignGallery` + keyboard lightbox, Web3Forms/`mailto:` `ContactForm`, and streaming `ChatBot` + rate limiter.
  - **Verification:** `npm run lint` (`tsc --noEmit`) and `npm run build` both exited with code `0`. Live browser visual inspection could not run because Chrome DevTools (`DevToolsActivePort`) was not available.
- **Phase 4 (Completed):** Technical Hardening, SEO & Final QA:
  - **SEO & Metadata:** Added `alternates.canonical: "/"` and `knowsAbout` to JSON-LD `Person` schema in `app/layout.tsx`; added vector monogram favicon `app/icon.svg`.
  - **Verified Checks (PASS):**
    - `npm run lint` (`tsc --noEmit`): PASS (exit 0)
    - `npm run build` (`next build`): PASS (exit 0, 9/9 static pages generated)
    - Local HTTP checks on `next start`: `GET /` (200, contains `Software Engineer` & canonical), `GET /robots.txt` (200), `GET /sitemap.xml` (200), `GET /icon.svg` (200), `POST /api/chat` invalid body (400), `POST /api/chat` without local keys (503 graceful fallback).
    - Placeholder/confidentiality grep across `app/`, `components/`, `data/`, `lib/`: 0 remaining `Company X`, `Company Y`, `your-linkedin-id`, `your-behance-id`, `20XX`, or `TODO` strings.
  - **Not Tested (Requires User Environment):**
    - Live Chrome visual/responsive inspection (1440px, 1366px, 768px, 390px, 360px) — blocked by missing `DevToolsActivePort`.
    - Live Gemini/Groq API streaming & Web3Forms email delivery — not tested locally (no `.env.local` secrets; avoided sending test emails).
  - **Known Limitations & Remaining Tasks for User:**
    - Add real LinkedIn URL, Behance URL (if any), Cloud/DevOps skills, public Software/Backend/AI projects, real design images (replacing `public/design/placeholder-*.svg`), and certificate URLs.
    - Review unused legacy/duplicate files (`components/Oscilloscope.tsx`, `data/profile.jpg.png`, `public/images/profile.jpg`, `public/projects/*.svg`) and heavy `public/cv.pdf` (~4.03 MB).
    - Verify `GEMINI_MODEL` / `GEMINI_DEFAULT` (`gemini-3.8-flash`, `gemini-3.5-flash-lite`) in `app/api/chat/route.ts` against active Gemini API model IDs.

---

## 11. Important Decisions & Restrictions

- No files modified or deleted during Phase 1 (only `PORTFOLIO_PROJECT_CONTEXT.md` created).
- Working tree currently has uncommitted local changes from before Phase 1 (`.env.example`, `README.md`, `app/api/chat/route.ts`, `data/profile.ts`, `public/images/profile-2026.jpg`) — preserve these unless explicitly instructed otherwise.
- All subsequent phases must update this file upon completion.
