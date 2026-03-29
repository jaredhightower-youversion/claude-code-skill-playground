# storytelling-with-data

A Claude Code skill that applies data storytelling principles to UI/UX decisions — what to show, what to cut, and how to structure information so users can actually act on it.

---

## Using the skill

Just describe your problem. The skill triggers automatically when you're working on dashboards, data tables, reports, or any screen where the challenge is making information useful.

**Examples that trigger it:**
- "My dashboard has 20 metrics and the CEO wants them all visible — how do I structure this?"
- "Users say my pipeline table feels overwhelming. What should I change?"
- "This investor report isn't landing — people keep asking follow-up questions."

No slash command needed. If Claude has the skill available, it will use it.

---

## Running the test suite

The test suite lives in [`test-suite/prompts.json`](test-suite/prompts.json) — 3 prompts covering the most common scenarios. Use these to compare with-skill vs without-skill on any branch.

**With skill (on this branch):**
> "Run the storytelling-with-data test suite using the prompts in `.claude/skills/storytelling-with-data/test-suite/prompts.json`. Save outputs to `.claude/skills/storytelling-with-data-workspace/runs/<run-name>/with_skill/`."

**Without skill (switch to the other branch first, then):**
> "Run the storytelling-with-data test suite using the prompts in `.claude/skills/storytelling-with-data/test-suite/prompts.json`. Do NOT use any skill — answer from general knowledge only. Save outputs to `.claude/skills/storytelling-with-data-workspace/runs/<run-name>/without_skill/`."

**Comparing results:**
> "Compare the outputs in `.claude/skills/storytelling-with-data-workspace/runs/<run-name>/`. Use the success criteria in `test-suite/prompts.json` under `what_good_looks_like`."

Name your runs something you'll recognize later — e.g. `2026-03-29-main` or `post-redesign`.

---

## What's in here

```
storytelling-with-data/
├── SKILL.md              — the skill itself (framework + instructions for Claude)
├── evals/
│   └── evals.json        — structured eval set with assertions
├── test-suite/
│   ├── prompts.json      — canonical test prompts + success criteria
│   └── README.md         — detailed run instructions
└── README.md             — you are here
```

Past runs live in `storytelling-with-data-workspace/`.
