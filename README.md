# Fintech Copy Prompt Library

A searchable, filterable library of 25 production-ready copywriting prompts for fintech and trading brands — covering emails, landing pages, social, UX copy, ads, checkout flows, and brand narrative.

**[Live Demo →](#)** *(add URL after deployment)*

---

## What's inside

25 prompts across 8 use cases and 9 platforms, each with:

- A specific **tone directive** so the output doesn't sound generic
- A **structural scaffold** (not just "write me an email")
- Placeholders clearly marked with `[BRACKETS]` where you fill in brand details
- A **copy button** — click to copy the full prompt, ready to paste into Claude, ChatGPT, or any LLM

### Use cases covered

| Use Case | Prompts |
|---|---|
| Email | 7 |
| Landing Page | 4 |
| Social | 4 |
| UX Copy | 4 |
| Ads | 2 |
| Checkout | 1 |
| Brand | 3 |

### Platforms referenced

TradingView · NinjaTrader · TradeZella · StockCharts · Thinkorswim · Revolut · Stripe · Generic Fintech

---

## Running locally

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Opens at `http://localhost:5173`

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Deploying

### Vercel (recommended)

```bash
npm i -g vercel
vercel
```

### Netlify

```bash
npm run build
# drag and drop the dist/ folder at netlify.com/drop
```

### GitHub Pages

Add to `vite.config.js`:

```js
export default defineConfig({
  base: '/your-repo-name/',
  plugins: [react()],
})
```

Then push — use the GitHub Actions workflow or the `gh-pages` npm package.

---

## Tech stack

- **React 19** + **Vite 8**
- Zero external UI libraries — all styling is inline
- Fonts: [Fraunces](https://fonts.google.com/specimen/Fraunces) (display) + [DM Mono](https://fonts.google.com/specimen/DM+Mono) (body) via Google Fonts

---

## Adding prompts

All prompts live in the `PROMPTS` array at the top of `src/App.jsx`. Each entry follows this shape:

```js
{
  id: 26,                          // unique, increment from last
  title: "Your prompt title",
  useCase: "Email",                // must match a USE_CASES entry
  platform: "Generic Fintech",     // must match a PLATFORMS entry
  tone: "Warm / Instructional",
  prompt: `Your full prompt text here.`,
  tags: ["tag1", "tag2"],          // used for tag-click filtering
}
```

To add a new **use case** or **platform**, append it to the `USE_CASES` or `PLATFORMS` arrays and add a colour entry to `ucColors` if it's a new use case.

---

## License

MIT — use freely, adapt for your own brand or client work.
