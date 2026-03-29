# Dashboard UI Improvements — Storytelling with Data

Applied data storytelling principles to the Analytics Dashboard (`src/routes/dashboard.tsx`). Changes focus on helping users understand the data and take action, not just display it.

---

## Principle applied: Action titles over descriptive titles

Every section title was rewritten to state the insight, not just label the data.

| Before | After |
|---|---|
| "Analytics Dashboard" | "Revenue up 18% — strong Q4 closes the year at $848k" |
| "Monthly Revenue vs Expenses" | "Revenue grew every quarter — profit held above 40% margin all year" |
| "Traffic Sources" | "Organic Search drives volume; Email converts best" |
| "Sales by Category" | "Toys & Sports surging; Books and Home & Garden declining" |
| "Traffic & Conversion by Source" | "Email & Paid Search deliver highest conversion rates — consider shifting budget" |

**Why:** Descriptive titles make the user do the analytical work. Action titles deliver the conclusion — the user can verify the evidence below rather than hunt for the story themselves.

---

## Principle applied: Surface hidden critical insights

Added an amber alert banner between the KPI cards and charts:

> ⚠ 3 customers at risk — $153k combined LTV needs attention. [View accounts]

**Why:** The "At Risk" insight was only discoverable by scrolling to the bottom of the page and clicking a filter. A user who opens the dashboard to check on performance would never know $153k of customer value was at risk unless they already knew to look for it. The banner brings the ending to the beginning.

The "At Risk" filter button in the customer table now also shows a count badge, and at-risk rows are highlighted in amber.

---

## Principle applied: Visual hierarchy — one hero KPI

Previously all 4 KPI cards had equal visual weight but 4 different accent colors (indigo, emerald, violet, amber). With everything emphasized, nothing is.

Changed: Revenue card gets a subtle indigo ring, making it visually dominant. The 3 supporting metrics render in neutral gray.

**Why:** The most important number should be the most prominent. Four colors create false hierarchy and distract from the main metric.

---

## Principle applied: Replace donut chart with horizontal bars

The Traffic Sources donut chart was replaced with a horizontal bar chart.

**Why:** The human eye cannot accurately compare arc lengths or pie slice angles. A horizontal bar makes proportional comparison immediate. The best-converting source (Email) is highlighted inline with a label — no legend required.

---

## Principle applied: Semantic color in bar chart

The Sales by Category bar chart previously used 7 decorative shades of purple — one per bar, with no meaning.

Changed to encode growth direction:
- **Indigo (solid)** — star performers, ≥15% growth (Toys, Sports)
- **Indigo (light)** — growing categories
- **Rose** — declining categories (Books, Home & Garden)

A small color legend explains the encoding directly above the chart.

**Why:** Color should always communicate something. Seven different shades communicate nothing — they just add visual noise. Encoding growth direction means the user can read the insight from the chart before reading the growth table below it.

---

## Principle applied: Line chart toggle actually works

The Revenue / Expenses / Profit toggle in the header previously set state that nothing used — all 3 lines always rendered identically.

Changed: The selected metric renders at full opacity with a direct endpoint label. The other two lines fade to 15% opacity.

**Why:** A toggle that does nothing is worse than no toggle — it creates a false affordance and confuses users who click it expecting something to happen. Direct endpoint labels also eliminate the external legend, removing the eye travel between legend and line.

---

## Principle applied: Highlight the finding in the traffic table

The Email row in the Traffic & Conversion table is now highlighted in indigo-50, matching the section title's call-out that Email has the best conversion rate.

**Why:** The title makes a claim ("Email converts best") — the table should visually confirm it. The highlighted row lets the user verify the claim instantly without scanning all 7 rows.
