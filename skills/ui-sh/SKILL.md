---
name: ui-sh
description: "Designs new UI with the ui.sh design guidelines and skills, fetched live through the ui.sh MCP server with the user's own account. Optional: on only when the ui.sh MCP server is connected. Use for new pages, sections and components, UI ideas or variants to pick from, dark mode, making a design responsive, componentizing and canonicalizing Tailwind, markup from an image, and a brand kit. Triggers on 'use ui.sh', 'use the design guidelines', 'a few ideas for this section', 'show me three hero layouts', 'give me variants to pick from', 'add dark mode', 'make this responsive', 'brand kit for'. Craft and review belong to the ui skill, animation to the motion skill."
---

# ui.sh

[ui.sh](https://ui.sh) sells design guidelines and skills for agents and serves them through its MCP server. This skill holds none of that text. It fetches what the task needs with the user's own account and adds the notes for using it in Amp.

## Is it on?

The `uidotsh_fetch` tool is available (see Per agent). Available means on.

Not available means the ui.sh MCP server isn't connected for this account. Say so in one line, hand the work to the `ui` skill and stop here. Never write the guidelines from memory.

## Load

1. Fetch `uidotsh://ui` and follow its routing to the subskill that fits; `design` is its fallback. That resource is ui.sh's own root skill, not the `ui` skill. Its note that it runs only on an explicit `/ui` doesn't apply here: loading this skill is the explicit call.
2. Fetch the subskill and every guideline it points to before you write code. New UI starts at `uidotsh://ui/design-guidelines`, an index with no rules of its own. From it, fetch every topic that applies: always `responsive-design`, plus the section's own topic, such as `testimonials` or `pricing-cards`. Pass the URIs you already know together, as `uris`, in one call.
3. Load the `ui` skill as well. Its bar and craft files apply to everything built here, and so do its sections on how to work, review and verify. Where a guideline and the bar or a craft file disagree (shadows, heading leading, the typeface), the bar and the craft files win.

## Working notes

- **A request against a guideline:** say so once, with what the guideline recommends and why, then build what was asked. Never override in silence, either way.
- **Ideas:** the picker runs in the browser, so give a URL the user can open, and ask one question per decision with the agent's question tool (see Per agent). In a Laravel project with no `resources/views/layouts/app.blade.php`, inject the picker script once, right before `</body>`, in the shared layout the app does use (a Flux layout, for example). At cleanup the script tag leaves with the variants that weren't picked.
- **Images:** wherever a subskill hands raster work to an image-generation skill (`dark-mode-image`, `brand-kit`), use the agent's image tool and pass the source images as references. ui.sh documents these for OpenAI's `gpt-image-2` in Codex. A dark-mode variant must keep the original's exact dimensions, so resize the output and check its size before saving it. Never fake a dark variant with CSS filters.
- **Componentize and finalize:** reuse the project's components (its component library, Blade components, the existing `components/` directory) before creating one. Scope is the files named or the feature built in this thread or session, never the whole app, and the UI renders the same before and after.
- **Canonicalize:** run `npx @tailwindcss/cli` with `--css <entry>` when the project's Tailwind entry isn't the default, over every class list you touched, new components included.
- **Placeholder images:** the guidelines load images from ui.sh's asset server. When it stops answering, use the project's own images or a neutral placeholder, and say so.

## Per agent

- **Amp:** `tool_search` for `uidotsh_fetch`, then call it through `code_exec` (`import { uidotsh_fetch } from "ui-sh"`). The MCP server is stored per Amp account, with Bearer auth from the `UISH_TOKEN` secret. Serve the ideas page as a supervised service and give its portal URL. Questions go through `ask_user_choice`, one call per decision in the same response, each option a 'label: what it looks like' string. The image tool is `painter` (GPT Image 2.5, billed in Amp credits).
- **Claude Code:** the tool is `mcp__uidotsh__uidotsh_fetch`, loaded or deferred. Give the local URL. Questions go through `AskUserQuestion`. Without an image tool in the session, stop and say so.
