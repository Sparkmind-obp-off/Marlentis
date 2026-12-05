# Development & Deployment

## Requirements

- Node.js 20+
- npm
- Wrangler (development dependency)

## Local checks

```bash
npm install
npm test
npm run dev
```

The Worker expects a D1 binding named `DB`. For local API testing, create a local D1 database and apply the migration:

```bash
npx wrangler d1 create marlentis-db
npx wrangler d1 migrations apply marlentis-db --local
npm run dev
```

Copy the returned database ID into `wrangler.toml` only after reviewing the account and environment. Do not paste secrets into repository files.

## Production gates

Before production:
1. Confirm Cloudflare account and zone ownership.
2. Confirm exact domain and DNS configuration.
3. Create production D1 only with owner approval.
4. Review and approve production migration.
5. Set up deployment credentials securely.
6. Run tests and verify the deployed Worker and enquiry persistence.
7. Configure abuse protection / rate limits appropriate to real traffic.

No production resource has been created by this repository change.
