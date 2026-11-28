---
name: interview
description: "Puts the open questions the agent has for the user to them as an interview: a short opener with an example, a numbered list of the decisions, then question forms that each stand on their own, recommended option first. Use when the user types /interview, says 'interview me', 'ask me your questions', 'what do you need from me', 'interview me maar', 'stel je vragen', 'wat moet ik beslissen'."
argument-hint: "[topic or scope; blank for every open question in this session]"
---

# Interview

The user answers from the form. Every question carries its own context, and every option says what happens when it's picked, so nobody has to scroll back to answer.

**Done:** every open decision is answered or parked on the user's word, each answer sits where the work reads it, and the work it unblocks has resumed.

## 1. Collect the questions

Gather what's open:

- this conversation: questions that went unanswered, choices you parked, anything waiting 'on your word';
- the work's durable homes: the repo's plan (such as `docs/plan.md`), Linear issues marked as needing a decision, an artifact or handoff on the thread, an Open section;
- the argument, when one was passed: it narrows the scope.

Keep a question only when the answer is the user's: money, anything that goes outside by itself (a mail, a push, a publish), legal text, published facts, scope, a product call, taste. What the code, the data, a test or a sensible default answers is a decision you make and name in the opener.

Drop what an earlier answer, the guidelines or the plan already settles. Merge two questions one answer settles. Put first the question whose answer changes the others, then order by how much work each unblocks.

Nothing left: say so in one line, name what you decided yourself, and send no form.

## 2. The reply before the form

Short. In this order:

1. **What's going on**, two or three sentences: how many decisions, what they hold up, and one concrete example of the kind of call it is.
2. **What you settled yourself**, one line each, so the user can overrule it.
3. **The decisions**, numbered, one line each, under the same names the questions start with. A decision that needs more than the form can hold gets a short paragraph here; one the form explains on its own gets only its line.
4. **How to answer**, one line: the first option is your recommendation, and they can type their own.

Example, for an invented booking app:

> Four decisions hold up the payments release, in one round. Example: how long a guest has to cancel for a full refund, which sets both the terms page and the refund job. I settled two myself: refunds go back to the original card, and the job runs hourly. Say if either is wrong.
>
> 1. Refund window
> 2. No-show fee
> 3. Launch mail
> 4. Staging data
>
> The first option in each is my recommendation; type your own where none fits.

## 3. Write each question to stand alone

Through the agent's question tool. At most four questions a round; the rest go in later rounds. Ask in the user's language. The form shows only the question and its options, never your reply or tool results, so each question carries everything needed to answer it.

- **Amp:** `ask_user_choice`, one call per question, all calls of a round in the same response. Each option is one string, 'label: consequence'. Set `allowOther: true`. While the round waits, set the thread status with `waiting_on_input`.
- **Claude Code:** `AskUserQuestion`, one form per round. The tab header is the name from the reply's list, at most 12 characters. Each option has a label and a description that carries its consequence, `multiSelect` when options aren't exclusive, and `preview` for things to compare side by side.

**The question:** one or two sentences of context, then the ask, ending in a question mark.

- Name the thing so a newcomer recognises it, and give the fact that makes it a decision, with its number. 'Guests can cancel free up to 24 hours before check-in; 6% of bookings cancel inside that window' beats 'the cancellation issue'.
- No 'as above', 'as discussed', or a term coined in this session without saying what it is. An issue ID may follow the name, never replace it.

**The name:** in Amp, start the question with its number and name from the reply's list, such as '1. Refund window:'. In Claude Code the tab header carries it.

**The options:** two to four, mutually exclusive. When several could apply at once, use `multiSelect` in Claude Code; in Amp, say in the question that they can name more than one in the free-text answer.

- Each option: the choice in one to five words, then what happens when it's picked, with an example or a number: who gets what, what's spent, what's lost, what waits. State a cost as plainly as a benefit.
- Recommended first, with '(Recommended)' after its label, and its consequence says why.
- No 'Other' option of your own: the form has its own free-text answer. Offer 'park it' only when parking has a consequence worth stating.
- When the options are things to compare side by side (code, a config, a layout, a text, an image): in Claude Code, `preview`. Amp's form can't show them, so put the candidates, labelled, in the reply and end the turn asking which one, with the choices as suggested replies.

Before sending, read each question as someone opening the form cold. Anything that needs the reply or the conversation to answer gets rewritten.

## 4. After each form

- Write each answer where the work reads it, in the user's words: a comment on the issue, the plan, the decisions log, the thread's artifact.
- A free-text answer you could read two ways: say in one line how you read it, and go on with that reading unless it's hard to reverse.
- A question an answer opens goes into the next round, under the same rules.
- When the list is empty, one line per decision: what was chosen and what it starts. Then resume the work the answers unblock, in the same turn.
