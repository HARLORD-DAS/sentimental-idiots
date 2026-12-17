# SentimentalVision — AI-Powered Facial Emotion Analysis Platform

A futuristic, Vercel-deployable **frontend-only prototype** for an AI-Powered Facial Emotion Analysis Platform built with **Next.js 14 (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Recharts**, and **Lucide React**.

> **Important Disclaimer:** This is a frontend-only UI/UX prototype. No real AI model, Python backend, database, or external API is connected. All emotion predictions and confidence distributions are **simulated demonstration results**.

---

## Features & Pages

- **Overview (`/`)**: Hero introduction, seven expression categories strip, and interactive module navigation cards.
- **Dashboard (`/dashboard`)**: KPI cards (Total Faces Analyzed, Happy %, Sad %, Neutral %), Emotion Distribution Pie Chart, Weekly Analysis Bar Chart, and Recent Activity synced with `localStorage`.
- **Facial Emotion Analysis (`/analysis`)**: Drag-and-drop image upload, local file preview, 4 built-in sample portraits, animated scan effect, simulated expression results, and confidence score visualization.
- **Live Camera Preview (`/webcam`)**: Browser `navigator.mediaDevices.getUserMedia` camera permission request, Start/Stop camera controls, status indicator, and local PNG snapshot capture (no real-time AI inference).
- **Emotion Analytics (`/analytics`)**: Interactive Pie, Bar, and Valence Donut charts plus percentage cards across all 7 emotions (`Happy`, `Sad`, `Angry`, `Fear`, `Surprise`, `Disgust`, `Neutral`).
- **Analysis History (`/history`)**: Searchable, filterable, and sortable history table backed by `localStorage` with JSON export and sample reset.
- **About Project (`/about`)**: Project overview, objectives, tech stack, frontend architecture, and future roadmap.

---

## Project Structure

```text
facial-emotion-platform/
├── app/
│   ├── page.tsx
│   ├── layout.tsx
│   ├── globals.css
│   ├── dashboard/page.tsx
│   ├── analysis/page.tsx
│   ├── webcam/page.tsx
│   ├── analytics/page.tsx
│   ├── history/page.tsx
│   └── about/page.tsx
├── components/
│   ├── AppShell.tsx
│   ├── EmotionBadge.tsx
│   └── SimulationBanner.tsx
├── lib/
│   ├── sampleData.ts
│   ├── storage.ts
│   └── types.ts
├── public/
│   └── samples/
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build Check

```bash
npm run build
npm run start
```

---

## GitHub & Vercel Deployment

1. Push this repository to GitHub (`main` branch).
2. Sign in to [vercel.com](https://vercel.com) and click **Add New Project**.
3. Import your GitHub repository (`sentimentalanalysis`).
4. Keep the default Next.js framework preset (`npm run build` / `.next`) and click **Deploy**.
