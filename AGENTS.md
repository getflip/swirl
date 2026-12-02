# Project overview

Swirl is Flip's design system. Flip apps consume the published npm packages.
Before working in a package, investigation included, read the file named in
parentheses.

- `packages/swirl-components` (`AGENTS.md`): Stencil web components, their
  Storybook and the contribution docs
- `packages/swirl-components-angular`, `packages/swirl-components-react`:
  Wrappers generated from `swirl-components` at build time. Never edit them;
  change the component instead.
- `packages/swirl-tokens` (`README.md`): Design tokens. Exported from Figma into
  `figma-tokens.json`; never edit `tokens/` by hand.
- `packages/swirl-icons` (`README.md`): Icon set. Read the README before adding
  or changing icons; `yarn generate icons` skips the prompt.
- `packages/swirl-ai` (`README.md`): Builds the agent docs the MCP serves, from
  the `swirl-components` source and MDX
- `packages/swirl-mcp` (`README.md`): The Swirl MCP server. Has its own
  `package-lock.json` for its Docker image; dependency changes update both it
  and the root `yarn.lock`.
- `packages/bridge` (`README.md`): Messaging between embedded apps and the Flip
  App or Admin Console
- `packages/error-code-generator` (`README.md`): Error codes from OpenAPI specs
- `apps/swirl-docs` (`README.md`): Developer docs site (Next.js). Its tests need
  secrets that only CI has.

Bugs handed over from a Flip app are fixed here. Reproduce the consuming call
site in a spec before changing the component.

The Flip Swirl MCP serves published versions. In this repository, read the
component source instead.

**Working a ticket autonomously:** when running unattended (e.g. a Cursor Cloud
agent started from Linear), follow
[.claude/skills/autonomous-ticket-workflow/SKILL.md](.claude/skills/autonomous-ticket-workflow/SKILL.md).

# Commands

Yarn 4 workspaces with Turborepo. Do not use npm or pnpm at the root. Run these
from the repository root.

```bash
# Once per machine, if `yarn --version` is not 4.x (CI does the same)
corepack enable

yarn

# Required before any Stencil build or test on a fresh checkout
yarn build --filter=@getflip/swirl-tokens

# Stencil watch + Storybook on http://localhost:6006
yarn dev

# Format the files you changed — `yarn format` rewrites the whole repository
yarn prettier --write <files>
```

CI does not check formatting, but the review checklist requires it.

# Changesets

Every change to a published package needs exactly one changeset. The CLI is
interactive, so write `.changeset/<kebab-case-name>.md` by hand:

```md
---
"@getflip/swirl-components": minor
"@getflip/swirl-components-angular": minor
"@getflip/swirl-components-react": minor
---

Add optional heading prop to swirl-banner
```

- Component changes list these three packages; they are released together.
- `minor` for new optional props, events, values or icons, `patch` for fixes.
- Other packages use their own name, e.g. `"@getflip/swirl-icons"`,
  `"@getflip/swirl-mcp"`, `"swirl-docs"`.

Avoid breaking changes. What counts as breaking is defined in
[Update a Component](packages/swirl-components/src/docs/02-contributions/03-update-a-component.stories.mdx).
If a ticket needs one, stop and ask.

# Generated Dart files

Building icons or tokens (also part of `yarn dev`) rewrites the tracked Dart
output in `packages/swirl-icons/dart/lib/` and
`packages/swirl-tokens/dart/lib/`. Revert those files unless the change is about
icons or tokens.

# Pull requests

- Title: a short imperative sentence, e.g. "Add heading prop to banner".
- Fill in [the PR template](.github/pull_request_template.md).
- Reviewers use the checklist in
  [Merge & Publish](packages/swirl-components/src/docs/02-contributions/05-merge-and-publish.stories.mdx).

# Code comments

Do not comment what the code already says. A comment earns its place only when
it carries information the reader cannot get from the code itself.

# Documentation

When creating or modifying any instructions for agents (`AGENTS.md`,
`CLAUDE.md`, skills, rules), follow [the AI guidelines](docs/ai-guidelines.md).

Tell the user when a change contradicts the documentation. Update the
documentation when a change alters what it describes.
