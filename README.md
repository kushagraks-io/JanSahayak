<div align="center">

# JanSahayak 🇮🇳

**सरकारी योजनाएं, अब आपकी भाषा में। · Government Welfare Schemes in Your Language**

[![React](https://img.shields.io/badge/React-19-0F172A?style=for-the-badge&logo=react&logoColor=61DAFB)](./src/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7-0F172A?style=for-the-badge&logo=typescript&logoColor=3178C6)](./tsconfig.json)
[![Gemini API](https://img.shields.io/badge/Google_GenAI-Gemini-0F172A?style=for-the-badge&logo=googlegemini&logoColor=8E75B2)](./package.json)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)](./package.json)
[![Vite](https://img.shields.io/badge/Vite-8-0F172A?style=for-the-badge&logo=vite&logoColor=646CFF)](./vite.config.ts)

*A multilingual, AI-assisted civic-tech platform simplifying welfare scheme discovery, eligibility checks, document readiness, and application tracking for Indian citizens in Hindi, Marathi, and English.*

</div>

---

## Problem Statement

Millions of eligible Indian citizens miss out on public welfare programs because of:
- Complex eligibility clauses scattered across English-only portals.
- Unclear required-document checklists prior to visiting local service centers.
- High friction in tracking application milestones on low-end mobile devices.

## Solution & Capabilities

**JanSahayak** bridges the civic accessibility gap through a mobile-first, multilingual workflow:

- **Multilingual Civic UX** — Native support for **Hindi**, **Marathi**, and **English**, designed for first-time digital applicants, farmers, and rural households.
- **AI-Assisted Scheme Guidance** — Powered by `@google/genai` (Gemini API) to help citizens understand scheme criteria and next steps in plain, conversational language.
- **Guided Eligibility Screening** — Structured profile matching that surfaces relevant central and state welfare programs.
- **Document Readiness & Upload Flow** — Clear per-scheme document checklists with real-time upload validation feedback.
- **Transparent Application Tracker** — Visual stage-by-stage progress dashboard reducing uncertainty after submission.

---

## Architecture & Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend UI** | React 19, TypeScript, Tailwind CSS v4, Motion (`motion`), Lucide Icons |
| **AI & Server Integration** | `@google/genai` (Google Gemini SDK), Express.js, `dotenv` |
| **Build & Dev Tooling** | Vite 8, `tsx`, `esbuild` |

---

## Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/kushagraks-io/JanSahayak.git
cd JanSahayak
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env` and add your Gemini API key:

```bash
cp .env.example .env
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Typecheck & Production Build

```bash
npm run lint
npm run build
```

---

## Disclaimer

JanSahayak is an independent civic-tech demonstration project built for social impact. Eligibility screenings, document uploads, and tracking timelines are illustrative workflows and are not affiliated with official government portals.

---

## Author

Built by **Kushagra Shukla** — [Portfolio](https://kushagrashukla.dpdns.org/) · [LinkedIn](https://www.linkedin.com/in/kushagrashukla10/) · [GitHub](https://github.com/kushagraks-io)
