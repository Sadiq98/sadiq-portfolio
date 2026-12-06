# Build the two proof projects quickly

These make the "full-stack", "SQL", "schema design", "query optimization", "Vercel" and "Playwright" claims on your portfolio provable. Time-box: about one focused day each. "Good enough" means: it works live, the repo is public, the README is clear, and **you can explain every file**.

Rules
- Do not flip a card from `draft: true` to `false` until the app is live and the repo is public.
- Using Claude, Copilot or Sypha to scaffold is fine. Read every file it writes. Interviewers will ask "why this index?" or "how does your JWT work?".
- Keep both projects small. Finish beats fancy.

---

## Project A: Loan EMI Tracker (Next.js + Express + MongoDB)
Fits your fintech background and uses the exact stack you claim.

**Data model**: `User {email, passwordHash}` · `Loan {userId, name, principal, annualRate, months, startDate}`

**Steps**
1. Create two folders in one repo: `web/` (`npx create-next-app@latest web --ts --app --tailwind`) and `api/` (`npm init -y`, then `npm i express mongoose jsonwebtoken bcryptjs cors zod dotenv` and `npm i -D typescript tsx @types/express @types/node @types/jsonwebtoken @types/bcryptjs @types/cors`).
2. API endpoints: `POST /auth/register`, `POST /auth/login` (returns a JWT), then behind an auth middleware: `GET/POST/DELETE /loans` and `GET /loans/:id/schedule`.
3. EMI schedule: `r = annualRate / 12 / 100`, `EMI = P·r·(1+r)^n / ((1+r)^n − 1)`. For each month: interest = balance·r, principal = EMI − interest, balance −= principal.
4. Web pages: `/login`, `/loans` (list + add form), `/loans/[id]` (schedule table). Start with the token in `localStorage`; upgrade to an httpOnly cookie only if you have time.
5. Playwright: `npm i -D @playwright/test`. One test: register → login → add loan → see the schedule. This backs your Playwright claim.
6. Deploy: MongoDB Atlas (free M0) → API on Render (free web service; env `MONGODB_URI`, `JWT_SECRET`, `CORS_ORIGIN`) → web on Vercel (env `NEXT_PUBLIC_API_URL`).
7. README: live link, 2 screenshots, a 3-line architecture note, env table, "how to run locally".
8. Portfolio: in `src/data/portfolio.ts` set `draft: false`, `href` (live URL) and `repo`.

**AI prompt to paste into Claude Code or Copilot**
> Scaffold a monorepo with `web` (Next.js 15, TypeScript, App Router) and `api` (Express, TypeScript, Mongoose). Implement JWT auth and loan CRUD plus an EMI schedule endpoint. Keep it small and commented, one concern per file, and explain each file after you create it so I can describe it in an interview.

---

## Project B: Mini Ledger API (Express + SQL)
Use whichever SQL database you know (PostgreSQL via Neon or Supabase is free; MySQL also works).

**Steps**
1. Create the schema:
```sql
CREATE TABLE accounts (
  id SERIAL PRIMARY KEY,
  holder TEXT NOT NULL,
  balance NUMERIC(14,2) NOT NULL DEFAULT 0 CHECK (balance >= 0),
  created_at TIMESTAMPTZ DEFAULT now()
);
CREATE TABLE transactions (
  id SERIAL PRIMARY KEY,
  account_id INT NOT NULL REFERENCES accounts(id),
  type TEXT NOT NULL CHECK (type IN ('credit','debit')),
  amount NUMERIC(14,2) NOT NULL CHECK (amount > 0),
  created_at TIMESTAMPTZ DEFAULT now()
);
```
2. Express endpoints: `POST /accounts`, `POST /transfers {fromId, toId, amount}`, `GET /accounts/:id/statement?page=1`.
3. Transfers must be atomic: `BEGIN` → `SELECT ... FOR UPDATE` on both accounts → debit one, credit the other, insert two transaction rows → `COMMIT` (`ROLLBACK` on any error).
4. Query optimization proof (this is what makes the claim real): seed ~100k rows (`INSERT ... SELECT ... FROM generate_series(1,100000)`). Run `EXPLAIN ANALYZE` on the statement query (`WHERE account_id = X ORDER BY created_at DESC LIMIT 20`) and note the time. Then `CREATE INDEX idx_tx_account_created ON transactions(account_id, created_at DESC);` and run it again. Put both timings in the README.
5. Add a `requests.http` file (or curl examples) so reviewers can try it in one minute.
6. Deploy the API on Render, with the database on Neon/Supabase.
7. Portfolio: set `draft: false`, `href` (live URL or docs) and `repo`.

**AI prompt**
> Build a small Express + SQL "mini ledger" API with the schema I pasted, an atomic transfer endpoint using a transaction and row locks, and a paginated statement endpoint. Explain each file after you create it, and show me how to seed 100k rows and compare EXPLAIN ANALYZE before and after the index.

---

## Interview-ready checklist
- Can you draw the JWT flow (register → login → token → protected route) from memory?
- Can you explain why the transfer uses a transaction and `FOR UPDATE`?
- Can you say what the index changed in the query plan (sequential scan → index scan) and by how much?
- Can you explain why the frontend is on Vercel and the API on Render, and how CORS is configured?
