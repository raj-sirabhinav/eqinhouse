# eqinhouse.com // RevOps Systems Architecture Studio

High-performance, dark-mode-first multi-page web application for **eqinhouse.com**, an elite B2B RevOps Systems Architecture Studio catering to venture-backed B2B scaleups ($3M–$30M ARR, $15k–$100k+ ACV).

## 🚀 Architecture Overview

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS with custom Design Tokens
- **Animations & Physics**: Framer Motion + Canvas Confetti + Custom SVG stroke-dashoffset hydraulic flows
- **Routing**: React Router DOM (v7) with smooth cubic-bezier route transitions

## 🎨 Visual Tokens & Design System

- **Primary Surface**: Deep Slate (`#0F172A`)
- **Secondary Surface**: Dark Slate Tint (`#1E293B`)
- **Elevated Borders**: Subdued Slate Border (`#334155`)
- **Primary Accent / Success**: Neon Mint/Teal (`#10B981`, `#00F5A0`)
- **Secondary Accent**: Electric Violet (`#8B5CF6`, `#A78BFA`)
- **Warning / Revenue Burn**: Pulsing Coral Crimson (`#EF4444`)
- **Typography**: Space Grotesk (Headlines), JetBrains Mono (Code/Badges), Inter (Body)
- **Background Texture**: 32px isometric engineering grid + ambient radial glow nodes

## 📑 Multi-Page Modules

1. **Pipeline Intelligence Hub (`/`)**
   - Hero Header with mission-critical architecture status badge
   - Interactive Pipeline Latency & Financial Impact Calculator (1 to 60 minutes)
   - Dynamic real-time calculation calibrated to the Standard Enterprise Baseline ($360,000/yr ARR recovery + $94,800/yr operational savings)
   - 4-stage interactive architecture simulator & workflow comparison (MIT/HBR 5m vs. 10m vs. 30m decay & Velocify nearly 5x advantage)

2. **Three-Stage Engineering Roadmap (`/services`)**
   - Interactive Mode Toggle: "Manual SDR Triage (42m lag)" vs "Automated Inbound (<60s)" with comparison table
   - Three-Stage Engineering Roadmap cards with deliverables & explicit anti-scope boundaries:
     - **Stage 1**: Forensic Pipeline & Latency Audit ($3,500 fixed | 7-day sprint | 20-minute discovery call)
     - **Stage 2**: Deterministic Pipeline Deployment ($12,500 fixed | 30-day sprint — 4 Locked Production Engines)
     - **Stage 3**: Active Pipeline Safeguard Retainer ($6,500/month recurring)
   - Approved billing in USD/EUR/GBP for Western-incorporated entities (US, CA, UK, EU, AU) via Skydo US ACH/Fedwire (Primary) or Skydo International SWIFT (Secondary)

3. **Architecture Stack (`/stack`)**
   - Bento Box interactive software orchestration grid:
     - **Instant Inbound Dispatch Pipeline**: `<500ms HTTP POST` webhook dispatch, stateless round-robin, and Google/Outlook Free-Busy APIs
     - **Automated Buyer Intelligence Engine**: Pre-CRM root-domain deduplication + cost-first waterfall across Apollo, Prospeo, and Clearbit
     - **Deterministic Schema & Data Governance**: System-only write locks, strict ISO picklists, monotonic lifecycle states, and audit logs
     - **Interactive 1-Click Rep Alerting**: Slack Block Kit deal dossiers in `<60s` target SLA + 5-min dead-letter escalation

4. **Stage 1 Audit Intake (`/intake`)**
   - 3-step high-speed executive intake form with Cal.com 20-minute discovery call embed (Google Meet invite)
   - Live interactive spring progress bar (33% → 66% → 100%)
   - Corporate work email validation & ACV advisory for deals <$15k

## 🛠️ Local Development & Build

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Run production build & type check
npm run build

# Preview production build
npm run preview
```
