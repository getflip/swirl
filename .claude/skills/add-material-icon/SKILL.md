---
name: add-material-icon
description:
  Add a new Swirl icon from a Material Symbols icon. Takes a Material icon name
  (e.g. "podcasts", "beach_access"), downloads the Rounded SVG, converts it to
  the 16/24/28 Swirl icon files and generates the swirl-icon component. Use when
  asked to add an icon from Material, Material Symbols or Google Fonts icons to
  Swirl.
---

# Add a Material icon to Swirl

Input: a Material Symbols name in snake_case, as shown on
https://fonts.google.com/icons, optionally "filled".

**Never add an icon before the human has explicitly approved it in this
conversation.** Running unattended, with nobody to ask, means: report the
proposed icon and name, and stop.

## 1. Choose the Swirl name

- PascalCase of the Material name, `Filled` suffix for the filled variant.
  `beach_access` filled → `BeachAccessFilled`.
- It must not contain `16`, `24` or `28`; the component generator strips them.
- Check `packages/swirl-icons/icons/` for the name and for an existing icon of
  the same meaning under another name. If one exists, stop and tell the human.

## 2. Ask for permission

State:

- the Material icon, linked as
  `https://fonts.google.com/icons?selected=Material+Symbols+Rounded:<material_name>`
- the Swirl name and the tag `swirl-icon-<kebab-case-name>`
- that this adds three SVG files plus generated component, font and Dart files

Ask whether to add it, and whether the name is right. Wait for an explicit yes.
Anything else is a no: leave the repository untouched.

## 3. Add the icon

1. Write the SVG files:

   ```bash
   node .claude/skills/add-material-icon/scripts/material-icon.mjs <material_name> <SwirlName> [--filled]
   ```

   It writes `<SwirlName>16.svg`, `24.svg` and `28.svg` into
   `packages/swirl-icons/icons/` and never overwrites. Exit code 2: the icon
   does not exist, ask for the correct name. Exit code 3: the source SVG has
   unexpected content, report it and stop.

2. Follow steps 2–5 of "Add or update icons" in
   [packages/swirl-icons/README.md](../../../packages/swirl-icons/README.md):
   generate, rebuild, changeset, files to commit. Changeset rules are in the
   [root AGENTS.md](../../../AGENTS.md); summary: `Add <name> icon`.
3. Check `git status`: the new SVGs and component, the four regenerated
   `swirl-components` files and `packages/swirl-icons/dart/lib/`. Any other icon
   component changing means the generator misbehaved: stop and report.
4. Show the human the new 24 px SVG.

Commit only if the human asks for it.
