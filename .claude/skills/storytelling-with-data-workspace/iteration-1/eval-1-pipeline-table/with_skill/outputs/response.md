# Sales Pipeline Table: Fixing the Overwhelm

## Mandatory Preparation

Before prescribing changes, answer the three required questions:

- **What decision or action should users make?** Identify which deals need immediate attention — follow up, escalate, or advance a deal to the next stage.
- **What is the single most important insight?** Which deals are at risk of going cold or missing their close date.
- **Who is the audience?** Sales reps and managers — moderate-to-high data literacy, scanning quickly between calls and meetings.

**The Big Idea for this table**: "Here are the deals that need your attention today — act on them before they go cold."

---

## Principle 1: Reframe the Purpose

Your table currently answers "show me all pipeline data." It should answer "show me what to do next."

Every column must pass this test: *If I removed this column, would users lose the ability to make a decision?* Apply that test below.

---

## Principle 2: Column Reduction — Show 6, Hide 4

**Keep by default (6 columns):**

| Column | Why it earns its place |
|---|---|
| Company | Identity — users must know which deal they're acting on |
| Deal Value | Primary decision weight — affects urgency |
| Stage | Current status — tells you where the deal is in the funnel |
| Owner | Accountability — who acts on this |
| Close Date | The deadline — most critical signal for prioritization |
| Days in Stage | The risk signal — long days in a stage = deal stuck |

**Hide by default (move to expanded row or detail panel):**

| Column | Why it's removed from default view |
|---|---|
| Created Date | Interesting historically, not actionable for daily work |
| Last Activity | Partially redundant with Days in Stage; put it in a tooltip or detail row |
| Probability % | Derived from Stage — adds cognitive load without new decision-making information when Stage is already visible |
| Expected Revenue | Deal Value × Probability — a useful aggregate in a KPI card at the top, not per-row clutter |

**How to expose hidden columns**: Add a "Columns" toggle button (top right of table). Power users who want all 10 columns can turn them back on. Most users will never need to.

---

## Principle 3: Eliminate Clutter From What Remains

Apply the subtraction mindset to the 6-column default view:

- **Remove decorative column borders.** Use whitespace between columns instead — it communicates separation without adding visual noise.
- **Round Deal Value to appropriate precision.** Show `$240K` not `$240,000.00`. Exact cents are noise in a pipeline context.
- **Remove the sort indicator arrows from all columns simultaneously.** Only show the sort arrow on the currently sorted column. Showing all arrows at once is visual clutter.
- **Remove any aggregate/total rows** from the middle of the table. If you show a pipeline total, put it in a summary bar above the table, not as a row within it.
- **Question status badges.** If Stage already uses a colored pill/badge, you likely don't need a separate Status column or color-coded row backgrounds — that's duplicate signaling.

---

## Principle 4: Focus Attention — The 10% Highlight Budget

The table has no hierarchy right now — every row and cell has equal visual weight, which is why nothing "pops." Fix this with targeted emphasis:

**1. Add a "Needs Attention" flag — not a column, a row state.**

Define attention rules and apply them as row-level visual treatment:
- Close date is within 14 days AND Stage is not Closed Won/Lost
- Days in Stage exceeds the median for that stage (e.g., >21 days in Proposal)

For flagged rows: use a left-border accent in warning amber, or a subtle amber row background. Do NOT use red for everything — reserve red for truly critical (overdue close date, past due with no activity in 30+ days).

**2. Bold the data values that drive decisions, not the column headers.**

In each row:
- Bold the **Deal Value** (the number, not the label)
- Bold the **Days in Stage** when it exceeds the stage threshold

Column headers should be small, muted, uppercase — they're navigation, not content.

**3. Add a "Risk" indicator as a visual-only signal.**

A single colored dot (green / amber / red) in the leftmost column position gives users a preattentive scan path. They can visually scan the dot column in under 2 seconds to find all red rows, without reading any text. This is one signal, not three — it uses a single color token per row.

**Emphasis budget check**: Flagged rows (amber/red) should represent roughly 10–20% of visible rows at any time. If everything is red, the signal is lost.

---

## Principle 5: Think Like a Designer

**Add a summary bar above the table.** This establishes narrative beginning before users scan rows:

```
47 deals  |  $3.2M pipeline  |  8 need attention  |  [Clear filters]
```

The "8 need attention" count is a direct CTA — users immediately know there are 8 rows worth scanning first.

**Default sort order matters.** Do not default to alphabetical by Company or oldest-first by Created Date. Default sort: **Close Date ascending** (soonest-closing deals at top). This immediately answers "what do I deal with first?"

**Let sort persist.** If a user sorts by Days in Stage, remember that preference across sessions. Forcing them to re-sort every visit is friction.

**Accessibility: never communicate status through color alone.** Pair every color signal with a text label or icon:
- Red dot + "Overdue" label (small, muted text)
- Amber dot + "Stalled" label
- Green dot = no label needed (it's the absence of a problem)

---

## Principle 6: Tell a Story Through the Interface

Apply the data table narrative pattern:

| Part | What to add |
|---|---|
| **Beginning** | Summary bar: deal count, pipeline total, attention count |
| **Middle** | Table with default sort (Close Date asc), flagged rows, progressive disclosure via row expand |
| **End** | Row-level actions: "Log Activity", "Move to Next Stage", "View Deal" |

**End with action, not data.** Currently users see data and must navigate elsewhere to act. Add inline row actions (on hover or in a fixed last column) so the decision and the action are co-located.

**Progressive disclosure for detail.** Instead of showing all 10 columns flat, make each row expandable. Clicking a row expands to show Last Activity, Created Date, Probability %, and Expected Revenue inline — below the row, not in a modal. Users who need the full picture get it; users scanning for attention items are not burdened.

---

## Summary of Specific Changes

| Change | Principle | Impact |
|---|---|---|
| Reduce default columns from 10 to 6 | P3 (Clutter) | Immediate relief — 40% less visual information |
| Add "Columns" toggle for hidden fields | P1 (Context) | Power users retain access without burdening others |
| Default sort: Close Date ascending | P6 (Narrative) | Answers "what first" without any user action |
| Add summary bar above table | P6 (Narrative) | Establishes context before scanning rows |
| Add row-level risk signal (colored dot + text label) | P4 (Attention) | Preattentive scan path — users find red rows in 2 seconds |
| Flag stuck deals with amber row treatment | P4 (Attention) | Visual hierarchy without a new column |
| Bold Deal Value and Days in Stage values | P4 (Attention) | Bold the insight, not the label |
| Add inline row actions on hover | P6 (Narrative) | End with action, not just data |
| Add expandable row for detail columns | P5 (Affordance) | Progressive disclosure — depth on demand |
| Round numbers and mute column headers | P3 (Clutter) | Reduce noise so signal stands out |

---

## What Not to Do

- **Do not add a "Priority" column** — that's adding a signal on top of existing signals. Instead, derive priority from Close Date + Days in Stage and show it as the risk dot.
- **Do not add more colors** — a red row, an amber row, a blue link, a green badge, and a yellow warning badge all at once destroys the 10% emphasis budget.
- **Do not add a chart to the table** — a funnel chart showing stage distribution belongs in a dashboard KPI section above, not embedded in the table itself.
- **Do not make all 10 columns sortable with visible arrows** — this signals "everything is equally important," which is the opposite of hierarchy.
