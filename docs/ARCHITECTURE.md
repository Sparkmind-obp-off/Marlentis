# Architecture

## Initial deployment shape

```
Browser
  |
  v
Cloudflare Worker (same-origin routes)
  |-- GET /*       -> static assets
  |-- POST /api/inquiries -> validation + D1 insert
  |
  v
Cloudflare D1
  |-- inquiries
```

## Principles

- Cloudflare-first; avoid unnecessary vendors and recurring costs.
- Same-origin API; no public wildcard CORS.
- Validate and normalize all user-submitted data server-side.
- Use prepared statements for all database writes.
- Do not store payment credentials, identity documents, or unnecessary sensitive data.
- Keep production secrets out of Git.
- Do not provision production infrastructure or apply production migrations without explicit owner approval.

## Initial data model

`inquiries` stores buyer and supplier partnership leads. The `inquiry_type` column separates buyer enquiries from supplier/brand-owner enquiries. Do not store full order transactions in this table.

## Future modules (not yet implemented)

1. Product & brand catalogue
2. Supplier directory and sourcing pipeline
3. Buyer accounts and negotiated price lists
4. Purchase orders and sales orders
5. Inventory lots, expiry and stock movements
6. Fulfilment, delivery and proof of receipt
7. Margin, cash-flow and receivables reporting

Each module must have an explicit business owner, permissions model, audit trail, and tests before implementation.
