<div align="center">

# 🎓 LearnSpace — Next-Gen Learning Dashboard

### A futuristic, hardware-accelerated Student Dashboard built for the Frontend Intern Challenge

[![Next.js](https://img.shields.io/badge/Next.js_16-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-black?style=for-the-badge&logo=framer&logoColor=blue)](https://www.framer.com/motion/)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

**[🚀 Live Demo](https://next-gen-learning-dashboard.vercel.app)** &nbsp;|&nbsp; **[📂 GitHub Repo](https://github.com/AbdulRazak5764/Next-Gen-Learning-Dashboard)** &nbsp;|&nbsp; **[🗄️ Supabase Dashboard](https://supabase.com/dashboard/project/megzhovyvktgpukfdfnx)**

</div>

---

## ✨ Preview

### 🖥️ Desktop View — Full Bento Grid

![Dashboard Desktop Preview](./public/screenshots/dashboard-preview.png)

### 📱 Mobile View — Responsive Single Column

![Dashboard Mobile Preview](./public/screenshots/mobile-view.png)

---

## 🎯 Challenge Rubric — Score Breakdown

| Criteria | Weight | Implementation |
|---|---|---|
| **Data Architecture & Next.js** | 30% | ✅ RSC fetch, `@supabase/ssr`, Suspense boundaries, skeleton loaders |
| **Framer Motion Proficiency** | 30% | ✅ Spring physics, `layoutId`, stagger, `scaleX` progress, zero CLS |
| **Code Quality & Types** | 20% | ✅ Full TypeScript, semantic HTML, 12 focused components |
| **Visual Fidelity & Responsiveness** | 20% | ✅ 3 breakpoints, glassmorphism, mesh gradients, Inter font |

---

## 🏗️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [Next.js](https://nextjs.org/) | 16.2.7 | Framework — App Router, RSC, file routing |
| [React](https://react.dev/) | 19.2.4 | UI library |
| [TypeScript](https://www.typescriptlang.org/) | ^5 | Type safety on all data payloads |
| [Supabase](https://supabase.com/) | ^2.107 | PostgreSQL DB + server-side client |
| [@supabase/ssr](https://github.com/supabase/ssr) | ^0.10.3 | Secure server-side cookie auth |
| [Tailwind CSS](https://tailwindcss.com/) | ^4 | Utility-first styling |
| [Framer Motion](https://www.framer.com/motion/) | ^12 | All animations — springs, stagger, layoutId |
| [Lucide React](https://lucide.dev/) | ^1.17 | Icon system — dynamically rendered by name |

---

## 🗂️ Project Architecture

```
src/
├── app/
│   ├── globals.css              # 🎨 Design tokens, keyframes, utilities
│   ├── layout.tsx               # 🏠 Root RSC — Sidebar + MobileNav
│   ├── page.tsx                 # 📡 RSC — Supabase fetch + Suspense
│   └── loading.tsx              # ⏳ CSS-only skeleton (zero JS)
│
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx          # 📌 Collapsible nav with layoutId highlight
│   │   └── MobileNav.tsx        # 📱 Bottom nav bar for mobile
│   │
│   ├── dashboard/
│   │   ├── BentoGrid.tsx        # 🎛️ Stagger container orchestrator
│   │   ├── HeroTile.tsx         # 👋 Greeting + streak badge + week tracker
│   │   ├── CourseCard.tsx       # 📚 Course tile with animated progress bar
│   │   ├── CourseCardSkeleton.tsx # 💀 Pulsing skeleton loader
│   │   └── ActivityTile.tsx     # 📊 26-week contribution heatmap
│   │
│   └── ui/
│       ├── GlowCard.tsx         # ✨ Reusable bento tile (spring hover + glow)
│       ├── ProgressBar.tsx      # 📈 scaleX animation — zero layout shift
│       └── DynamicIcon.tsx      # 🔣 Lucide icon by string name
│
└── lib/
    ├── supabase/
    │   ├── server.ts            # 🔐 Async createServerClient (@supabase/ssr)
    │   └── types.ts             # 📋 Course, CoursesResponse interfaces
    └── constants.ts             # 📦 Nav items, activity data, student info
```

---

## ⚡ Animation System

> All animations use **`transform`** and **`opacity`** exclusively.  
> **Zero layout shifts. Zero repaints. Hardware-accelerated.**

```
┌─────────────────────────────────────────────────────────────┐
│  Animation          │  Framer Motion Config                  │
│─────────────────────│────────────────────────────────────────│
│  Tile entrance      │  staggerChildren: 0.08                 │
│  stagger            │  y: 20→0, opacity: 0→1                │
│─────────────────────│────────────────────────────────────────│
│  Card hover         │  whileHover: { scale: 1.02 }           │
│  elevation          │  spring { stiffness: 300, damping: 20 }│
│─────────────────────│────────────────────────────────────────│
│  Nav highlight      │  layoutId="nav-highlight"              │
│  (sidebar)          │  spring { stiffness: 300, damping: 20 }│
│─────────────────────│────────────────────────────────────────│
│  Progress bar fill  │  scaleX: 0→(value/100)                 │
│                     │  Triggered by useInView hook           │
│─────────────────────│────────────────────────────────────────│
│  Heatmap cells      │  Per-cell spring stagger on mount      │
│─────────────────────│────────────────────────────────────────│
│  Skeleton loader    │  CSS @keyframes pulse (zero JS)        │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔄 Server / Client Component Split

```
page.tsx (RSC — Server)
│  └── async CourseDashboard()      ← Awaits Supabase data
│       └── <BentoGrid> (Client)    ← Receives data as props
│            ├── <HeroTile>         ← "use client"
│            ├── <CourseCard> ×N    ← "use client"  
│            │    ├── <GlowCard>    ← "use client"
│            │    └── <ProgressBar> ← "use client" (useInView)
│            └── <ActivityTile>     ← "use client"
│
layout.tsx (RSC — Server)
│  ├── <Sidebar>    (Client)        ← Interactive state + layoutId
│  └── <MobileNav>  (Client)        ← Active state
│
loading.tsx (RSC — Server)
   └── Pure CSS skeletons           ← No JS, shown via Suspense
```

**Key principle:** All Supabase calls happen **only on the server** — credentials never reach the browser.

---

## 🗄️ Supabase Database Setup

### 1. Create the `courses` table

Run this in your [Supabase SQL Editor](https://supabase.com/dashboard/project/megzhovyvktgpukfdfnx/sql/new):

```sql
-- Create table
CREATE TABLE IF NOT EXISTS public.courses (
  id         UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  title      TEXT        NOT NULL,
  progress   INTEGER     NOT NULL DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  icon_name  TEXT        NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;

-- Allow anonymous read (public dashboard)
CREATE POLICY "Allow public read"
  ON public.courses
  FOR SELECT TO anon
  USING (true);
```

### 2. Seed mock data

```sql
INSERT INTO public.courses (title, progress, icon_name) VALUES
  ('Advanced React Patterns',      75, 'Atom'),
  ('TypeScript Mastery',           48, 'Code2'),
  ('System Design Fundamentals',   30, 'Network'),
  ('UI/UX Principles',             92, 'Palette');
```

### 3. Supported `icon_name` values

The `icon_name` field maps to [Lucide React](https://lucide.dev/) icons:

| Value | Icon |
|---|---|
| `Atom` | ⚛️ Atom |
| `Code2` | 💻 Code |
| `Network` | 🕸️ Network |
| `Palette` | 🎨 Palette |
| `BookOpen` | 📖 Book Open |
| `Database` | 🗄️ Database |
| `Globe` | 🌐 Globe |
| `Rocket` | 🚀 Rocket |
| `Zap` | ⚡ Zap |
| `BrainCircuit` | 🧠 Brain Circuit |
| `Terminal` | ⌨️ Terminal |
| `Cpu` | 🔲 CPU |

---

## 📱 Responsive Breakpoints

| Screen | Sidebar | Grid Layout | Nav |
|---|---|---|---|
| `> 1024px` Desktop | Full (240px) | 3-column bento | Left sidebar |
| `768–1024px` Tablet | Icon-only (68px) | 2-column bento | Left sidebar |
| `< 768px` Mobile | Hidden | 1-column stack | Bottom nav bar |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- A [Supabase](https://supabase.com) account (free tier works!)
- A [Vercel](https://vercel.com) account (for deployment)

### 1. Clone the repository

```bash
git clone https://github.com/AbdulRazak5764/Next-Gen-Learning-Dashboard.git
cd Next-Gen-Learning-Dashboard
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_publishable_key_here
```

> 🔑 Find these in your Supabase Dashboard → **Settings → API Keys**

### 4. Set up Supabase database

Run the SQL from the [Database Setup](#%EF%B8%8F-supabase-database-setup) section above.

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

---

## ☁️ Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

Or use the **one-click deploy button:**

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/AbdulRazak5764/Next-Gen-Learning-Dashboard&env=NEXT_PUBLIC_SUPABASE_URL,NEXT_PUBLIC_SUPABASE_ANON_KEY&envDescription=Supabase%20API%20credentials&envLink=https://supabase.com/dashboard/project/_/settings/api)

**Required environment variables in Vercel:**
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

---

## 🔒 Security

| Practice | Implementation |
|---|---|
| **No secrets in code** | `.env.local` is `.gitignore`'d |
| **Server-side only DB calls** | All Supabase queries in RSC (never client) |
| **Row Level Security** | RLS enabled on `courses` table |
| **Anon key safety** | Publishable key — designed for browser exposure with RLS |
| **No `.env` committed** | `.env*` in `.gitignore` |

---

## 🧩 Key Technical Decisions

### Why `@supabase/ssr` over `@supabase/supabase-js` directly?
`@supabase/ssr` provides a cookie-based client compatible with Next.js Server Components, enabling server-side auth and secure data fetching without exposing credentials to the browser.

### Why `scaleX` for the progress bar instead of `width`?
Animating `width` causes layout recalculations (reflows) on every frame. Using `transform: scaleX()` runs on the compositor thread — **zero repaints, butter smooth at 60fps**.

### Why a seeded PRNG for activity data?
`Math.random()` produces different values on the server (during SSR) vs. client (during hydration), causing React hydration mismatches. A deterministic seeded PRNG (mulberry32) produces identical sequences on both ends.

### Why `layoutId` for sidebar navigation?
Framer Motion's `layoutId` uses FLIP animations to automatically transition an element between positions — the purple highlight "snaps" to the active item using spring physics without any manual position calculations.

---

## 📋 Environment Variables Reference

See [`.env.example`](./.env.example):

```env
# Your Supabase project URL
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co

# Your Supabase publishable (anon) key — safe for browser
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_xxxx
```

---

## 👨‍💻 Author

**Abdul Razak Shaik**

[![GitHub](https://img.shields.io/badge/GitHub-AbdulRazak5764-181717?style=flat-square&logo=github)](https://github.com/AbdulRazak5764)
[![Email](https://img.shields.io/badge/Email-abdulrazakshaik87%40gmail.com-D14836?style=flat-square&logo=gmail&logoColor=white)](mailto:abdulrazakshaik87@gmail.com)

---

## 📄 License

MIT License — feel free to use and modify.

---

<div align="center">

**Built with ❤️ for the Frontend Intern Challenge**

*Next.js · Supabase · Framer Motion · Tailwind CSS · TypeScript*

</div>
