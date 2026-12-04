# Suraj Sukhadev Mane — Developer Portfolio

A modern, responsive, SEO-optimized developer portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**.

## Features

- **Dark Mode & Light Mode**: Persistent theme switching powered by `next-themes` with system preference support and zero layout shift.
- **Responsive & Accessible**: Mobile navigation drawer, keyboard focus management, skip-to-content link, semantic HTML landmarks, and `prefers-reduced-motion` support.
- **Resume-Driven Content**: Centralized data in `lib/constants.ts` covering:
  - **Hero & About**: Summary, availability, and academic/professional highlights.
  - **Experience**: Timeline showcasing **Codeest Software Technology Pvt. Ltd.** and the **ARS-AUTOWORKS – Automotive Workshop Management System** project with full responsibilities and tech stack (`Angular 14`, `Ionic`, `TypeScript`, `C#`, `ASP.NET Core Web API`, `Entity Framework Core`, `SQL Server`, `Cosmos DB`, `CQRS`, `MediatR`, `RDLC Reports`).
  - **Skills**: Filterable categories covering Languages, Frontend, Backend, Databases, Design Patterns, Agentic AI & LLM, and Tools & Practices.
  - **Projects**: `WanderLust - Vacation Rental Platform` and `SuRushi - Paper Trading Platform` with live demo & GitHub links.
  - **Freelance Services**: Service offerings for startups, recruiters, and international clients.
  - **Achievements, Certifications & Education**: Merit scholarship, TCS iON NQT Cognitive, certifications, and B.Tech CSE (9.06 CGPA), HSC (91.16%), SSC (89.80%).
  - **Resume & Contact**: PDF download/preview (`public/resume/Suraj_Mane_Resume.pdf`), one-click email copy, and inquiry form.
- **SEO Ready**: OpenGraph metadata, Twitter cards, and JSON-LD `Person` structured data.

## Tech Stack

- **Framework**: Next.js 16.2.6 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4, `tw-animate-css`
- **Animations**: Framer Motion
- **Icons**: Lucide React, React Icons
- **Theming**: `next-themes`

## Getting Started

### Prerequisites

- Node.js 18.18+ or 20+
- npm 9+

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm run start
```

### Type Check

```bash
npx tsc --noEmit
```

## Project Structure

```text
├── app/
│   ├── globals.css          # Theme variables (light/dark) and Tailwind v4 setup
│   ├── layout.tsx           # Fonts, SEO metadata, JSON-LD schema, ThemeProvider
│   └── page.tsx             # Main portfolio page composition
├── components/
│   ├── common/
│   │   ├── Navigation.tsx   # Sticky header, mobile drawer, theme toggle
│   │   └── Footer.tsx       # Footer navigation and social links
│   └── sections/
│       ├── Hero.tsx
│       ├── About.tsx
│       ├── Experience.tsx
│       ├── Skills.tsx
│       ├── Projects.tsx
│       ├── Services.tsx
│       ├── Certifications.tsx
│       ├── Education.tsx
│       ├── ResumeSection.tsx
│       └── Contact.tsx
├── lib/
│   ├── animations.ts        # Framer Motion variants
│   ├── constants.ts         # Single source of truth for portfolio content
│   └── utils.ts
└── public/
    ├── projects/            # Project preview screenshots
    └── resume/              # Suraj_Mane_Resume.pdf
```

## Deployment

### Deploy to Vercel (Recommended)

1. Push the repository to GitHub.
2. Import the project in [Vercel](https://vercel.com/new).
3. Keep the default Next.js build settings (`npm run build`).
4. Click **Deploy**.

### Deploy to Any Node.js Host

```bash
npm ci
npm run build
npm run start
```
