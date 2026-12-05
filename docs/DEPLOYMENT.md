# Development & Deployment

## Requirements

- Node.js 20+
- npm
- Wrangler (development dependency)

## Local checks

```bash
npm install
npm test
npx wrangler d1 migrations apply marlentis-db --local
npm run dev
```

The Worker expects a D1 binding named `DB`. The checked-in D1 ID is a local-only placeholder so no remote Cloudflare database is created by cloning or running the project. Local migrations use Wrangler's local D1 storage.

## Cloudflare resource creation

Creating a D1 database with `wrangler d1 create` provisions a remote resource in the connected Cloudflare account. Do not run it until the owner explicitly approves the account, database name, and environment. After approval:
1. Create the intended D1 database.
2. Replace the placeholder `database_id` with the returned ID.
3. Apply migrations to the intended environment only after reviewing the SQL.
4. Keep credentials and secrets out of Git.

## Production gates

Before production:
1. Confirm Cloudflare account and zone ownership.
2. Confirm exact domain and DNS configuration for `marlentis.biz.id`.
3. Create production D1 only with owner approval.
4. Review and approve production migration.
5. Set up deployment credentials securely.
6. Run tests and verify the deployed Worker and enquiry persistence.
7. Configure abuse protection / rate limits appropriate to real traffic.

No production resource has been created by this repository change. No production deployment or DNS change has been performed.
