# Deploying EduVision to Vercel + Neon

Total time: **~15 minutes** if you don't already have Vercel/Neon accounts. ~5 if you do.

The platform needs **two things**: a managed Postgres with pgvector (Neon) and a Next.js host (Vercel). Free tier on both covers a hackathon demo comfortably.

---

## Step 1 — Provision Postgres on Neon (3 min)

1. Go to **https://neon.tech** and sign up (GitHub or Google login).
2. Create a project named `eduvision`. Pick a region close to your users (Frankfurt or US East for Central Asia, US West for North America).
3. Once provisioned, go to **SQL Editor** and run:

   ```sql
   CREATE EXTENSION IF NOT EXISTS vector;
   ```

4. From the dashboard, copy the **pooled connection string**. It looks like:

   ```
   postgresql://user:password@ep-xxx-pooler.region.aws.neon.tech/eduvision?sslmode=require
   ```

   ⚠️ Make sure it's the **pooled** URL (has `-pooler` in the hostname) — required for serverless.

5. Save this string. You'll paste it into Vercel and use it locally to seed the database.

---

## Step 2 — Push schema + seed data into Neon (2 min)

From the project root, with the Neon URL exported:

```bash
export DATABASE_URL='postgresql://user:password@ep-xxx-pooler.region.aws.neon.tech/eduvision?sslmode=require'

# Apply schema
npx drizzle-kit push

# Seed 34 occupations + 28 universities + 13 pathways
npm run db:seed
```

You should see `Seed complete.` Verify in the Neon SQL Editor:

```sql
SELECT count(*) FROM occupations;   -- 34
SELECT count(*) FROM universities;  -- 28
SELECT count(*) FROM education_pathways;  -- 13
```

---

## Step 3 — Push code to GitHub (3 min)

Vercel deploys from a GitHub repo. The local git repo is already set up.

```bash
# Create a private repo named eduvision under your GitHub account
gh repo create eduvision --private --source=. --remote=origin --push
```

If you don't have the GitHub CLI authenticated yet:

```bash
gh auth login   # follow the prompts; web browser auth is easiest
```

If you'd rather create the repo in the GitHub UI:
1. Go to https://github.com/new, name it `eduvision`, leave it empty (don't initialize).
2. Then locally:
   ```bash
   git remote add origin git@github.com:YOUR_USERNAME/eduvision.git
   git push -u origin main
   ```

---

## Step 4 — Connect Vercel (3 min)

The Vercel CLI is already installed.

```bash
vercel login    # authenticate (browser opens)
vercel link     # link this directory to a Vercel project; accept all defaults; name it "eduvision"
```

Then set environment variables (these will be encrypted on Vercel):

```bash
vercel env add DATABASE_URL production
# paste the Neon POOLED connection string

vercel env add GROQ_API_KEY production
# paste your Groq key (gsk_...)

# Optional but recommended:
vercel env add ANTHROPIC_API_KEY production
# paste your Anthropic key, or leave empty to use Groq only
```

Also add them for the Preview environment if you want PR deployments to work:

```bash
vercel env add DATABASE_URL preview
vercel env add GROQ_API_KEY preview
```

---

## Step 5 — Deploy (1 min)

```bash
vercel --prod
```

Vercel will build, deploy, and print a URL like:

```
✅ Production: https://eduvision-xxx.vercel.app
```

If you used `gh repo create` in Step 3, future `git push` to `main` will auto-deploy.

---

## Step 6 — Custom domain (optional)

In the Vercel dashboard → Project → Settings → Domains:
- Add `eduvision.app` (or whatever you bought) and follow the DNS instructions.
- Vercel issues a free SSL cert automatically.

If you just want a nicer subdomain, the project name controls it:
- Rename the Vercel project to `eduvision` → URL becomes `eduvision-YOUR_TEAM.vercel.app`.

---

## Common issues

**`relation "occupations" does not exist`**
You skipped Step 2. Run `npx drizzle-kit push` with the Neon `DATABASE_URL` exported.

**`type "vector" does not exist`**
You forgot `CREATE EXTENSION vector` in the Neon SQL editor (Step 1.3).

**Connection limit errors under load**
You're using the non-pooled Neon URL. Switch to the pooled one (`-pooler` in hostname).

**`fetch failed` on assessment**
`GROQ_API_KEY` is missing or wrong in Vercel env vars. The app falls back to the deterministic interviewer, but for the live AI experience the key is required.

**Build fails with `Type error: cache_control`**
Already fixed in this codebase. If you see it, you have an older commit — pull latest.

---

## After deploy

- The first visit to each route is slow (Vercel cold start). Subsequent visits are sub-100ms.
- You can monitor function invocations and logs in **Vercel → Project → Logs**.
- Neon shows you connection count and query stats in its dashboard.
- To re-seed after a schema change, run Step 2 again from your laptop with the Neon URL.

---

## Total cost (free tier)

| Service | Free tier limit | What we use |
|---|---|---|
| Vercel | 100GB bandwidth/month, 100h function execution | ~negligible for a demo |
| Neon | 0.5GB storage, 100h compute/month | ~50MB, ~5h compute |
| Groq | 14k requests/day | ~plenty for demo traffic |

You will not be charged unless traffic grows significantly.
