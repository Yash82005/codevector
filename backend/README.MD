# Project Overview
Backend service for browsing 200,000+ products with:

- Cursor-based pagination
- Category filtering
- PostgreSQL
- Prisma ORM
- Express.js

# Tech Stack
- Node.js
- Express.js
- PostgreSQL (Neon)
- Prisma

# Why Cursor Pagination?
Offset pagination can produce duplicate or skipped records when new
products are inserted while users browse.

# Cursor pagination provides:

- Consistent ordering
- Better performance
- No duplicate records
- No skipped records

# Run Locally
npm install
npx prisma migrate dev
npx prisma db seed
npm start

# API examples
GET /products
GET /products?limit=20
GET /products?category=Electronics
GET /products?limit=20&cursorCreatedAt=...&cursorId=...