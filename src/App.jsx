import { useState, useMemo } from "react";
import "./App.css";

const PROMPTS = [
  // ── EMAILS ──────────────────────────────────────────────────────────────────
  {
    id: 1,
    title: "Welcome email — new trader onboarding",
    useCase: "Email",
    platform: "TradingView",
    tone: "Warm / Instructional",
    prompt: `Write a welcome email for a new TradingView user who just signed up for a free account.
Tone: warm, knowledgeable, peer-to-peer (not corporate).
Goal: Get them to set up their first chart and explore one indicator within 24 hours.
Include: one concrete next step, one tip that makes them feel like an insider, and a soft nudge toward the Pro plan without being salesy.
Length: under 180 words.`,
    tags: ["onboarding", "CTA", "retention"],
  },
  {
    id: 2,
    title: "Re-engagement email — lapsed user",
    useCase: "Email",
    platform: "NinjaTrader",
    tone: "Direct / Curious",
    prompt: `Write a re-engagement email for a NinjaTrader user who hasn't logged in for 45 days.
Tone: direct but not guilt-trippy. Curious, not desperate.
Angle: remind them of the one thing NinjaTrader does that most platforms don't — tick-accurate Market Replay and professional-grade strategy backtesting in a single environment.
Include: a specific feature they may not have tried, a single CTA to resume their last session or replay.
Avoid: generic "we miss you" language. No exclamation marks.
Length: under 150 words.`,
    tags: ["re-engagement", "churn", "CTA"],
  },
  {
    id: 3,
    title: "Upgrade nudge — free to paid",
    useCase: "Email",
    platform: "TradeZella",
    tone: "Value-forward",
    prompt: `Write a conversion email nudging TradeZella free users to upgrade to Pro.
Tone: value-forward, not pressure-based. The reader is a serious trader who tracks performance.
Angle: focus on one specific Pro feature (e.g. advanced analytics or trade tagging) and show how it directly improves their edge.
Structure: open with a relatable frustration free users hit → introduce the feature as the fix → one-line CTA.
Avoid: feature lists, pricing comparisons, urgency language.
Length: under 160 words.`,
    tags: ["conversion", "upgrade", "paid"],
  },
  {
    id: 4,
    title: "Social proof email — testimonial-threaded",
    useCase: "Email",
    platform: "NinjaTrader",
    tone: "Narrative / Trust-building",
    prompt: `Write a social proof email for NinjaTrader using 2–3 trader testimonials woven into a single narrative arc.
Tone: editorial, not a wall of quotes. The testimonials should feel like evidence inside a story, not a testimonial page copy-pasted into an email.
Structure: open with a problem traders face → let testimonial 1 introduce the platform → testimonial 2 shows a specific outcome (e.g. improved backtesting accuracy or strategy confidence) → testimonial 3 delivers the emotional close → one CTA.
Each testimonial: rewrite in a natural, varied voice (not all caps enthusiasm). Include trader type/persona if available.
Length: 220–260 words.`,
    tags: ["social proof", "trust", "narrative"],
  },
  {
    id: 5,
    title: "Feature announcement — new release",
    useCase: "Email",
    platform: "Thinkorswim",
    tone: "Excited but precise",
    prompt: `Write a feature announcement email for Thinkorswim launching a new tool (e.g. options flow scanner or DOM heatmap).
Tone: excited but technically precise — the audience are active traders, not beginners.
Structure: one sharp hook (what changed) → why it matters for the reader's actual workflow → 2–3 bullet points on what's new → one CTA to try it now.
Avoid: vague language like "game-changer" or "powerful new feature". Be specific.
Fill in [FEATURE NAME] and [KEY BENEFIT] before sending.
Length: under 200 words.`,
    tags: ["product launch", "announcement", "feature"],
  },

  // ── LANDING PAGES ───────────────────────────────────────────────────────────
  {
    id: 6,
    title: "Hero section — trading journal SaaS",
    useCase: "Landing Page",
    platform: "TradeZella",
    tone: "Sharp / Authoritative",
    prompt: `Write the hero section copy for TradeZella's landing page targeting active retail traders.
Deliver: H1 (max 8 words), subheadline (max 20 words), CTA button label (max 4 words).
Tone: sharp, authoritative — speak to traders who are serious about their edge, not beginners looking for tips.
Angle: position the journal as a performance tool, not a record-keeping tool.
Give 3 variants of each element. No filler phrases like "take your trading to the next level".`,
    tags: ["hero", "headline", "SaaS"],
  },
  {
    id: 7,
    title: "Feature section — platform differentiator",
    useCase: "Landing Page",
    platform: "NinjaTrader",
    tone: "Proof-led",
    prompt: `Write a features section for NinjaTrader's landing page highlighting what makes tick-accurate Market Replay and strategy simulation different from paper trading on other platforms.
Structure: 3 feature blocks, each with a short label (2–3 words), one-line headline, and 2-sentence description.
Tone: proof-led — every claim should feel grounded in trader reality, not marketing speak.
Avoid: adjectives that don't do work (seamless, powerful, intuitive). Replace with specifics.
The reader is a retail futures or forex trader who has tried other tools and is skeptical.`,
    tags: ["features", "differentiation", "B2C"],
  },
  {
    id: 8,
    title: "Pricing section — 3-tier SaaS",
    useCase: "Landing Page",
    platform: "Generic Fintech",
    tone: "Clear / Friction-reducing",
    prompt: `Write copy for a 3-tier pricing section (Free, Pro, Team) for a fintech SaaS product aimed at retail traders and small prop desks.
For each tier write: tier name, one-line positioning statement, 3–4 bullet benefits (outcome-focused, not feature-focused), and a CTA label.
Tone: clear and friction-reducing — the reader is comparison-shopping and slightly skeptical.
Make the Pro tier feel like the obvious default without making Free feel like a trap.
Add one FAQ-style objection handler below the pricing grid: tackle the most common hesitation for upgrading.`,
    tags: ["pricing", "conversion", "SaaS"],
  },
  {
    id: 9,
    title: "Compliance-safe disclaimer block",
    useCase: "Landing Page",
    platform: "Generic Fintech",
    tone: "Legal / Neutral",
    prompt: `Write a risk disclosure and disclaimer block for a retail-facing fintech landing page offering trading tools (not financial advice).
Jurisdiction: US (CFTC-aware) and UK (FCA-aware).
Tone: legally sound but human-readable — not a wall of legalese that kills trust.
Include: not-financial-advice statement, risk warning for leveraged products (forex/futures), past performance disclaimer.
Format: short paragraph + 2–3 bullet points if needed.
Length: under 120 words. Reviewable by a compliance team.`,
    tags: ["compliance", "legal", "disclaimer"],
  },
  {
    id: 10,
    title: "Social proof section — stat + testimonial blend",
    useCase: "Landing Page",
    platform: "TradingView",
    tone: "Confident / Data-led",
    prompt: `Write a social proof section for a trading platform landing page that blends quantitative stats with short testimonials.
Structure: 3 stat blocks (e.g. "50M+ traders", "180+ countries", "4.8★ rating") with one supporting sentence each, followed by 2 trader testimonials (under 40 words each).
Tone: confident and data-led — let the numbers do the persuading.
Testimonial angle: one should be about the product's depth, one about ease of use.
Write the testimonials as if from real traders (give them names, personas, trading style).`,
    tags: ["social proof", "stats", "trust"],
  },

  // ── SOCIAL ──────────────────────────────────────────────────────────────────
  {
    id: 11,
    title: "LinkedIn post — thought leadership",
    useCase: "Social",
    platform: "Generic Fintech",
    tone: "Contrarian / Insightful",
    prompt: `Write a LinkedIn post for a fintech brand taking a contrarian but defensible stance on a topic in retail trading (e.g. "most traders don't need more indicators" or "backtesting is lying to you").
Tone: contrarian but grounded — the point should make experienced traders nod, not roll their eyes.
Structure: hook (1 line that stops the scroll) → tension (2–3 lines that build the problem) → resolution (3–4 lines with a real insight) → soft CTA or question.
Avoid: buzzwords, excessive line breaks, listicles disguised as insight.
Length: 150–200 words.`,
    tags: ["LinkedIn", "thought leadership", "brand voice"],
  },
  {
    id: 12,
    title: "Twitter/X thread — educational",
    useCase: "Social",
    platform: "TradingView",
    tone: "Punchy / Educational",
    prompt: `Write a 6-tweet educational thread for TradingView's Twitter/X account on a specific topic (e.g. how to use Volume Profile, or reading the order book).
Tone: punchy and educational — each tweet must deliver standalone value, not just tease the next one.
Format: Tweet 1 is the hook (max 25 words, includes the promise). Tweets 2–5 are the body (one idea each, concrete, no fluff). Tweet 6 is the close (CTA + link placeholder).
Avoid: "A thread 🧵" as the opening. Make the first line earn the click on its own.
Fill in [TOPIC] before using.`,
    tags: ["Twitter", "thread", "education"],
  },
  {
    id: 13,
    title: "Instagram caption — feature highlight",
    useCase: "Social",
    platform: "StockCharts",
    tone: "Direct / Visual-led",
    prompt: `Write an Instagram caption for a StockCharts post showing a screenshot of a chart or stock screener in action.
Tone: direct and visual-led — the image does the heavy lifting, the caption adds context and a small insight.
Structure: one sharp first line (hook, shows under "more") → 2–3 lines explaining what the viewer is looking at and why it matters → one CTA (e.g. link in bio).
Avoid: excessive hashtags (max 5, placed at the end). No generic hype.
Target reader: retail stock trader who follows technical setups and chart patterns.
Length: under 100 words.`,
    tags: ["Instagram", "caption", "screener"],
  },
  {
    id: 14,
    title: "LinkedIn carousel — concept explainer",
    useCase: "Social",
    platform: "Generic Fintech",
    tone: "Educational / Clean",
    prompt: `Write a 6-slide LinkedIn carousel breaking down a trading or fintech concept (e.g. risk-reward ratio, position sizing, or how a backtester works).
For each slide: a short title (max 5 words) and 2–3 lines of body copy that could stand alone.
Tone: educational and clean — this should feel like a professional teaching, not a brand selling.
Slide 1: the hook (why this concept matters, one surprising stat or claim).
Slides 2–5: one clear idea per slide, building toward a complete picture.
Slide 6: the takeaway + CTA (follow, save, or try the tool).
Fill in [CONCEPT] before using.`,
    tags: ["LinkedIn", "carousel", "education"],
  },

  // ── IN-APP / UX COPY ────────────────────────────────────────────────────────
  {
    id: 15,
    title: "Empty state — first-time user",
    useCase: "UX Copy",
    platform: "TradeZella",
    tone: "Encouraging / Actionable",
    prompt: `Write empty state copy for a trade journal dashboard when a user has logged zero trades.
Tone: encouraging and actionable — not cute, not condescending.
Deliver: headline (max 6 words), subtext (1 sentence, tells them exactly what to do), primary CTA button label (max 3 words).
The reader is a retail trader who is serious about improving. They don't need hand-holding, just a clear on-ramp.
Give 2 variants.`,
    tags: ["empty state", "UX", "onboarding"],
  },
  {
    id: 16,
    title: "Error message — failed transaction",
    useCase: "UX Copy",
    platform: "Revolut",
    tone: "Calm / Informative",
    prompt: `Write microcopy for a failed payment or transaction error state in a fintech app (Revolut-style).
Scenarios to cover: (1) insufficient funds, (2) card declined by merchant, (3) transaction flagged for review.
Tone: calm and informative — the user is already anxious, so clarity beats cleverness.
For each: error headline (max 5 words), one-sentence explanation of what happened, one-sentence next step.
Avoid: technical jargon, blame language ("you don't have enough"), or vague reassurances ("don't worry").`,
    tags: ["error state", "UX", "microcopy"],
  },
  {
    id: 17,
    title: "Tooltip copy — advanced trading feature",
    useCase: "UX Copy",
    platform: "Thinkorswim",
    tone: "Precise / Compact",
    prompt: `Write tooltip copy for 3 advanced trading features in a charting platform (e.g. VWAP, Anchored VWAP, Volume Profile).
Tone: precise and compact — the reader is an active trader mid-session, not a student.
For each tooltip: one sentence that defines the indicator + one sentence on when/why to use it. Max 30 words total per tooltip.
Avoid: dictionary-style definitions ("VWAP stands for..."). Lead with the use case.
Fill in [INDICATOR 1], [INDICATOR 2], [INDICATOR 3] with your actual features.`,
    tags: ["tooltip", "UX", "advanced"],
  },
  {
    id: 18,
    title: "Push notification — price alert triggered",
    useCase: "UX Copy",
    platform: "TradingView",
    tone: "Urgent / Precise",
    prompt: `Write push notification copy for a trading app when a user's price alert is triggered.
Scenarios: (1) price hits a level, (2) price breaks above resistance, (3) RSI crosses a threshold.
Tone: urgent and precise — every word earns its place. The trader may be away from their screen.
For each: notification title (max 5 words) + body (max 12 words).
Avoid: vague language. Include the asset name and level as placeholders, e.g. [ASSET] / [LEVEL].`,
    tags: ["push notification", "alerts", "mobile"],
  },

  // ── ADS ─────────────────────────────────────────────────────────────────────
  {
    id: 19,
    title: "Google Search ad — trading platform",
    useCase: "Ads",
    platform: "Generic Fintech",
    tone: "Direct / Intent-matched",
    prompt: `Write Google Search ad copy for a trading platform targeting the keyword "best trading platform for active traders."
Deliver 3 ad variants, each with: headline 1 (max 30 chars), headline 2 (max 30 chars), headline 3 (max 30 chars), description (max 90 chars).
Tone: direct and intent-matched — the searcher already knows what they want. Close the gap fast.
Differentiate each variant by angle: (1) speed/execution, (2) tools/analytics, (3) community/trust.
Avoid: superlatives without proof ("the best", "#1 platform").`,
    tags: ["Google Ads", "search", "PPC"],
  },
  {
    id: 20,
    title: "Meta ad — retargeting visitors",
    useCase: "Ads",
    platform: "NinjaTrader",
    tone: "Familiar / Benefit-led",
    prompt: `Write a Meta (Facebook/Instagram) retargeting ad for NinjaTrader targeting visitors who viewed the pricing page but didn't convert.
Format: primary text (max 125 chars for mobile), headline (max 27 chars), description (max 27 chars).
Tone: familiar and benefit-led — they've heard of the product. Remind them of the core value, not the features.
Angle: address the most likely reason they didn't convert (price hesitation or not grasping the value of professional-grade simulation vs. basic paper trading). Offer a free trial or a specific outcome.
Give 2 variants.`,
    tags: ["Meta Ads", "retargeting", "conversion"],
  },

  // ── STRIPE / PAYMENTS ────────────────────────────────────────────────────────
  {
    id: 21,
    title: "Checkout page — friction reduction",
    useCase: "Checkout",
    platform: "Stripe",
    tone: "Trust-building / Clear",
    prompt: `Write checkout page microcopy for a fintech SaaS subscription using Stripe.
Elements to cover: (1) headline above the payment form, (2) trust badges line (what to say under the payment button), (3) billing explanation line (what happens after they pay), (4) cancellation policy (one line).
Tone: trust-building and clear — the reader is one click from paying. Remove every reason to hesitate.
Avoid: legalese, vague reassurances ("safe and secure" without specifics), or over-explanation.
Tailor for a monthly subscription at a mid-market price point ($29–$79/month).`,
    tags: ["checkout", "Stripe", "conversion"],
  },
  {
    id: 22,
    title: "Payment failure follow-up email",
    useCase: "Email",
    platform: "Stripe",
    tone: "Non-confrontational / Helpful",
    prompt: `Write a transactional email sent when a user's Stripe subscription payment fails.
Tone: non-confrontational and helpful — this is not a collections call. The user may not know their card expired.
Structure: subject line → one-line opener that states the issue plainly → one sentence on what happens next (grace period, access status) → one clear CTA to update payment method → one-line closer that reaffirms the relationship.
Avoid: guilt language, urgency panic, or passive-aggressive politeness.
Length: under 130 words.`,
    tags: ["payment failure", "transactional", "Stripe"],
  },

  // ── BRAND NARRATIVE ─────────────────────────────────────────────────────────
  {
    id: 23,
    title: "Brand positioning statement",
    useCase: "Brand",
    platform: "Generic Fintech",
    tone: "Strategic",
    prompt: `Write a brand positioning statement for a fintech company in the retail trading tools space.
Format (Geoffrey Moore style): For [target customer] who [need or opportunity], [brand name] is a [category] that [key benefit]. Unlike [primary competitor], our product [key differentiator].
Then write a second version as a single paragraph (50–70 words) that could appear on an About page or investor deck.
Fill in [BRAND NAME], [TARGET CUSTOMER], and [KEY DIFFERENTIATOR] before using.
Tone: strategic and precise — this is a working document, not ad copy.`,
    tags: ["positioning", "brand strategy", "B2B"],
  },
  {
    id: 24,
    title: "About page — founder-led brand",
    useCase: "Brand",
    platform: "Generic Fintech",
    tone: "Human / Credibility-first",
    prompt: `Write an About page for a founder-led fintech company where the founder is also an active trader.
Tone: human and credibility-first — the story should make a skeptical trader trust the product because the founder has lived their problem.
Structure: open with a specific moment or problem the founder faced as a trader → how that led to building the product → what the company believes that competitors don't → a closing line that frames the product as a mission, not just a business.
Length: 200–250 words. First person (founder voice).
Avoid: origin story clichés ("we built this because we couldn't find anything better").`,
    tags: ["about page", "brand story", "founder"],
  },
  {
    id: 25,
    title: "Tagline variants — fintech SaaS",
    useCase: "Brand",
    platform: "Generic Fintech",
    tone: "Varied",
    prompt: `Generate 10 tagline variants for a fintech SaaS product in the trading tools space.
Cover these 5 angles, 2 variants each:
1. Performance/edge angle ("trade better, not more")
2. Data/clarity angle ("see what others miss")
3. Simplicity angle ("the tools. the discipline. the edge.")
4. Practitioner angle (speaks to serious traders, not beginners)
5. Contrarian angle (challenges a common belief in the industry)
Tone: varied by angle — punchy, not fluffy. No rhymes. No exclamation marks.
Output as a numbered list with the angle label above each pair.`,
    tags: ["tagline", "brand voice", "copywriting"],
  },
];

const USE_CASES = ["All", "Email", "Landing Page", "Social", "UX Copy", "Ads", "Checkout", "Brand"];
const PLATFORMS = ["All", "TradingView", "NinjaTrader", "TradeZella", "StockCharts", "Thinkorswim", "Revolut", "Stripe", "Generic Fintech"];

const UC_COLORS = {
  Email:          { bg: "#0f2a1a", border: "#1a4a2e", accent: "#2eca7f" },
  "Landing Page": { bg: "#0a1f2e", border: "#1a3a52", accent: "#3b9ede" },
  Social:         { bg: "#1f0a2e", border: "#3a1a52", accent: "#9b5de5" },
  "UX Copy":      { bg: "#1f1a0a", border: "#3a3210", accent: "#e5b93b" },
  Ads:            { bg: "#2e0a0a", border: "#521a1a", accent: "#de3b3b" },
  Checkout:       { bg: "#0a1f2e", border: "#102a3f", accent: "#2b8cbe" },
  Brand:          { bg: "#1f0f0a", border: "#3a200f", accent: "#de7a3b" },
};

const getColors = (uc) => UC_COLORS[uc] || { bg: "#111", border: "#222", accent: "#888" };

export default function PromptLibrary() {
  const [search, setSearch]     = useState("");
  const [useCase, setUseCase]   = useState("All");
  const [platform, setPlatform] = useState("All");
  const [copied, setCopied]     = useState(null);
  const [expanded, setExpanded] = useState(null);

  const filtered = useMemo(() => PROMPTS.filter((p) => {
    const matchUC = useCase === "All" || p.useCase === useCase;
    const matchPL = platform === "All" || p.platform === platform;
    const q = search.toLowerCase();
    const matchQ = !q ||
      p.title.toLowerCase().includes(q) ||
      p.prompt.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q));
    return matchUC && matchPL && matchQ;
  }), [search, useCase, platform]);

  const copy = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#080c10",
      backgroundImage: "radial-gradient(circle, #1a2535 1px, transparent 1px)",
      backgroundSize: "28px 28px",
      color: "#e8e4dc",
      fontFamily: "'DM Mono', 'Fira Mono', monospace",
    }}>

      {/* ── HEADER ── */}
      <header style={{
        borderBottom: "1px solid #161e2a",
        padding: "2.5rem 2.5rem 1.75rem",
        background: "linear-gradient(180deg, #0a0e15 0%, rgba(8,12,16,0.95) 100%)",
        backdropFilter: "blur(8px)",
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>

          {/* Title row */}
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "1.25rem", flexWrap: "wrap", gap: 16 }}>
            <div>
              <h1 style={{
                fontFamily: "'Fraunces', serif",
                fontSize: "clamp(2rem, 5vw, 3rem)",
                fontWeight: 600,
                margin: "0 0 10px",
                color: "#f0ece0",
                letterSpacing: "-0.03em",
                lineHeight: 1.05,
              }}>
                Fintech Copy<br />
                <span style={{ fontStyle: "italic", fontWeight: 300, color: "#4a5a6a", fontSize: "0.85em" }}>Prompt Library</span>
              </h1>
              <p style={{ fontSize: 13, color: "#3a5a48", margin: 0, letterSpacing: "0.02em", lineHeight: 1.5 }}>
                25 production-ready prompts · emails, landing pages, social, UX copy, ads &amp; brand
              </p>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{
                fontSize: 12,
                background: "rgba(59,158,222,0.08)",
                border: "1px solid rgba(59,158,222,0.2)",
                color: "#3b9ede",
                padding: "6px 16px",
                borderRadius: 20,
                letterSpacing: "0.08em",
                whiteSpace: "nowrap",
                fontWeight: 500,
              }}>
                {filtered.length} / {PROMPTS.length}
              </span>
            </div>
          </div>

          {/* Search */}
          <div style={{ position: "relative", marginBottom: "1rem" }}>
            <span style={{
              position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)",
              color: "#3a4a5a", fontSize: 15, pointerEvents: "none",
            }}>⌕</span>
            <input
              className="search-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title, keyword, or tag…"
              style={{
                width: "100%",
                background: "rgba(13,17,23,0.8)",
                border: "1px solid #1a2535",
                borderRadius: 8,
                padding: "10px 14px 10px 38px",
                color: "#e8e4dc",
                fontSize: 13,
                fontFamily: "inherit",
                outline: "none",
                boxSizing: "border-box",
                transition: "border-color 0.15s, box-shadow 0.15s",
              }}
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                style={{
                  position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
                  background: "none", border: "none", color: "#3a4a5a", cursor: "pointer",
                  fontSize: 16, lineHeight: 1, padding: 0,
                }}
              >×</button>
            )}
          </div>

          {/* Filters */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <FilterGroup label="Use case" options={USE_CASES} value={useCase} onChange={setUseCase} colors={UC_COLORS} />
            <FilterGroup label="Platform" options={PLATFORMS} value={platform} onChange={setPlatform} />
          </div>
        </div>
      </header>

      {/* ── GRID ── */}
      <main style={{ maxWidth: 1000, margin: "0 auto", padding: "2rem 2.5rem 3rem" }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "5rem 0" }}>
            <p style={{ fontSize: 28, marginBottom: 12 }}>∅</p>
            <p style={{ fontSize: 13, color: "#3a4a5a", marginBottom: 8 }}>No prompts match your filters.</p>
            <button
              onClick={() => { setSearch(""); setUseCase("All"); setPlatform("All"); }}
              style={{
                fontSize: 11, padding: "6px 16px", borderRadius: 4,
                border: "1px solid #1a2535", background: "transparent",
                color: "#3b9ede", cursor: "pointer", fontFamily: "inherit",
                letterSpacing: "0.06em",
              }}
            >clear filters</button>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))", gap: 12 }}>
            {filtered.map((p) => {
              const { bg, border, accent } = getColors(p.useCase);
              const isOpen = expanded === p.id;
              const isCopied = copied === p.id;
              return (
                <div
                  key={p.id}
                  className={`prompt-card${isOpen ? " is-open" : ""}`}
                  style={{
                    background: "#0b0f16",
                    border: `1px solid ${isOpen ? border : "#161e28"}`,
                    borderRadius: 10,
                    overflow: "hidden",
                  }}
                >
                  {/* Accent bar */}
                  <div style={{ height: 2, background: `linear-gradient(90deg, ${accent}, transparent)` }} />

                  <div style={{ padding: "1rem 1.1rem 1rem" }}>
                    {/* Meta */}
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10, flexWrap: "wrap" }}>
                      <span style={{
                        fontSize: 10,
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        color: accent,
                        background: bg,
                        border: `1px solid ${border}`,
                        padding: "3px 9px",
                        borderRadius: 3,
                        fontWeight: 500,
                      }}>{p.useCase}</span>
                      <span style={{ fontSize: 11, color: "#252f3a" }}>·</span>
                      <span style={{ fontSize: 11, color: "#4a5a6a", letterSpacing: "0.03em" }}>{p.platform}</span>
                    </div>

                    {/* Title */}
                    <h3 style={{
                      fontFamily: "'Fraunces', serif",
                      fontSize: 17,
                      fontWeight: 600,
                      color: "#e4e0d6",
                      margin: "0 0 5px",
                      lineHeight: 1.3,
                      letterSpacing: "-0.02em",
                    }}>{p.title}</h3>

                    {/* Tone */}
                    <p style={{ fontSize: 12, color: "#506070", margin: "0 0 12px", fontStyle: "italic", lineHeight: 1.4 }}>
                      {p.tone}
                    </p>

                    {/* Tags */}
                    <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 10 }}>
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="tag-chip"
                          onClick={() => setSearch(t)}
                          style={{
                            fontSize: 10.5,
                            color: "#3a6a50",
                            background: "#080f0b",
                            border: "1px solid #102018",
                            padding: "3px 9px",
                            borderRadius: 4,
                            cursor: "pointer",
                            letterSpacing: "0.03em",
                          }}
                        >{t}</span>
                      ))}
                    </div>

                    {/* Prompt preview */}
                    <div
                      className="prompt-box"
                      onClick={() => setExpanded(isOpen ? null : p.id)}
                      style={{
                        background: "#060a0e",
                        border: "1px solid #111820",
                        borderRadius: 6,
                        padding: "0.6rem 0.75rem",
                        cursor: "pointer",
                        marginBottom: 10,
                      }}
                    >
                      <p style={{
                        fontSize: 12.5,
                        color: isOpen ? "#8aaabf" : "#566476",
                        margin: 0,
                        lineHeight: 1.75,
                        whiteSpace: isOpen ? "pre-wrap" : "nowrap",
                        overflow: isOpen ? "visible" : "hidden",
                        textOverflow: isOpen ? "unset" : "ellipsis",
                        fontFamily: "inherit",
                      }}>
                        {p.prompt}
                      </p>
                      {!isOpen && (
                        <p style={{
                          fontSize: 10, color: "#1e3a52", margin: "6px 0 0",
                          letterSpacing: "0.08em", textTransform: "uppercase",
                        }}>
                          ↓ read prompt
                        </p>
                      )}
                    </div>

                    {/* Actions */}
                    <div style={{ display: "flex", gap: 6 }}>
                      <button
                        className={`copy-btn${isCopied ? " copied" : ""}`}
                        onClick={() => copy(p.id, p.prompt)}
                        style={{
                          flex: 1,
                          fontSize: 12,
                          padding: "8px 0",
                          background: isCopied ? "#091f12" : "#0b0f16",
                          border: `1px solid ${isCopied ? "#1a5a30" : "#1a2535"}`,
                          color: isCopied ? "#2eca7f" : "#4a5a6a",
                          borderRadius: 5,
                          cursor: "pointer",
                          letterSpacing: "0.07em",
                          fontFamily: "inherit",
                        }}
                      >
                        {isCopied ? "✓ copied" : "copy prompt"}
                      </button>
                      <button
                        className="toggle-btn"
                        onClick={() => setExpanded(isOpen ? null : p.id)}
                        style={{
                          fontSize: 14,
                          padding: "8px 14px",
                          background: "#0b0f16",
                          border: "1px solid #1a2535",
                          color: "#2a3a4a",
                          borderRadius: 5,
                          cursor: "pointer",
                          fontFamily: "inherit",
                          lineHeight: 1,
                        }}
                      >
                        {isOpen ? "↑" : "↓"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* ── FOOTER ── */}
      <footer style={{
        borderTop: "1px solid #0e1520",
        padding: "1.25rem 2.5rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 8,
        maxWidth: 1000,
        margin: "0 auto",
      }}>
        <p style={{ fontSize: 11.5, color: "#2a3a4a", margin: 0, letterSpacing: "0.03em" }}>
          Fintech Prompt Library · {PROMPTS.length} prompts · {USE_CASES.length - 1} use cases
        </p>
        <p style={{ fontSize: 11.5, color: "#2a3a4a", margin: 0, letterSpacing: "0.03em" }}>
          click tag to filter · click card to expand
        </p>
      </footer>
    </div>
  );
}

function FilterGroup({ label, options, value, onChange, colors }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
      <span style={{
        fontSize: 10, color: "#2a3a4a", letterSpacing: "0.14em",
        textTransform: "uppercase", whiteSpace: "nowrap", minWidth: 68,
        lineHeight: 1,
      }}>
        {label}:
      </span>
      <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
        {options.map((o) => {
          const isActive = value === o;
          const c = colors?.[o];
          return (
            <button
              key={o}
              className={`filter-btn${isActive ? " active" : ""}`}
              onClick={() => onChange(o)}
              style={{
                fontSize: 12,
                padding: "4px 12px",
                borderRadius: 4,
                border: `1px solid ${isActive ? (c?.border || "#2a4a6a") : "#111820"}`,
                background: isActive ? (c?.bg || "#0d1f30") : "transparent",
                color: isActive ? (c?.accent || "#3b9ede") : "#2a3a4a",
                cursor: "pointer",
                fontFamily: "inherit",
                letterSpacing: "0.03em",
                whiteSpace: "nowrap",
                lineHeight: 1.5,
              }}
            >
              {o}
            </button>
          );
        })}
      </div>
    </div>
  );
}
