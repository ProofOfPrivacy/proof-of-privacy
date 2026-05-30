# Deploy to Vercel

Path: **GitHub → Vercel**. Every push to `main` auto-deploys, every PR gets a preview URL.

## 0. One-time cleanup (in Finder)

Before pushing, remove the artefacts the sandbox couldn't delete:

- `.git/` — a partially-initialised repo from the build session. Delete it so you can start clean.
- `proof-temp/` — empty folder, safe to delete.
- `public/file.svg`, `public/globe.svg`, `public/next.svg`, `public/vercel.svg`, `public/window.svg` — Next.js boilerplate, not used. Delete them.
- `VC logos/` — optional. Move the logo files into `public/partners/` (named `<slug>.png`) and delete the folder, **or** keep it as a working folder — it's already in `.gitignore`.

## 1. Install dependencies and verify locally

```bash
cd ~/Documents/Starknet/ProofOfPrivacy/ProofOfPrivacy
npm install
npm run dev
```

Open http://localhost:3000 — confirm the Proof home page renders. Open http://localhost:3000/privacy — confirm the Proof of Privacy page renders.

Then production-test:

```bash
npm run build
npm run start
```

## 2. Set the Airtable URL

Edit `lib/config.ts` and replace the placeholder:

```ts
export const APPLY_URL = "https://airtable.com/<your-form-url>";
```

(Optional) Separate URL for the cohort 1 application:

```ts
export const APPLY_URL_PRIVACY = "https://airtable.com/<cohort-1-url>";
```

Or skip the code edit and configure these as environment variables in Vercel (Step 5).

## 3. Initialise git and push to GitHub

```bash
cd ~/Documents/Starknet/ProofOfPrivacy/ProofOfPrivacy
git init -b main
git add .
git commit -m "Initial commit: Proof + Proof of Privacy"
```

Create an empty repo on GitHub:

- Go to https://github.com/new
- Name: `proof` (or whatever you prefer)
- Set it **private** for now — flip to public when the site goes live
- Do **not** initialise with a README, .gitignore, or licence (we already have those)

Then push:

```bash
git remote add origin git@github.com:<your-org>/proof.git
git push -u origin main
```

## 4. Import the repo into Vercel

- Go to https://vercel.com/new
- Click **Import Git Repository**
- Authorise GitHub if you haven't already
- Select the `proof` repo
- Vercel auto-detects Next.js — leave Framework Preset = Next.js, root directory = `./`, no overrides needed
- Click **Deploy**

First build takes ~1–2 minutes. You'll get a URL like `proof-<hash>.vercel.app`.

## 5. (Optional) Set the Airtable URL as a Vercel env var

If you prefer not to hardcode the Airtable URL in `lib/config.ts`:

In the Vercel project → **Settings** → **Environment Variables**, add:

| Name | Value | Environments |
|---|---|---|
| `NEXT_PUBLIC_APPLY_URL` | `https://airtable.com/...` | Production, Preview, Development |
| `NEXT_PUBLIC_APPLY_URL_PRIVACY` | `https://airtable.com/...` (optional) | Production, Preview, Development |

Re-deploy (Deployments tab → **Redeploy**) to pick up the env vars.

## 6. (Later) Custom domain

When you're ready for `starknet.io/proof` or a dedicated domain:

- Vercel project → **Settings** → **Domains**
- Add the domain. Vercel shows the required DNS records.
- Add those records at your DNS provider. SSL is automatic.

For `starknet.io/proof` specifically (a path on an existing domain rather than a subdomain), you'll need a reverse-proxy or rewrite rule on whoever hosts `starknet.io` — Vercel can't own a sub-path of a domain it doesn't serve. Easier path: deploy as `proof.starknet.io` as a subdomain, then redirect `starknet.io/proof` to it.

## Going forward

- `git push` to `main` → auto-deploys to production
- Open a PR → Vercel posts a preview URL on the PR
- Rollback: Vercel **Deployments** tab → click any prior deployment → **Promote to Production**
