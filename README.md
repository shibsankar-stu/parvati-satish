# Parvati Enterprise — frontend + MongoDB backend

This is a separated starter implementation. The original React/Vite app is in `frontend/`; the Express/Mongoose API is in `backend/`. The API stores users, catalogue products, and orders in MongoDB. Cart and wishlist remain in the browser. This is not yet production-ready; see limitations below.

## Prerequisites

- Node.js 20.19+ (or 22.12+) and npm
- MongoDB running locally, or a MongoDB Atlas connection string

## Setup (two terminals)

1. Configure the backend:

   ```sh
   cd backend
   npm ci
   cp .env.example .env
   ```

   Edit `.env`: set `MONGODB_URI`, a random `JWT_SECRET` at least 32 characters long, and your own `ADMIN_EMAIL` and `ADMIN_PASSWORD` (at least 12 characters). Do not commit `.env`.

2. Seed the initial products and admin, then start the API:

   ```sh
   npm run seed
   npm run dev
   ```

   Seeding only creates the admin if that email does not exist and seeds products only when the collection is empty. It does not change an existing user's role or password. API listens on port 4000 by default.

3. In another terminal:

   ```sh
   cd frontend
   npm ci
   npm run dev
   ```

   Visit the Vite URL shown in the terminal. Vite proxies `/api` to `http://127.0.0.1:4000`. Register customers at `/register`; sign into `/admin/login` using the admin credentials configured before seeding.

## Checks

```sh
cd backend && npm test
cd ../frontend && npm run build && npm run lint
```

Backend tests cover basic HTTP behavior without a database; full MongoDB integration and browser tests are still needed.

## Deployment and limitations

- Serve the frontend and `/api` from the **same origin**, routing `/api` to the Node server and other client-side paths to `index.html`. The API permits writes from `https://parvati-satish.vercel.app` through the Vercel rewrite; for additional trusted domains, set `ALLOWED_ORIGINS` on the backend to a comma-separated list of exact origins (for example `https://shop.example.com,https://www.example.com`) and redeploy the backend. Do not use a wildcard or trust arbitrary forwarded host headers. Cookies require HTTPS in production (`NODE_ENV=production`). Vercel's static hosting alone does not run the long-lived Express process; use a Node host or adapt the API for serverless deployment. Restrict MongoDB network access and use a strong secret.
- Admin product images are stored in MongoDB (JPEG, PNG, or WebP, up to 2 MB each), so database storage and backups must accommodate them. Replaced or abandoned uploads are not automatically cleaned up. Existing product images and SKUs are preserved when editing.
- **Do not accept real orders yet.** Inventory is checked but not reserved/decremented atomically; simultaneous orders can oversell. Add transactional stock reservation, idempotent order creation, monitoring and integration tests first.
- COD and WhatsApp enquiries only; no payment gateway is integrated. WhatsApp opens a draft and the customer still has to send it. Pop-up blockers can prevent it from opening. Orders are saved to MongoDB separately.
- Guest orders appear on their immediate confirmation page but cannot be recovered by guests after navigating away; signed-in users can see their own order history. Email/SMS notifications and password reset are not implemented.
- Existing demo localStorage accounts, products and orders are **not migrated**. The seeded MongoDB database is separate. Review validation, authorization, rate limits, session revocation, backups, error handling and security before deployment.
