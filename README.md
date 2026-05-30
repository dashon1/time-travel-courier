# Time-Travel Courier

**A history adventure game for kids ages 7–12. Deliver artifacts. Explore civilizations. Learn real history.**

Time-Travel Courier puts kids in the cockpit of a time machine and sends them on delivery missions to Ancient Egypt, Ancient Rome, and the Mayan Civilization. Each mission is a structured learning experience: read a briefing, explore the civilization's map, complete a mini-game, answer a quiz, and earn a badge.

---

## What It Does

Players take on the role of a **Time-Travel Courier** — a special agent who travels back in time to deliver important items to historical figures. Every delivery mission is tied to a real historical learning goal:

- Deliver a **papyrus scroll** to an Egyptian scribe — learn how hieroglyphics and papyrus worked
- Bring a **measuring rope** to a pyramid architect — discover how Egyptians used math to build the pyramids
- Hand a **road plan** to a Roman engineer — understand how Roman roads connected the empire

Each mission follows a five-step flow: **Mission Briefing → Exploration Scene → Mini-Game → Quiz → Reward**

---

## Features

- **3 unlocked civilizations**: Ancient Egypt, Ancient Rome, and the Mayan Civilization
- **9+ story missions** (3 per civilization) with unique delivery items, locations, and characters
- **Interactive exploration maps** for each civilization
- **Mini-games** embedded in each mission for hands-on engagement
- **Quiz system** to check comprehension after each exploration
- **Artifact Museum** — collect artifacts earned from completed missions
- **Interactive Timeline** — see all civilizations placed on a visual history timeline
- **Multiple player profiles** — family-friendly, supports multiple kids on one device
- **Guest mode** — play instantly without creating an account
- **Parent/Teacher Dashboard** — track progress, stars earned, and missions completed
- **Courier Rank system** — kids level up from "New Courier" to "History Explorer" and beyond
- **Animated welcome screen** with a custom SVG time machine and starfield

---

## Civilizations & Time Periods

| Civilization | Time Period | Unlock Status |
|--------------|------------|---------------|
| Ancient Egypt | ~3000 years ago | Unlocked |
| Ancient Rome | ~2000 years ago | Unlocked |
| Mayan Civilization | ~1500 years ago | Unlocked |

---

## Age Range & Curriculum Fit

- **Ages:** 7–12 (Grades 2–6)
- **Subject:** Social Studies / History — Ancient Civilizations
- **Standards alignment:**
  - CCSS Social Studies — Understanding historical context and civilizations
  - National Council for Social Studies (NCSS) — Time, Continuity, and Change

---

## Screen Architecture

| Screen | Purpose |
|--------|---------|
| Welcome Screen | Start adventure, choose profile, or play as guest |
| Time Hub | Central navigation hub — pick a civilization |
| Civilization Selection | Choose from Egypt, Rome, or Maya |
| Civilization Map | Explore the civilization, pick a mission |
| Mission Briefing | Read the delivery assignment and learning goal |
| Exploration Scene | Interactive scene — learn about the civilization |
| Mini-Game | Hands-on activity tied to the learning goal |
| Quiz Screen | Answer questions about what was learned |
| Reward Screen | Earn stars and artifacts |
| Artifact Museum | View collected artifacts from all missions |
| Timeline | Visual history timeline across all civilizations |
| Parent Dashboard | Progress tracking and session history |
| Settings | Adjust reading level and preferences |

---

## Getting Started

### Prerequisites
- Node.js 18+
- pnpm

### Install & Run
```bash
pnpm install
pnpm dev
```

### Build for Production
```bash
pnpm build
```
Output goes to `dist/`.

---

## Tech Stack

- **React 18** + TypeScript
- **React Router v6** — multi-screen navigation
- **React Context API** — global game state (profile, progress, artifacts)
- **Vite** build tool
- CSS Modules per screen
- No backend required — fully client-side with local state

---

## Pricing

| License | Price | Who It's For |
|---------|-------|-------------|
| Single User | $9 | One child at home |
| Classroom License | $19 | Up to 35 students — includes teacher dashboard |
| School License | $49 | Unlimited classrooms, full parent/teacher access |

---

## License

Copyright © 2026 AI Microtech Link. All rights reserved.
