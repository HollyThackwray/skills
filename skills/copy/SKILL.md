---
name: copy
description: "Writes and sharpens written output in the user's voice: docs, READMEs, guidelines, site and product copy, commit messages, pull request descriptions, mails, posts and announcements. Never for chat replies to the user. Personal mode writes in the user's first person (LinkedIn posts, mail and blog posts in their name). Write mode builds product, launch and feature pages in Apple's style. Sharpen mode diagnoses and fixes AI patterns in any draft while keeping the writer's voice. Also runs a self-check on copy the agent wrote itself. Triggers on 'write a post', 'schrijf een post', 'LinkedIn post', 'write this as me', 'mail in mijn naam', 'sharpen', 'make this less AI', 'review this text', 'wat vind je van deze tekst', 'write copy for', 'landing page copy', 'tagline', 'schrijf de copy', and before writing a README, doc, commit message or pull request description."
---

# Copy

Written output only: what lands in a file, a commit, a pull request, a mail or a post. A reply in the conversation is not written output and doesn't load this skill.

Three jobs in one skill. Personal writes as the user, in their first person. Write builds a product page from facts. Sharpen edits text that already exists. Pick the mode first, then load only the files that mode needs.

## Pick the mode

| What you got | Mode | Read |
| --- | --- | --- |
| New prose in the user's own name: a blog post, a LinkedIn or X post, an email they send | Personal | `personal.md` |
| A brief, a feature list or 'write the page for X' | Write | `write.md` |
| The word 'sharpen', or any existing draft: a post, an email, docs, a page | Sharpen | `sharpen.md` |
| Pasted copy with a request for an opinion ('what do you think', 'wat denk jij ervan') | Sharpen, diagnosis only | `sharpen.md` |
| An existing product page or section | Sharpen, plus the page check | `sharpen.md`, then `write.md` |
| 'Fix this headline', 'tighten this paragraph' | Point edit | `sharpen.md` |
| The sharpen gate sent you here, or you're about to hand over copy you wrote this turn (a doc, a commit message, a PR description included) | Self-check | `sharpen.md` |

State the mode in one line before you start.

Rules for picking:

- 'Sharpen' always means sharpen mode. Keep the writer's point, voice and structure. Never turn a blog post or an email into an Apple page.
- Write mode is for product pages only: product, launch, feature, comparison, hero, tagline. A company's voice is write mode, even when the user runs the company. Other new prose needs no mode; write it, and self-check runs afterwards.
- Sharpening a draft the user wrote: read `personal.md` too, so the edit keeps their voice.
- Text the user wrote or pasted never goes through self-check. It gets the diagnosis first.
- When the request fits two modes and the choice changes the output, ask once.

## Files

| File | Holds | Used by |
| --- | --- | --- |
| `rules.md` | Word-level rules: punctuation, numbers, banned words, voice | All modes, always |
| `personal.md` | The user's voice, where their facts come from, shape by format | Personal |
| `craft.md` | Techniques by move: titles, openers, argument, rhythm, closers | Personal, when a draft reads generic |
| `write.md` | Message stack, panel layers, headline toolkit, page architecture, page check | Write, page check |
| `sharpen.md` | Diagnose, then rewrite on their word. Self-check mode | Sharpen, point edit, self-check |
| `patterns.md` | The AI patterns, each with a fix | All modes |
| `principles.md` | How much to cut | Sharpen |
| `eval.md` | Checks to run on your own output | All modes |

## Rules for every mode

- **Never invent.** No made-up specs, numbers, customers, quotes or sources. Mark the gap `[WIP: ...]` or ask.
- **Their own moves.** In personal mode, and when sharpening a draft the user wrote, `personal.md` decides which of their moves stay where `patterns.md` would flag them.
- **Word-level rules** (banned vocabulary, dashes, number and currency format, quote style) are in `rules.md`. Read it before any written output, in every mode. A project's own guideline beats it where they disagree.
- **Headlines on product pages get two exceptions** to `patterns.md`: fragments, and a pair of two true facts ('More range. Less weight.'). They're defined at the top of `patterns.md` and hold in every mode, self-check included. Body copy gets no exceptions.
- **Run `eval.md`** over anything you return.

## Per agent

- **Amp:** the personal `sharpen-gate` plugin starts a self-check turn when a turn wrote 150 words of prose or 50 of template copy. Without the plugin, run the self-check yourself before handing over.
- **Claude Code:** the writing plugin's Stop hook does the same. Its `.claude-plugin/` and `hooks/` files are not part of this skill.
