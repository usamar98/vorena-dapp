# Vorena DApp

The DApp control surface for [Vorena](https://vorena.live) — deploy AI agents, host AMAs, and engage your Web3 community.

Built to match the Vorena brand: neon green (`#00ff88`) on black, with glassmorphism, glow effects, and the Syne / Poppins / Space Mono type system.

## Stack

- **Next.js 15** (App Router, React 19)
- **TypeScript 5**
- **Tailwind CSS 3.4**
- **Wagmi 2** + **Viem 2** — Ethereum / Base connectivity
- **RainbowKit 2** — wallet connection UI (themed to match Vorena)
- **TanStack Query 5** — async state
- **lucide-react** — icons
- **react-hot-toast** — toasts

## Pages

| Route | Description |
|---|---|
| `/` | Wallet-connect landing — auto-redirects to `/dashboard` once connected |
| `/dashboard` | Live overview, stats, agents, recent activity, system status |
| `/agents` | Agent grid with status, on-chain address, interactions, controls |
| `/agents/new` | 3-step wizard to deploy a new agent |
| `/sessions` | Live, upcoming, and past AMA sessions |
| `/holders` | Token-gated holder directory with on-chain balances |
| `/analytics` | Engagement metrics and channel breakdown |
| `/treasury` | Wallet balances, on-chain assets, transactions |
| `/settings` | Workspace, notifications, security |
| `/upgrade` | Plans and tiers |

## Getting started

```bash
# Install
npm install

# Add your WalletConnect Project ID
cp .env.local.example .env.local
# edit .env.local — get a projectId from https://cloud.reown.com

# Dev server
npm run dev
```

Open <http://localhost:3000>.

## Project structure

```
vorena-dapp/
├── app/
│   ├── (dapp)/              # Authenticated DApp routes (sidebar layout)
│   │   ├── dashboard/
│   │   ├── agents/
│   │   ├── sessions/
│   │   ├── holders/
│   │   ├── analytics/
│   │   ├── treasury/
│   │   ├── settings/
│   │   ├── upgrade/
│   │   └── layout.tsx       # Sidebar + Topbar shell
│   ├── globals.css          # Theme tokens, glass, glow utilities
│   ├── layout.tsx           # Fonts, RainbowKit CSS, Providers
│   ├── page.tsx             # Connect-wallet landing
│   └── providers.tsx        # Wagmi + RainbowKit + ReactQuery + Toaster
├── components/
│   ├── Sidebar.tsx
│   ├── Topbar.tsx
│   ├── MobileNav.tsx
│   ├── Card.tsx
│   ├── StatCard.tsx
│   └── Button.tsx
├── lib/
│   └── wagmi.ts             # Chains: Base, Base Sepolia, Mainnet, Sepolia
├── public/
│   └── vorena-logo.png
└── tailwind.config.ts       # Vorena color & font tokens
```

## Design system

The DApp lifts its visual language directly from `vorena.live`:

- **Background**: pure black (`#000`) with subtle 40px grid (`rgba(0,255,136,0.04)` lines)
- **Primary accent**: neon green `#00ff88` (with `#00cc6a` dim variant)
- **Typography**: Syne (display headings), Poppins (UI), Space Mono (labels, badges, addresses)
- **Surfaces**: glassmorphism cards with subtle hover glow (`.glass`, `.border-glow-hover`)
- **CTAs**: pill-shaped (`border-radius: 50px`), with the same `glow-green-sm` shadow used on the marketing site
