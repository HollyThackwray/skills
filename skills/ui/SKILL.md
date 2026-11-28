---
name: ui
description: "Builds and refines UI against a bar: the project's own, or this skill's default. Use for new pages, sections and components, improving the UI or reviewing the frontend, picking a component, chart or state library, and craft such as shadows, radius, optical alignment, hit areas, typography and hover states. Triggers on 'build this page', 'improve the UI', 'review the frontend', 'this feels off', 'why does this look cheap', 'which library for', 'verbeter de UI'. Anything that moves belongs to the motion skill."
---

# UI

A bar says what every UI change must meet. This skill finds the bar, then adds the craft under it: surfaces, type and feel, which library to reach for, and how to change an interface without breaking it.

## The bar

Take the first that exists. It's the whole bar; the other doesn't add to it.

1. `.ai/guidelines/ui.md` in the project.
2. [bar.md](./bar.md), this skill's default.

Say which one you're working to. Where the bar and a craft file below disagree, the bar wins. Before the first UI edit in a thread, also read [essentials.md](./essentials.md).

## ui.sh

For a new page, section or component, or for UI ideas to pick from, check whether ui.sh is connected: the `uidotsh_fetch` tool is available (see Per agent). When it is, load the `ui-sh` skill first; it fetches the design guidelines and brings you back here. When it isn't, carry on here without mentioning it.

ui.sh also owns dark-mode work (`add-dark-mode`, `dark-mode-image`), extracting components (`componentize`, `finalize`) and making a design responsive (`make-responsive`). Without ui.sh, the notes below cover them.

## Load

| For | Read |
| --- | --- |
| Radius, shadows, optical alignment, hit areas, image outlines | [surfaces.md](./surfaces.md) |
| Wrapping, font smoothing, tabular numbers, tracking, leading | [typography.md](./typography.md) |
| 'Feels off', a general craft review | [feel.md](./feel.md) |
| A component library, chart, animation, state or styling dependency | [libraries.md](./libraries.md) |

A full pass on a page reads feel.md, surfaces.md and typography.md.

## Per kind of work

- **Nav links or a logo centred on the page**, not between the items beside them: three flex sections. Left `flex flex-1 items-center`, the centred group at its own width, right `flex flex-1 items-center justify-end`. Equal `flex-1` gutters put the group on the page's true centre.
- **A request that goes against the bar, a craft file or a ui.sh guideline:** say so once, with what the file recommends and why, then build what was asked. Never override in silence, either way.
- **Dark-mode images:** make the dark version of a raster image with the agent's image tool, giving it the original as a reference. It must keep the original's exact dimensions, so resize the output and check the size before you save it beside the original with a `-dark` suffix. Never fake it with CSS filters.
- **Extracting components:** reuse the project's components (its component library, Blade components, the existing `components/` directory) before you create one. Scope is the files named or the feature just built, never the whole app, and the UI renders the same before and after.

## How to work

1. Read the code around the change first. Match the project's tokens, spacing scale, component patterns and names. Never start a second vocabulary beside them.
2. Change only what the ask covers. An unrelated bug is handled the way the project's or the user's guidance says; without any, name it in the report and leave it. Something that works but looks wrong is named and left.
3. Say what changed and why. A diff of magic numbers with no reasons isn't a refinement.

## Reviewing rather than fixing

Asked for a review instead of a change, report in one table, a row per issue:

| Before | After | Why |
| --- | --- | --- |

Call weak work weak and good work fine. Don't invent findings.

## Verify

- The project's formatter, lint, type check and tests pass, as `.ai/guidelines/working.md` or the project's AGENTS.md lists them.
- The change holds in both colour schemes, at every breakpoint and in every interaction state it touches, checked the way the bar says.
- Refining and extracting never change what the UI does.
- Hand over with a URL the user can open (see Per agent), the breakpoint and the state to look at, what should be visible there, and the screenshots the bar asks for embedded in the reply.

## Per agent

- **Amp:** find ui.sh with `tool_search` for `uidotsh_fetch`. The image tool is `painter`. Hand over a portal URL to the running page, since the user usually isn't on the machine that runs it.
- **Claude Code:** ui.sh is `mcp__uidotsh__uidotsh_fetch`, loaded or deferred. Without an image tool in the session, stop and say so. Hand over the local URL.
