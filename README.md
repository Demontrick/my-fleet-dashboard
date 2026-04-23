![CI](https://github.com/Demontrick/my-fleet-dashboard/actions/workflows/ci.yml/badge.svg)

# my-fleet-dashboard

> Fleet managers shouldn't hunt for problems. Problems should find them.

Real-time electric fleet monitoring dashboard built around Addvolt's core use case — battery levels, cold chain temperatures, and sustainability savings across an entire vehicle fleet, updating live without page refresh.

---

## The Problem

Fleet managers monitoring electric refrigerated trucks need to know three things instantly — is the battery critical, is the cold chain safe, how much diesel have we avoided today. Digging through menus to find that costs time and risks compliance violations.

## The Solution

A live fleet dashboard where every vehicle surfaces its critical metrics immediately — battery colour-coded by level, temperature flagged if outside cold chain range, savings visible at a glance. Data refreshes every 5 seconds automatically.

---

## Stack

- React 19 + TypeScript — strict typing throughout
- Vite — instant dev server
- TanStack React Query — live data polling every 5 seconds
- Vitest + Testing Library — 6 passing tests
- GitHub Actions CI

---

## How It Works

Fleet loads sorted by vehicle. Each card shows:
- Battery level — red below 25%, amber below 50%, green above
- Temperature — red if above +5°C (cold chain breach), green if safe
- Status badge — charging / active / idle
- CO₂ saved, fuel avoided, electric km driven

Savings Summary at top aggregates totals across entire fleet.

React Query refetches every 5 seconds — simulates live telemetry from vehicles in the field.

---

## Cold Chain Temperature Logic

| Range | Status | Color |
|-------|--------|-------|
| Above +5°C | ⚠️ Breach | Red |
| -18°C to +5°C | ✅ Safe | Green |
| Below -18°C | ❄️ Too cold | Blue |

---

## Running Locally

```bash
npm install
npm run dev
```

Opens on `http://localhost:5173`

---

## Running Tests

```bash
npx vitest run
```

6 tests, 2 test files, all passing.

---

## CI

GitHub Actions runs Vitest suite on every push. Node 20, npm ci, no Docker needed.