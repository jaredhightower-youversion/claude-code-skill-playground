---
name: storytelling-with-data
description: Apply data storytelling principles to front-end UI and UX design. Use this skill when building dashboards, data-heavy interfaces, metrics displays, KPI cards, reports, or any screen where users need to understand, interpret, or act on information. Also use when a dashboard feels overwhelming, users aren't taking action from a report, a data table needs better hierarchy, or you need to decide what to show and why. Bridges the six core principles from Storytelling with Data into component design, layout decisions, and user experience. This skill handles the strategic layer — what to show and why — while layout, color, copy, and other execution concerns handle the how.
user-invocable: true
argument-hint: "AREA=<component-or-feature>"
---

## How to Use This Skill

This skill works in two modes:

**Advisory mode** (most common): The user is describing a design problem and wants guidance. Start by answering the three preparation questions from context — if you can infer them, state your assumptions and proceed. If critical context is genuinely missing and your advice would be meaningless without it, ask one focused question. Don't ask all three if one is enough.

**Build mode**: The user is about to build something. Answer all three preparation questions before writing any markup. If you can't answer them, stop and gather context.

**How to structure your response:**
1. Lead with the Big Idea (one sentence: what the user should know + do)
2. Name the anti-patterns present in the current design — this is the diagnosis
3. Give specific, prioritized recommendations — not a general framework recap
4. Show before/after when it helps (especially for titles and table structures)

---

## MANDATORY PREPARATION

Before any design work begins, answer these three questions:

- **What decision or action** should the user be able to make after seeing this interface?
- **What is the single most important insight** the screen should communicate?
- **Who is the audience** and what is their data literacy level?

**In advisory mode**: Infer from context. State your assumptions briefly ("I'm assuming your primary audience is…"), then proceed.

**When this skill is overkill**: This skill is for *information-dense* interfaces where the primary challenge is helping users understand and act on data. For simple forms, settings pages, or marketing layouts, standard layout and copy judgment is sufficient.

---

## Three Principles That Do the Most Work

The six principles below are not equal in weight. When you're short on space or time, lead with these three:

1. **P1 — Context first**: Know the audience and the decision before touching layout.
2. **P3 — Subtract before you add**: Most data interfaces suffer from too much, not too little.
3. **P6 — Narrative arc**: Every screen needs a beginning (headline), middle (evidence), and end (action).

P2, P4, and P5 amplify these — they're how you execute well, not how you think clearly.

---

## Handling "Show Everything Important"

This request comes up constantly. "The CEO wants to see everything important on one page." Treat it as a signal that the requester is anxious, not as a design requirement.

**Reframe the conversation with questions that expose the real need:**
- "When you open this dashboard, what's the first decision you need to make?"
- "If you could only see 3 numbers, which would keep you up at night if they were wrong?"
- "What would change in your behavior if [metric X] were up 20%? Down 20%?"

Metrics that don't change behavior don't belong on the main view. If nobody would act differently based on seeing a metric, demote it to a drill-down or cut it entirely.

**The practical move**: Reduce to 5–7 primary metrics maximum on the hero view. Group everything else by the decision it serves, then hide it behind progressive disclosure. The CEO doesn't want to see everything — they want confidence that nothing is being hidden. A clear hierarchy with a summary callout ("Here's what matters this week: revenue is up, churn needs attention") provides that confidence better than 20 equal-weight cards.

---

## Core Framework

Six principles from *Storytelling with Data* (Cole Nussbaumer Knaflic) adapted for front-end UI development.

---

### Principle 1: Understand the Context Before Building

**Book concept**: Before touching data, answer: Who is the audience? What do they need to know or do? How will they consume this?

**UI translation**:

Every screen exists to help someone accomplish a task or make a decision. Before writing markup:

1. **Identify the audience segment** — Are they power users scanning a dashboard, or first-time users onboarding? This determines information density, progressive disclosure depth, and interaction patterns. A finance team monitoring revenue daily needs a different density than an executive checking in monthly.
2. **Define the action** — What should the user *do* after seeing this UI? Approve, investigate, compare, configure? The action determines which elements get visual priority. If the answer is "nothing specific," the screen probably shouldn't exist.
3. **Choose the mechanism** — Will this be consumed as a quick glance (notification, badge, KPI card), an active workspace (table, filter panel), or a narrative walkthrough (onboarding, report)? The mechanism determines the component palette.

**The Big Idea test**: Summarize the screen's purpose in one sentence that contains (1) what the user should know and (2) what they should do about it. If you can't, the design lacks focus.

Examples:
- Dashboard: "Pipeline velocity dropped 20% this week — review the stalled deals."
- Settings: "Your notification preferences control how often you're interrupted — adjust them to match your workflow."
- Report: "Customer satisfaction improved in Q3 driven by faster response times — invest in the support team."

If your Big Idea is vague ("here's some data about revenue"), the interface will be vague too. Every component on the screen should serve the Big Idea or get cut.

**The 3-minute story**: If someone walked up to you and asked "what does this screen tell me?", could you explain the key insight, supporting evidence, and recommended action in under 3 minutes? If you can't narrate it, the UI can't either.

**Storyboarding**: Before building, sketch the flow on paper or sticky notes — one screen per note. Write the headline for each screen first, then lay them in order. Check whether those titles alone tell the story. This is the fastest way to find structural problems before you've invested time in the build.

---

### Principle 2: Choose the Right Visual for the Data

**Book concept**: Different data relationships demand different chart types. Pies obscure comparison; lines show trends; bars compare categories. The wrong chart makes the right data unreadable.

**UI translation**:

Data has a shape, and the component must match it:

| Data relationship | Prefer | Avoid |
|---|---|---|
| Single KPI or status | Large styled text with context label, sparkline | Pie chart, donut |
| Comparison across categories | Horizontal bar (sorted), sorted table column | Pie, 3D charts, icon grids |
| Trend over time | Line chart, area chart, sparkline | Vertical bar (unless very few periods) |
| Change between two points across categories | Slopegraph | Multiple bar groups |
| Part-to-whole | Stacked horizontal bar, treemap | Pie (hard to compare slices) |
| Running total with additions/subtractions | Waterfall chart | Stacked bar |
| Correlation | Scatter plot | Dual-axis line charts |
| Ranking / league table | Ordered list, horizontal bar sorted descending | Unsorted grid cards |
| Status across many items | Heatmap, status dot matrix | Individual progress bars |

**When to skip the chart entirely — simple text is a visual too**:
- If the user only needs one number, show a large styled KPI with a sentence of context — not a chart with one data point. "Revenue grew 12% to $1.2M this quarter" communicates faster than a chart.
- If the user needs to look up specific values, a well-formatted table beats any chart.
- If you're showing fewer than 5 data points, ask whether a sentence communicates faster than a visual.

**Slopegraph guidance**: Use when showing how values change between two specific time periods across multiple categories. The slope of each line immediately communicates direction and magnitude. Effective when relative change matters more than exact values.

**Waterfall chart guidance**: Use when showing a cumulative result composed of positive and negative contributions (e.g., starting headcount + hires − attrition = ending headcount). Makes the composition of a change visible in a way stacked bars cannot.

**Component-level rules**:
- **Tables** are your most versatile tool. Use when users need to look up specific values, compare across rows, or sort/filter. A well-designed table with conditional formatting often beats a chart.
- **Cards** work for 3–5 KPIs. Beyond that, they become a wall of sameness with no hierarchy.
- **Avoid dashboard vanity metrics** — every number shown must connect to a decision. If nobody would change their behavior based on a metric, don't show it.

**Visuals to avoid in most cases**:
- **Pie and donut charts**: the eye cannot accurately compare angles or arc lengths. Use a stacked horizontal bar instead.
- **3D charts**: the third dimension adds visual complexity without adding information and distorts comparisons.
- **Dark backgrounds**: they draw the eye to the background itself, away from the data. White or very light backgrounds keep focus on what matters.

---

### Principle 3: Eliminate Clutter — The Subtraction Mindset

**Book concept**: Every element on the page consumes cognitive load. Identify and remove anything that doesn't directly support the message.

**UI translation**:

Before adding anything to a data interface, ask: "If I remove this, does the user lose the ability to make a decision?" If no, remove it.

This principle decides *whether something should be on the page at all* — not how to arrange what's already there.

**The Gestalt vocabulary for subtraction decisions**:

These principles help you decide what to *remove or simplify* — choosing between "add a border" and "just add whitespace," or "keep this label" vs "the position already communicates it."

- **Proximity**: Items near each other are perceived as a group. Whitespace between sections replaces borders — spacing alone communicates structure.
- **Similarity**: Items with the same color, size, or shape feel related. Consistent status colors eliminate the need for redundant labels.
- **Enclosure**: A subtle background fill groups items without heavy borders.
- **Closure**: The brain completes incomplete shapes. You don't need a full box — two edges or a subtle shadow are enough.
- **Continuity**: Elements along an invisible line feel connected. Consistent left-alignment creates flow.
- **Connection**: Lines between elements (steppers, timelines) show sequence.

When you understand *why* proximity works, you can make the call between "add a border" and "add whitespace" without a prescriptive rule.

**Decluttering checklist**:
- [ ] Remove decorative borders that don't aid grouping
- [ ] Replace heavy dividers with whitespace
- [ ] Remove redundant labels (if icon or position already communicates the meaning)
- [ ] Eliminate duplicate information (same value in tooltip AND label AND table cell)
- [ ] Reduce color variety — if everything is colorful, nothing stands out
- [ ] Question every badge, tag, and status indicator — does it drive a decision?
- [ ] Remove chart gridlines unless users need to trace exact values
- [ ] Label data directly instead of using distant legends
- [ ] Round numbers to the precision the data actually warrants
- [ ] Remove aggregate rows/columns that are the simple sum of items already shown
- [ ] Push supporting context (data sources, footnotes) to small muted text

---

### Principle 4: Focus Attention — The 10% Highlight Budget

**Book concept**: Size, color, and position are processed before conscious thought (preattentive attributes). Use them strategically and sparingly — highlight at most 10% of the visual.

**UI translation**:

Preattentive attributes map directly to CSS properties:

| Preattentive attribute | CSS / component expression | Use for |
|---|---|---|
| **Color intensity** | Semantic color tokens (primary, destructive, warning) | The ONE thing that matters most |
| **Size** | Large display text vs small body text, large KPI numbers | Relative importance — bigger = more important |
| **Bold weight** | `font-semibold`, `font-bold` | The data point to notice first |
| **Position** | Top-left placement, above-the-fold | First thing seen |
| **Enclosure** | Card elevation, ring/outline, colored border | Isolating the focal element |
| **Italics** | `italic` | Use sparingly — lower contrast than bold |
| **Underline** | `underline` | Adds noise; reserve for links |

**The 10% rule**: If you highlight everything, you highlight nothing.
- One primary CTA per screen, not three.
- One color that signals "pay attention here."
- **Bold the insight, not the label.** "Revenue" doesn't need to be bold. "$1.2M" does.

**Counting your emphasis budget**: Count elements using color, bold, large size, or enclosure. If more than ~10% are emphasized, the emphasis loses power. The muted baseline is what makes the highlighted 10% pop.

**Layer preattentive attributes for critical information**: If something is truly critical, make it large AND colored AND bold. Compounding signals reinforce the hierarchy.

**Visual hierarchy establishes reading order**: Use weight, size, and color to guide the eye — title → key insight → supporting data → context. Users should not have to decide where to start.

**Super-categories reduce cognitive load**: When displaying many items (e.g., 15 demographic breakdowns), group them into labeled super-categories (Age / Income / Education). Users build a mental model from the categories before processing individual values.

---

### Principle 5: Think Like a Designer

**Book concept**: Form follows function. Design your visualization to do a specific job — then let that job determine its form. Apply traditional design concepts: affordances, accessibility, aesthetics, and strategies for gaining acceptance.

**UI translation**:

#### Affordances

In design, an *affordance* is an aspect of an object that makes it obvious how it should be used. A button affords clicking. A text field affords typing. Data visualizations should afford *understanding* — the design itself should communicate how to read it, without requiring instructions.

Three affordances to build into every data interface:

**1. Highlight the important stuff**: Use preattentive attributes to signal where to look first. Highlighting effects are diluted as more things are highlighted — the goal is for the design to make it *obvious* what matters.

**2. Eliminate distractions**: Beyond general clutter, think about context vs. noise. Not all data is equally important — use space and user attention wisely. When detail isn't needed, summarize. Ask: Would eliminating this change anything? If not — cut it, or push it to an appendix or secondary view. Each step in reduction causes what remains to stand out more.

**3. Create a clear visual hierarchy**: The design should establish the order in which the user processes information — title → key metric → supporting evidence → footnotes. This hierarchy should be built into the visual weight of each element, not left to chance.

#### Accessibility

Accessibility in data visualization means your interface should be understandable by people of widely varying technical skills. The onus is on the designer — when people struggle to interpret a graph, it is the design's fault, not the user's.

**"If it's hard to read, it's hard to do"**: Research shows that the more complicated something *looks*, the more time audiences perceive it will take to understand — and the less likely they are to engage with it. Simplicity is not dumbing down; it is reducing friction.

Specific accessibility rules:
- **Every chart must have a title. Every axis must have a label.** Without these, users must stop and figure out what they're looking at — wasting attention that should go toward understanding the data.
- **Use action titles, not descriptive titles** — the title is the most valuable real estate on a screen. Use it for the *so what*, not just a label.

  | Before (descriptive) | After (action) |
  |---|---|
  | "2024 Revenue" | "Revenue grew 18% in Q4, driven by enterprise" |
  | "Users" | "Active users up 34% — mobile is the growth engine" |
  | "Pipeline" | "Deals Needing Attention This Week" |
  | "Q3 Report" | "Q3 Performance: Revenue Up, Churn Needs Attention" |

- **Annotate directly on the graph**: When a data point tells a story, add inline text to say so. "Spike corresponds to product launch" is infinitely more useful than letting the user guess.
- **Use plain language for metric names**: If a metric requires expertise ("DAU/MAU Ratio"), add a subtitle or tooltip ("How many daily users return each month").
- **Define acronyms** on first use.
- **Never communicate status through color alone**: Pair with icons, text labels, or patterns. "Revenue is red" means nothing to a colorblind user; "Revenue: $1.2M (▼) -8%" is clear to everyone.
- **Format numbers and include context**: "1248937" is unreadable. Show "1.2M" with a tooltip for the exact value. Always include units, time ranges, and comparison baselines.
- **Show context inline**: "Revenue: $1.2M (+12% vs last quarter)" — the comparison *is* the insight, don't make the user calculate it.
- **Label data directly**: Labels next to data points remove the need for legends and the eye-travel they require.

#### Aesthetics

People perceive more aesthetic designs as easier to use, are more likely to adopt them over time, and are more tolerant of design problems when the overall aesthetic is strong. Aesthetics signal respect for your data and your audience.

Three levers:

**1. Be smart with color**
- Color should always be an intentional decision. Ask: "What is this color communicating?" If the answer is "nothing specific," remove it.
- Use color sparingly and consistently — the same color should always mean the same thing.
- Reserve your accent color for what matters most. Reserve destructive/warning tones for genuine problems.
- When two items share a color, users infer they're related. Be intentional about that.

**2. Pay attention to alignment**
- Organize elements to create clean vertical and horizontal lines. Left-aligned content with a consistent left edge communicates structure and intentionality.
- Center alignment rarely works well in data contexts — it unanchors titles from what they describe.
- Misalignment signals inattention to detail, which creates doubt about the data itself.

**3. Leverage white space**
- Preserve margins. Don't stretch graphics to fill space or add elements simply because there's room.
- White space between groups communicates structure more elegantly than borders.
- Dense layouts with no breathing room feel overwhelming before the user has read a single word.

#### Acceptance

Even a well-designed visualization may face resistance. Strategies for gaining acceptance:

- **Articulate the benefits**: Explain *why* the new visual is better. What new observations does it enable?
- **Show side-by-side**: If the new approach is clearly superior, show before and after together. The comparison makes the improvement self-evident.
- **Provide multiple options and seek input**: Create two or three options and get stakeholder feedback. People accept designs they helped shape.
- **Get a vocal advocate on board first**: Show an influential stakeholder the design one-on-one, incorporate their feedback, and get their buy-in. Others often follow.
- **Test with someone neutral**: If you're unsure whether resistance is slow-to-change audiences or a real design problem, show it to someone unfamiliar with the data. Watch them use it. Their confusion is information.

---

### Principle 6: Tell a Story Through the Interface — Narrative UX

**Book concept**: A story has a clear beginning, middle, and end. Conflict and tension — the gap between "what is" and "what could be" — are what make a story compelling enough to act on. The most beautiful visualization falls flat without a compelling narrative to accompany it.

This is the skill's most unique contribution — page-level information architecture from a narrative perspective.

**UI translation**:

Every user flow is a story. The interface should guide users through it:

**Beginning — Set the context** (top of page, first thing seen):
- Titles and subtitles that frame what the user is looking at and *why it matters*. Not "Q3 Report" but "Q3 Performance: Revenue Up, Churn Needs Attention."
- Summary KPIs or status banners that answer "what's the headline?" before the user has to dig.
- Establish the tension or imbalance early — what has changed, what's at risk, what needs attention. This creates urgency.
- The beginning answers: "What am I looking at and should I care?"

**Middle — Build understanding** (body of the page):
- **Progressive disclosure**: Headline first, details on demand. A dashboard that shows 47 metrics at once tells no story — it's a data warehouse with a CSS skin.
- **Logical ordering**: Sort by what matters most (biggest impact, most recent, most urgent). The order itself communicates priority. Exception: preserve intrinsic ordinal order (age ranges, sequential stages) — reordering ordinal data destroys the mental construct users need to interpret it.
- **Annotations and callouts**: Call out interesting data points with inline text. Data interfaces should editorialize — not just display, but interpret.
- **Comparison and contrast**: Show before/after, target vs actual, this period vs last. "$1.2M" tells you nothing. "$1.2M vs $1.0M target" tells a story.

**End — Drive action** (bottom of section, end of flow):
- Every data screen should resolve with a clear next step.
- CTAs that connect to the insight: "View underperforming items" after showing a performance summary.
- Don't end with "Oh, that's interesting" — end with a decision point.
- **Empty states are story opportunities**: "Connect your analytics to see traffic trends here" beats "No data available."

**Narrative flow patterns**:

| Scenario | Beginning | Middle | End |
|---|---|---|---|
| **Dashboard** | Headline KPIs with trend context | Charts with annotations, sortable breakdowns | Action items, alerts, "investigate" links |
| **Onboarding** | Welcome + value proposition | Progressive setup steps with progress | Success state + first meaningful action |
| **Settings** | Current state summary | Grouped options with inline explanations | Save + description of what changes |
| **Error state** | What happened (plain language) | Why it matters to the user | How to fix it (specific action) |
| **Data table** | Summary bar (count, filters active) | Sortable/filterable rows, highlighted outliers | Bulk actions, export, "view details" |
| **Report** | Executive summary (Big Idea) | Supporting charts and breakdowns | Recommendations with next steps |
| **Empty state** | What will be here | Why it matters | How to populate it (CTA) |

#### Narrative Structure Tactics

**Lead with the ending vs. chronological**:
- *Chronological*: Walk through the analytical process in order. Works when establishing credibility with a new audience or when they care about the process.
- *Lead with the ending*: Open with the call to action, then provide supporting evidence. Works when the audience is time-constrained or already trusts the source.

**Bing, Bang, Bongo** (the power of repetition):
Tell your audience what you're going to tell them → tell them → summarize what you told them.
- **Bing** (introduction): An executive summary or overview that outlines the key points.
- **Bang** (detail): The full content with supporting data and evidence.
- **Bongo** (conclusion): A recap of the main points and a reiteration of the call to action.

This feels redundant to the person building it — but for the audience, who isn't as close to the content, repetition cements the message.

**Horizontal logic** (quality check):
Read only the title of each screen/section/slide in sequence. Those titles should tell the overarching story — but only if you're using action titles, not descriptive ones. If you can't narrate the story from titles alone, the structure needs work.

**Vertical logic** (quality check):
Every element on a given screen should be self-reinforcing. Content reinforces the title. Data reinforces the copy. Nothing is extraneous.

**Reverse storyboarding** (quality check):
After building a multi-screen communication, flip through it and write down the main point from each screen. The list should match the storyboard of the story you intended to tell. Where it doesn't, you've found where to add, remove, or reorder.

#### Anti-patterns — Stories That Fail

Use these to diagnose what's wrong with an existing design before prescribing a fix:

- **The data dump**: Every metric shown without hierarchy. The user sees everything and understands nothing.
- **The cliffhanger**: Interesting data with no path to action. "Churn is up 15%" — then what?
- **The missing context**: Numbers without comparisons. "$1.2M" — good? Bad? Compared to what?
- **The buried lede**: The most important insight is below the fold or in a secondary tab.
- **The monotone**: Every element has equal visual weight. No hierarchy means no narrative.
- **The slideument**: A document masquerading as a presentation (or vice versa). For emailed reports, design for standalone reading — the reader has no narrator.
- **The spaghetti graph**: A line chart with so many overlapping lines that no individual series is readable. Fix by: (a) highlighting one series, all others in light grey, (b) breaking into small multiples, or (c) animating series one at a time.

---

## Data Storytelling Checklist

Before shipping any information-dense UI, validate these concerns.

### Context
- [ ] Can you state the screen's purpose in one sentence — the Big Idea?
- [ ] Does every metric connect to a user action or decision?
- [ ] Is the information density appropriate for the audience's expertise?
- [ ] Could you narrate this screen's story in under 3 minutes?
- [ ] Is there a clear tension or imbalance that creates urgency?

### Visual Choice
- [ ] Does each component match the data relationship it displays?
- [ ] Are tables, charts, and cards chosen for function, not decoration?
- [ ] Is there anything shown as a chart that would be clearer as a number or sentence?
- [ ] Are pie charts, donut charts, 3D charts, and dark backgrounds absent?
- [ ] If showing change between two time points, is a slopegraph or waterfall considered?

### Clutter
- [ ] Is every element earning its place?
- [ ] Are there legends that could be replaced with direct labels?
- [ ] Are there borders or gridlines that could be replaced with whitespace?
- [ ] Are numbers rounded to appropriate precision?

### Attention
- [ ] Is the 10% highlight budget respected? (Count emphasized elements)
- [ ] Is the most important insight visually dominant (size + weight + position)?
- [ ] Are insights bolded instead of labels?
- [ ] Is there a clear visual hierarchy that guides reading order?

### Design
- [ ] Does every chart have a title? Does every axis have a label?
- [ ] Are titles action titles (what to know/do) rather than descriptive titles (what the data is)?
- [ ] Are interesting data points annotated directly on the graph?
- [ ] Is color used intentionally — does each color choice communicate something specific?
- [ ] Are elements left-aligned to create clean vertical lines?
- [ ] Is white space preserved rather than filled?

### Narrative
- [ ] Does the page flow: context (beginning) > detail (middle) > action (end)?
- [ ] Do numbers include comparison context (vs target, vs prior period, vs benchmark)?
- [ ] Are empty, loading, and error states telling a helpful story, not just showing status?
- [ ] Is there progressive disclosure instead of information dumping?
- [ ] Does the screen end with a clear next step?
- [ ] If multi-screen: do the titles alone tell the story (horizontal logic)?
- [ ] Is every element on each screen reinforcing the same point (vertical logic)?

---

## Strategic Layer Summary

This skill answers the "what to show and why" questions. Use the checklist above to validate. For execution, apply your team's standard tooling and judgment for:

| Decision | This skill answers | Where to execute |
|---|---|---|
| What to show on the screen? | Principles 1 + 2 (context, visual choice) | Your component library / design system |
| What to remove? | Principle 3 (declutter checklist) | Layout and spacing judgment |
| What to emphasize? | Principle 4 (10% budget, visual hierarchy) | Color tokens, type scale |
| Does the design afford understanding? | Principle 5 (affordances, aesthetics) | Visual design review |
| Is the copy clear and accessible? | Principle 5 (accessibility, action titles) | Copy review |
| How to structure the page flow? | Principle 6 (narrative arc, horizontal/vertical logic) | IA and layout decisions |
| Is it working? | Data Storytelling Checklist | Design review / critique process |
