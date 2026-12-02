# AI guideline files

We use Claude Code and Cursor, with Codex as a fallback. The layout is shaped
around what Claude Code and Cursor read. The guidance itself should stay useful
to whatever tool picks it up.

Adapted from the guidelines in the Flip monorepo. When in doubt: ask a human.
LLMs are bad at judging agent instructions.

## Entry files

`AGENTS.md` holds the content, `CLAUDE.md` contains only `@AGENTS.md`. Claude
follows `@`, Cursor and Codex do not. Symlinks cause trouble on edit.

One pair per package root, for orientation and general instructions. The root
`AGENTS.md` lists every package and names its instruction file, so each pair is
discoverable from there.

## Docs

How-to knowledge for humans and agents alike lives in the Storybook docs
(`packages/swirl-components/src/docs/`) or a package `README.md`. Point to it
from the `AGENTS.md` where the work happens instead of copying it.

## Skills

Start with a doc, pointed to from the `AGENTS.md` where the work happens. Agents
follow a pointer reliably and find the doc when they edit nearby code. Nobody
loads a skill to check whether it needs updating.

Create a skill in `.claude/skills/<name>/SKILL.md` when

- the user asks for it
- docs-only turned out to be unreliable
- something is needed the docs cannot do: pre-approved tools, bundled scripts,
  running in a forked subagent, or a workflow the user starts explicitly.

The skill carries the workflow steps and points at docs for the how-to. Cursor
reads `.claude/skills/` as well, so no twin is needed. Codex does not (accepted
for now). Names must be unique across the repository.

## Rules

A rule is guidance attached to a kind of file and loaded automatically. Use one
only as a last resort: it attaches when a file is read, also on pure
investigation tasks, but is silent on write and shell commands.

Claude reads `.claude/rules/`, Cursor reads `.cursor/rules/`. Content lives in
the `.claude/rules/` file, the `.mdc` twin only points at it. Scope a rule to
the files it is genuinely about. `.gitignore` ignores `.claude/` except listed
paths, so un-ignore `.claude/rules/` with the first rule.

## Keep it where it applies

Guidance for one package lives in that package's `AGENTS.md`. Only genuinely
repo-wide guidance belongs in the root.

## Write for a linear reader

- No "see above", "as mentioned", "below". LLMs don't skim a file visually and
  don't stop reading what was loaded.
- Eloquence is bloat. Short sentences, no restating. Density beats grammar.
- Aim for short, focused files (ideally < 100 lines).

## When-to-read sits on the pointer

The pointer carries why the target is worth reading: a condition or what it
covers.

```md
Before adding or changing icons, read
[packages/swirl-icons/README.md](packages/swirl-icons/README.md).
```

Not a "Read this when…" line at the top of the target file. No `#anchor` on
links for agents.

## Keep it lean

- Never put the same guidance in two places. Use pointers. Keep only what the
  referenced file cannot state, and which file to go to.
- Never restate what the code already says: versions, directory listings,
  dependency lists, prop tables. They get outdated.
- Don't index skills in entry files. They are found on their own.
- A guideline earns its place only if it cannot be worked out from the code or
  the docs. Delete derivable content.
- Unsure whether something earns its place? Ask a human.

## Commands

Verify every command against the package's `package.json` scripts or the CI
workflow in `.github/workflows/` before documenting it; never infer it from a
sibling package. Say when something expected does not exist (e.g. no test
script). Don't list a command the agent cannot run by itself, or state that it
has to be passed to the user.

## Check if it works

To test whether a change has the desired effect, start a fresh agent with an
ordinary task and see what it does. For commands, score the first call, not the
recovery: the doc should prevent the mistake, not repair it. Give the agent no
hint it is being measured, and read its transcript rather than its summary.

Run it from a new session. A subagent inherits the instruction files loaded at
the parent's startup in their old form; files further down load in their current
form when the subagent first reads a file there.
