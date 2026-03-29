# Designing a Decision-Focused SaaS Metrics Dashboard

## The Core Problem

Showing 20 metrics on one page doesn't create clarity — it creates cognitive overload. The CEO asking for "everything important" is really asking for confidence that nothing is being hidden. Your job is to reframe the problem: the goal isn't maximum data density, it's minimum time-to-insight.

## Principle 1: Organize by Decision, Not by Category

Group metrics around the questions executives actually ask:
- "Is the business growing healthily?" → MRR, ARR, MoM Growth, New Signups, Expansion Revenue
- "Are we keeping what we earn?" → Churn Rate, NRR, GRR, Churned Users, Contraction Revenue
- "Is unit economics working?" → LTV, CAC, LTV:CAC Ratio
- "Are users engaged?" → DAU/WAU/MAU, DAU/MAU ratio
- "Is the team keeping up?" → Support Tickets, Avg Response Time

## Principle 2: Apply a Visual Hierarchy

Use three tiers: (1) a hero row of 4-5 highest-signal metrics with large type and sparklines, (2) secondary metrics that explain the heroes, (3) operational detail collapsed by default.

## Principle 3: Show Change, Not Just State

Every metric needs: current value, delta vs. prior period, trend direction, and context-aware coloring (churn up = red, not just directional).

## Principle 4: Reduce Before You Display

Cut redundancy: DAU/WAU/MAU/Active Users can consolidate; ARR = MRR x 12 so show one in the hero. This gets you from 20 to ~8 primary displays.

## Principle 5: Design for the Alert

Surface anomalies: threshold indicators, period-over-period comparisons, annotations on trend lines for business events (pricing changes, launches).

## Practical Layout

```
[ MRR ] [ MoM Growth ] [ NRR ] [ LTV:CAC ] [ Active Users ]   ← hero row

[ Revenue Health ]    [ Retention ]       [ Unit Economics ]
  New Signups           Churn Rate          LTV / CAC
  Expansion/Contraction GRR                 LTV:CAC

[ Engagement ]        [ Operations ]
  DAU/WAU/MAU           Tickets Open / Avg Response
```

The dashboard should answer three questions in under 10 seconds: Is revenue growing? Are we retaining it? Is the business efficient? Everything else is supporting evidence. Structure the page so a viewer can confirm all three at a glance, then drill in only when something looks off.
