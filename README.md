# Student Tribe Gigs

The current build includes the design system, Supabase email/password signup/login, server-side role provisioning, student dashboard, sample gig discovery, and a guided first-₹500 prototype.

## Run locally

```powershell
cd app_build
npm install
npm run dev
```

Open `http://localhost:3000`. Start the guided flow at `/demo/first-500`.

## Supabase setup

Copy `.env.example` to `.env.local` and set:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server-only; required to promote the requested Student/Brand role into trusted `app_metadata`)

Never expose or commit `SUPABASE_SERVICE_ROLE_KEY`. Supabase Auth email confirmation settings control whether a user must verify before logging in.

Registration roles are `STUDENT` (Developer) and `BRAND` (Customer). Sign in through `/login/developer` or `/login/customer`; each account is routed to its matching dashboard (`/dashboard` or `/brand`). The selected registration role is stored in trusted server-side app metadata, and the customer gig studio is restricted to customer accounts.

## Demo boundary

Every gig listing opens the same guided flow with that gig's own brief, budget, deadline, proof checklist, and practice exercise. Progress is stored per gig in browser localStorage. Employer/applicant details, status events, escrow, and receipt are simulated. No actual escrow, payment, payout, employer verification, file upload, or application record is created. The receipt is explicitly marked DEMO / SANDBOX. Do not use the demo flow to represent funds as real.

Marketplace search and effort/type filters run against sample listings. Verified-brand and escrow-funded filters intentionally show no results until live verified/funded listings exist.

The st.ONE employer studio at `/subscription` can create and remove gig drafts saved in the current browser. Drafts are not published and are not connected to accounts, a database, applications, or payments.

The Prisma schema is the planned PostgreSQL model; no migration has been applied because this workspace does not have a database connection. Replace the local demo state with authenticated server actions and database transactions before real users or money are handled.

## Validation

```powershell
npm run lint
npm run typecheck
npm run test
npm run build
$env:DATABASE_URL = "postgresql://..."
npx prisma validate
```
