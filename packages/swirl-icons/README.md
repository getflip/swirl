# Swirl Icons

This package contains the Swirl icon set in different formats. **To use the
icons as Web Components or Angular/React components, please use
@getflip/swirl-components.**

## Installation

```bash
yarn add @getflip/swirl-icons
# or
npm install @getflip/swirl-icons
```

## Usage

### Use as Web Fonts

You can find different (web) font formats in the `dist` directory. Corresponding
`.css`, `.less`, `.scss` and `.styl` files include the necessary styles to use
the icon fonts.

### Use SVG symbols

The `dist` directory includes a `swirl-icons.symbol.svg` file which defines all
icons as SVG symbols. The symbols can be used as follows:

```html
<svg viewBox="0 0 16 16">
  <use xlink:href="#swirl-icons-Add16" />
</svg>

<svg viewBox="0 0 24 24">
  <use xlink:href="#swirl-icons-Add24" />
</svg>

<svg viewBox="0 0 28 28">
  <use xlink:href="#swirl-icons-Add28" />
</svg>
```

### Use the separate SVG files

The `icons` directory includes all icons as separate files, which can be used
via the `img` tag.

```html
<img src="icons/Add16.svg" alt="" />
```

## Add or update icons

All icon deliverables are generated from the SVG files in
`packages/swirl-icons/icons`. To add, change or delete an icon, change those
files.

### Source and format

New icons are taken from [Material Symbols](https://fonts.google.com/icons) in
the **Rounded** style, weight 400, grade 0, optical size 24. Filled variants use
the filled version of the same icon and get a `Filled` suffix, e.g.
`BeachAccessFilled`.

**⚠️ Every icon comes in three sizes: 16, 24 and 28. Files are named in
PascalCase followed by the size, e.g. `AddPhoto16.svg`.**

Each file has a single color, `fill="black"`, and a viewBox matching its size:

```svg
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="…" fill="black"/>
</svg>
```

The 16 and 28 versions are the 24 version scaled to that viewBox. Material
Symbols SVGs use `viewBox="0 -960 960 960"`, so their paths have to be scaled
and shifted, not copied.

Claude Code and Cursor can do the conversion for you with the
`add-material-icon` skill.

### Steps

1. Add or change the SVG files in a new branch.
2. Generate the icon components, from `packages/swirl-components`:

   ```bash
   yarn generate icons
   yarn stencil:build
   ```

3. Rebuild the icon fonts and the Dart package, from the repository root:

   ```bash
   yarn build --filter=@getflip/swirl-icons
   ```

4. Add a changeset for `@getflip/swirl-icons`, `@getflip/swirl-components`,
   `@getflip/swirl-components-angular` and `@getflip/swirl-components-react`
   (`minor` for new icons).
5. Commit the SVG files and everything the steps regenerated:

   - `packages/swirl-components/src/components/swirl-icon/icons/swirl-icon-<name>.tsx`
   - `packages/swirl-components/icons.json`, `src/components.d.ts`,
     `vscode-data.json` and `custom-elements.manifest.json`
   - `packages/swirl-icons/dart/lib/` (fonts and `swirl_icons.dart`)

   Revert changes to `packages/swirl-tokens/dart/lib/` if a build touched them.
