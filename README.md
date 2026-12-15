# Verdant · Are the campaigns working?

Static showcase and interactive explorer for the Campaign Budget Agent evaluated across **500 marketing requests** and **30 client campaigns**.

- **100% hard-check pass rate** (500/500)
- **100% independent optimum match** (500/500)
- **0 FAIL** · **$0.00 API cost**
- **Frozen dataset:** all JSON files in `src/data/` are pre-exported and statically rendered with zero runtime API keys or environment variables required.

## Pages

- `/` — Overview dashboard with dot-matrix and monthly area views, KPI sparklines, channel spend, request-type breakdown, AI-planned gauge, evaluation summary, and recent decisions.
- `/campaigns` & `/campaigns/[id]` — All 30 client campaign briefs and per-campaign request lists.
- `/cases` & `/cases/[id]` — Searchable, filterable, sortable table of all 500 cases with allocations, decision metrics, creative recommendations, A/B comparisons, evidence references, rationale, and agent run summary.
- `/evaluation` — Verification summary, verdict distribution, and token usage & cost report.
- `/architecture` — Interactive DOE + PTMRO architecture diagram, tool suite, security model, and evaluator overview.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run lint
npm run build
npm run start
```

## Deploy to Vercel

Import this repository in [Vercel](https://vercel.com/new), select **Next.js**, and click **Deploy**. No environment variables are required.
