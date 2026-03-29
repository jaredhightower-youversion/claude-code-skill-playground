# Sales Pipeline Table: Reducing Overwhelm and Surfacing Deal Attention

## The Core Problem

Showing 10 equal-weight columns with no visual hierarchy forces users to mentally parse every row to determine urgency.

## Specific Changes

1. **Reduce default columns to 5-6** — Show: Company, Deal Value, Stage, Probability %, Days in Stage, Close Date. Hide by default: Owner, Created Date, Last Activity, Expected Revenue (it duplicates Deal Value × Probability).

2. **Add a visual "Needs Attention" indicator** — A computed first column: red = Close Date within 7 days and not closed; yellow = Days in Stage exceeds stage average (stuck deal); gray = Last Activity > 14 days.

3. **Group rows by Stage by default** — With row counts and aggregate deal value per group. Matches how salespeople think ("what's in Proposal right now?").

4. **Make Probability % visual** — Replace the number with a color-coded badge or progress bar (green ≥70%, yellow 40-69%, red <40%). Numeric precision here is false accuracy.

5. **Highlight overdue Close Dates in red** — If Close Date is past and deal is not Closed Won/Lost, color it red. Single CSS rule, immediate impact.

6. **Set a smarter default sort** — Overdue/closing-soon deals first, then Days in Stage descending. Give users a useful starting state rather than "sort by anything."

7. **Add a summary bar above the table** — 4 KPIs: total pipeline value, deals closing this month, average days in stage, count of stalled deals.

## Priority Order

Reduce columns → highlight overdue dates → add attention indicator → group by stage → visual probability badges → summary bar.
