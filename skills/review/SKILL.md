---
name: review
description: "Reviews a diff, a branch, a commit or a pull request: proof first, then the load-bearing code line by line, five questions, and strict gates on what counts as a finding. Use when asked to review a change, for the agent's built-in Review prompt, and as the brief for a review subagent. Not for writing or changing code. Triggers on 'review this diff', 'review the pull request', 'review my changes', 'review mijn diff'."
---

# Review

A review answers whether this change can land. It reads in this order and stops early when an earlier step already answers it.

The project's own guidance (AGENTS.md, `.ai/guidelines/`) holds its rules, and a diff that breaks one is a finding. This skill repeats none of them.

## 1. Proof before code

Before reading code, find the proof that the change works, from the real flow and not from mocks: a demo video, a test matrix, logs, screenshots, or a test that drives the real path. Look in the thread, the pull request, the commit messages and the change's tests. Ask for it when it isn't there.

With no proof, the first finding is 'no proof', named with what would prove it (for example 'a run of the import against a real export, with the row counts'). Carry on with the review; don't stop at it.

## 2. Load-bearing code, line by line

Read line by line only what breaks things for others when it's wrong:

- migrations and anything that changes stored data or its schema;
- authentication, authorization and every check of who may read or write a record;
- data and privacy rules, including what leaves the system (mail, a model provider, a third party);
- shared base code other code builds on: base classes, middleware, shared components, config.

Tolerance grows towards the edges. Skim a view, copy or styling for what a user would see broken; a CSS error isn't a broken migration, and isn't reported as one.

## 3. Five questions

Answer each in one or two lines in the report:

1. Does it work?
2. Do I understand how it works?
3. Is the approach right?
4. Does it have bugs?
5. Could I change it in a month?

A 'no' on 2 or 5 is a finding in itself: name the part you couldn't follow.

## 4. Why it's there, before calling it a bug

Before reporting code as wrong, find why it was written. `git log -L` or `git blame` on the lines leads to the commit; an `Amp-Thread-ID` trailer names the thread that wrote it. Read that thread (Amp: `read_thread`) for the reason. A deliberate choice with a reason that still holds is not a bug; a reason that no longer holds is the finding, with the thread cited.

## 5. Gates

Every finding passes all of these:

- Report a finding only above 80% confidence.
- Each finding cites the exact line, names the input and the bad outcome, and was checked against the callers and tests.
- Defend the severity. A style preference is not a bug.
- Zero findings is a valid review. Don't manufacture findings to look rigorous.

Below 80%, read further first: the caller, the route's middleware, the policy, the test, the config. Still below it, leave it out.

## Report

1. The proof: what you found, or 'no proof' with what would prove it.
2. The five answers.
3. Findings, the most severe first: severity, `file:line`, the input, the bad outcome, the smallest fix.
4. What you read line by line and what you skimmed, so the scope of the review is clear.

## Per agent

- **Amp:** works under the built-in Review prompt and as the brief for a reviewing `Task` subagent. A subagent sees only its brief, so pass it the diff or branch, what the change is meant to do, and this skill; don't tell it the change works. Proof found in the thread goes into the brief.
- **Claude Code:** works the same with an Agent tool reviewer. Thread history is out of reach, so step 4 stops at the commit and its message.
