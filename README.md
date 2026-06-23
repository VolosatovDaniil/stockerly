# Stockerly Enterprise OS

Stockerly Enterprise OS is an industrial-grade, high-performance enterprise B2B SaaS warehouse management and inventory control dashboard platform. Designed for 3PL providers, facility managers, and B2B merchants, it features a complete set of features including inventory ledger management, order workflows, worker terminals, and administrative security controls.

## Technology Stack

- **Framework**: [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styles**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Linter**: [Oxlint](https://oxc.rs/docs/guide/usage/linter/rules)
- **Bundler/Dev Server**: [Vite 8](https://vite.dev/)

## Design System

Stockerly utilizes a custom high-density industrial-hardened dark design palette:
- **Canvas Background**: Deep Industrial Carbon (`#121418`)
- **Containers/Cards**: Low-glare Slate (`#1E2229`)
- **Accent/Primary CTA**: Vibrant Safety Amber (`#F59E0B`)
- **Informational Highlights**: Steel Blue (`#3B82F6`)
- **Critical Alerts**: Crimson Red (`#EF4444`)
- **Verified/Success States**: Operations Green (`#22C55E`)
- **Dividers & Borders**: Subtle High-precision Hairlines (`rgba(255, 255, 255, 0.07)`)
- **Typography**: Primary interface font is **Inter** (sans-serif) and terminal/data metrics use **JetBrains Mono** (monospace).

## Key Modules & Screens

1. **Executive Dashboard**: Unified operational view with facility utilization heatmaps, active orders flow, inventory capacity charts, and recent security logs.
2. **Inventory Ledger**: Real-time inventory records tracking quantities, expiration dates, owners, storage zones (Dry, Cold, Frozen), and lot statuses (Available, Quarantine, Hold, Scrapped).
3. **Order Management**: Comprehensive PO (Purchase Order) and SO (Sales Order) tracking, along with a slide-out order creation wizard.
4. **SKU Catalog**: Master list of all registered items, tracking dimension, weight, and strict storage temperature requirements.
5. **Worker Terminal**: Minimal, high-contrast mobile view for warehouse pickers/packers featuring barcode scanning simulation and real-time task queues.
6. **Billing Dashboard**: Transparent invoice management tracking pending/paid states, historical invoices, and billing statements.
7. **Admin Panel**: User role management (Super Admin, Facility Manager, B2B Merchant, Worker), active session lists, and system-wide security configurations.
8. **Auth Gateway & Corporate Onboarding**: High-security entrypoint featuring a multi-step onboarding wizard for legal business registration and admin account setups.

## Getting Started

### Prerequisites

Make sure you have Node.js installed (v18+ recommended).

### Install Dependencies

```bash
npm install
```

### Run Local Development Server

```bash
npm run dev
```

The application will be accessible at `http://localhost:5173`.

### Verify Types & Linting

Verify TypeScript types:
```bash
npx tsc --noEmit
```

Lint with Oxlint:
```bash
npm run lint
```

Build for production:
```bash
npm run build
```
