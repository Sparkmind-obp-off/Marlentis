# MARLENTIS

**A multi-brand snack trading and distribution company under ELSTWICK GROUP.**

MARLENTIS sources packaged snacks from multiple producers and brand owners, then supplies retailers, warungs, grocery stores, wholesalers, and resellers. The operating model is multi-brand trading and distribution—not own-brand repacking as the default.

## Product direction

Build a lean, revenue-first operating platform for:
- Buyer acquisition and wholesale enquiries
- Supplier and brand-owner onboarding
- Product and price-list management
- Stock availability and replenishment workflows
- Order capture and fulfilment visibility

## Current build

The first milestone is a public B2B acquisition website with a validated enquiry API. The API is designed for Cloudflare Workers + D1. No production deployment, database provisioning, paid service, or external spend is performed by this repository initialization.

## Stack

- Cloudflare Workers
- Cloudflare D1 (schema migration included; provisioning is a separate approved action)
- Static HTML/CSS/JavaScript assets
- Node.js built-in test runner (no test dependency)

## Local development

```bash
npm test
npm run dev
```

For local Worker development, configure a local D1 database using Wrangler. See `docs/DEPLOYMENT.md`.

## Status

Early implementation foundation. Do not treat this as a live ordering or inventory system until D1 is provisioned, migrations are applied, operational workflows are completed, and production verification is performed.
