# HandyFix (Next.js)
Pages live in `public/` (served as-is; `/` rewrites to `index.html`), API in `pages/api/`, role guard in `middleware.ts`.

1. `cp .env.example .env.local` and fill SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, PAYSTACK_SECRET_KEY (add SUPABASE_JWT_SECRET only for legacy-secret projects)
2. `npm install && npm run dev` -> http://localhost:3000
3. Supabase: run `schema.sql`; give the admin `app_metadata.role = "admin"`
4. Paystack webhook: https://YOUR-DOMAIN/api/paystack/webhook

Sign-in pages: /staff-login.html (Google), /admin-login.html and /technician-login.html (email + password).
