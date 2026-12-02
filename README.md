# BechaKena — Sell smarter. Grow faster.

A Bangladesh-first social commerce workspace prototype for Facebook, Instagram, WhatsApp, live-selling and home-based businesses.

## Run locally

```bash
npm install
npm run dev
```

Production build: `npm run build`  
Finance unit tests: `npm test`

## Included in this initial implementation

- Responsive React + TypeScript dashboard with light/dark theme, demo label, language toggle, order search/filter, navigation, command palette, stock alerts, sales visualizations and fictional Dhaka Looms orders.
- Draft order creation and a cautious Chat-to-Order preview. The current extraction preview is deterministic demo UI—not an AI integration—and never confirms an order or verifies a claimed payment.
- Integer-BDT finance calculation helper with Vitest coverage for totals, verified advances, COD and cancelled/returned collection behavior.
- Public routes for the product brief, documentation, presentation, architecture, data, security, audit and read-only admin demo. They explicitly disclose what is and is not live.

## Important status and limitations

This is a frontend demo foundation, not a production commerce platform. It currently stores interactions in browser memory and uses fictional sample data. Authentication, workspace isolation, Supabase schema/RLS, server-side API, atomic database inventory, audit persistence, payment posting, approval workflow, signed demo sessions, rate limits, real AI, messaging, courier booking, deployment and end-to-end testing are **not implemented or verified**. Do not use it to process real customer or financial data. No external API success is claimed.

The production design must enforce tenant isolation and role checks on the server, use integer BDT, verify payment events independently from transaction IDs, and require human review for AI-created drafts. See `/security` and `/documentation` in the running app for the current status.
