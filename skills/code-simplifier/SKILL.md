---
name: code-simplifier
description: "Simplifies recently changed code without changing its behaviour: less code, fewer comments, no residue of what was removed. Use after writing or changing code, before a commit or Ship, or when asked to simplify or clean up. Works on the current change unless told to look wider. Has a section per stack; Laravel (PHP and Blade) today."
---

# Code simplifier

Make the changed code shorter and plainer while it does exactly what it did. The suite passes before and after.

## Scope

The current change: the uncommitted diff plus files created for this task, or the commits not yet on the target branch when the work is already committed. Leave lines the change didn't touch alone, except where the change made them dead. Never touch a file the change didn't touch, so the result stays reviewable as one change.

## What to cut

- **Comments that say nothing the code doesn't.** A docblock that restates the name, narrates a class's purpose or explains the obvious goes. A comment stays only for a trap, a constraint or a version quirk a competent reader would otherwise break, and a docblock stays for types the language can't express.
- **Residue.** Anything that describes the past: 'was X', 'no longer', 'removed because', `// legacy`, commented-out code, compatibility shims nobody asked for, config and translation keys nothing reads, tests of behaviour that no longer exists.
- **Orphans the change created.** Imports, variables, functions, views, routes and translations the change left unused.
- **Speculation.** Options with one caller, abstractions with one use, error handling for cases that can't occur, defensive checks the types already guarantee.
- **Indirection.** A variable used once where the expression reads fine inline; a private function called once that only hides three lines.

## What to prefer, in every stack

- The framework's own helpers and conventions over hand-rolled equivalents.
- Early returns over nesting; a `match` or `switch` expression over long if/else chains or nested ternaries.
- Explicit types on parameters and returns.
- The project's existing components over raw markup.

## Laravel (PHP and Blade)

- Collections, `when()`, `firstOrCreate`, route model binding, form requests and policies over hand-rolled equivalents.
- Constructor property promotion. A docblock stays for array shapes, generics and `@property`.
- Blade components the project already has (its own namespace, Flux, whatever its guidelines name) over raw markup.
- Formatter: `vendor/bin/pint` on the changed files, by name: `vendor/bin/pint a.php b.php`.

## What not to do

- Change behaviour, public signatures, routes, config keys other code reads, or copy a reader sees.
- Trade clarity for fewer lines: no dense one-liners, no clever chains.
- Add anything: no new comments, docblocks, abstractions or tests beyond what a simplification needs.
- Spread the work over parallel subagents. One pass through the files keeps the result consistent.

## Finish

1. Run the stack's formatter on the changed files only, by name, never a whole-tree or dirty-files mode.
2. Run the tests that cover the changed files, then the suite.
3. Report per file what you cut, in one line each.
