---
name: eval-guidance
description: "Tests whether a change to AGENTS.md, a guideline or a skill changes what agents do: runs 5 to 10 fresh agents on different realistic prompts with the change and a control group without it, compares what they did, and keeps the change only if it changes behaviour. Use before landing guidance changes, or when asked 'does the agent actually follow this', 'eval this AGENTS.md change', 'test this skill'."
---

# Eval guidance

A guidance change is worth keeping only when agents behave differently because of it. This skill measures that with fresh agents that know nothing about the change.

## 1. Name the behaviour

Write down, in one sentence each:

- **The change:** the file and the lines added or changed.
- **The behaviour it should cause:** observable in a thread, such as 'grants credits through the credits plugin' or 'runs `scripts/debug-sandbox` before reading logs'.
- **How to check it:** which tool call, command, file or reply shows the behaviour happened. Decide this before running anything.

## 2. Write the prompts

Write 5 to 10 realistic prompts that should trigger the behaviour, in the words a user would use, varied in phrasing and in how directly they point at it. Add one or two that should not trigger it, to catch overreach. A prompt never mentions the change or the guidance file.

## 3. Run both groups

- **Treatment:** each prompt in a fresh agent that has the change.
- **Control:** the same prompts in fresh agents without it, from the target branch as it is.

Run them in parallel. Each agent does the task as far as needed to show the behaviour, and reports back the tool calls or commands it used for it. Nothing an eval agent does is pushed, shipped or sent outside; say so in each prompt.

## 4. Compare

A table, one row per prompt: treatment did it (yes/no, with the evidence), control did it (yes/no), notes.

- **Keep** the change when treatment shows the behaviour clearly more often than control, and the non-trigger prompts stay clean.
- **Drop** it when control already does the same: the guidance adds cost and no behaviour.
- **Iterate** when treatment misses: move the line to where agents read it (closer to the files it concerns, a skill instead of a global file), reword it, rerun.

## 5. Clean up

Archive every eval thread or close every eval session, and remove eval branches and scratch files. Report the table, the verdict, and the threads used.

## Per agent

- **Amp:** each agent is a fresh orb thread from `create_thread`, with the change pushed to a branch for treatment and the target branch for control; a change in personal or workspace guidance needs a control run before the change is published. Wait with `wait_for_threads`, read results with `read_thread`, and archive with `update_thread`. Pass `archive_when_done: true` when the prompt needs no follow-up.
- **Claude Code:** each agent is a headless run (`claude -p`) in its own clean checkout or worktree, one with the change and one without; collect their transcripts and delete the checkouts afterwards.

Source: the 'Eval agent-friendliness' part of an Amp talk from October 2026 (youtube.com/watch?v=Z7l1EHfCMU8, 29:05), where the agent spawns five to ten fresh orbs plus control-group orbs to check an AGENTS.md change, then ships it and archives the eval threads.
