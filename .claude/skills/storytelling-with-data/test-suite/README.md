# Test Suite — storytelling-with-data

## Purpose

Three canonical prompts for comparing **with-skill vs without-skill** output quality.
Run both conditions against the same prompts so results are directly comparable across branches.

## Running the tests

Tell Claude:

**With skill:**
> "Run the storytelling-with-data test suite with the skill enabled. Use the prompts in `~/.agents/skills/storytelling-with-data/test-suite/prompts.json`. Save outputs to `~/.agents/skills/storytelling-with-data-workspace/<run-name>/with_skill/`."

**Without skill:**
> "Run the storytelling-with-data test suite WITHOUT the skill. Use the prompts in `~/.agents/skills/storytelling-with-data/test-suite/prompts.json`. Save outputs to `~/.agents/skills/storytelling-with-data-workspace/<run-name>/without_skill/`."

Name the run something meaningful, e.g. `run-2026-03-29-branch-main` or `run-post-redesign`.

## Comparing results

Once both conditions are saved, tell Claude:
> "Compare the with_skill and without_skill outputs in `~/.agents/skills/storytelling-with-data-workspace/<run-name>/`. Use the 'what_good_looks_like' criteria in prompts.json."

## Prompts

| ID | Name | Scenario |
|----|------|----------|
| t1 | saas-dashboard-metrics | CEO wants 20 metrics on one page |
| t2 | pipeline-table-overwhelm | Users can't spot which deals need attention |
| t3 | investor-report-restructure | Investors keep asking follow-up questions |

See `prompts.json` for the full prompt text and success criteria for each.
