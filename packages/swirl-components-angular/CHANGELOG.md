# @getflip/swirl-components-angular

## 0.549.2

### Patch Changes

- [#1889](https://github.com/getflip/swirl/pull/1889)
  [`e0976ddac`](https://github.com/getflip/swirl/commit/e0976ddacf76694b14d278fad6960ab065da99d0)
  Thanks [@brunosantos-flip](https://github.com/brunosantos-flip)! - Prevent
  keyboard reordering of swirl-tree-view-item when drag & drop is disabled

- Updated dependencies
  [[`e0976ddac`](https://github.com/getflip/swirl/commit/e0976ddacf76694b14d278fad6960ab065da99d0)]:
  - @getflip/swirl-components@0.549.2

## 0.549.1

### Patch Changes

- [#1884](https://github.com/getflip/swirl/pull/1884)
  [`5d491a285`](https://github.com/getflip/swirl/commit/5d491a28519d6c1318cda0470489ae7981355342)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Upgrade pdfjs-dist to 6.4.299 to
  fix security vulnerabilities. Apps that serve the PDF worker and wasm files
  themselves must deploy the new files from `dist/components/assets/pdfjs`.
- Updated dependencies
  [[`5d491a285`](https://github.com/getflip/swirl/commit/5d491a28519d6c1318cda0470489ae7981355342)]:
  - @getflip/swirl-components@0.549.1

## 0.549.0

### Minor Changes

- [#1882](https://github.com/getflip/swirl/pull/1882)
  [`9275fe0c9`](https://github.com/getflip/swirl/commit/9275fe0c937276f730335ad17c2724a8297dba96)
  Thanks [@brunosantos-flip](https://github.com/brunosantos-flip)! - Add
  disabled prop to swirl-toggle-group and swirl-toggle-button

### Patch Changes

- Updated dependencies
  [[`9275fe0c9`](https://github.com/getflip/swirl/commit/9275fe0c937276f730335ad17c2724a8297dba96)]:
  - @getflip/swirl-components@0.549.0

## 0.548.0

### Minor Changes

- [#1877](https://github.com/getflip/swirl/pull/1877)
  [`462c89865`](https://github.com/getflip/swirl/commit/462c89865b81f82832a9bfc9760dae61843987dc)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Add emphasis
  prop to swirl-data-cell to emphasize the label instead of the value

* [#1879](https://github.com/getflip/swirl/pull/1879)
  [`606f6411c`](https://github.com/getflip/swirl/commit/606f6411c924246b1abcee4d5d8c96dad8a2f50c)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add setFocus
  method to swirl-button

### Patch Changes

- Updated dependencies
  [[`462c89865`](https://github.com/getflip/swirl/commit/462c89865b81f82832a9bfc9760dae61843987dc),
  [`606f6411c`](https://github.com/getflip/swirl/commit/606f6411c924246b1abcee4d5d8c96dad8a2f50c)]:
  - @getflip/swirl-components@0.548.0

## 0.547.1

### Patch Changes

- [#1875](https://github.com/getflip/swirl/pull/1875)
  [`f1161c2c5`](https://github.com/getflip/swirl/commit/f1161c2c5228363bd436444a9ffb50aeaf6110c3)
  Thanks [@nunofaria11](https://github.com/nunofaria11)! - Fix swirl-tooltip
  content not being read out by screen readers for the element it wraps. Remove
  workarounds that point `swirlAriaDescribedby` at a copy of the tooltip text,
  or screen readers read it twice. Fix swirl-action-list-item losing its
  description when `swirlAriaDescribedby` changes after it loaded.
- Updated dependencies
  [[`f1161c2c5`](https://github.com/getflip/swirl/commit/f1161c2c5228363bd436444a9ffb50aeaf6110c3)]:
  - @getflip/swirl-components@0.547.1

## 0.547.0

### Minor Changes

- [#1873](https://github.com/getflip/swirl/pull/1873)
  [`9e23de25f`](https://github.com/getflip/swirl/commit/9e23de25fa814fefbedc5c95702729b2061e3e83)
  Thanks [@guimarquesp](https://github.com/guimarquesp)! - Replace the
  play-arrow, pause and stop icons with filled versions

### Patch Changes

- [#1872](https://github.com/getflip/swirl/pull/1872)
  [`86f887232`](https://github.com/getflip/swirl/commit/86f887232999edb544ec383d2d43a648d87a1566)
  Thanks [@lukasballier](https://github.com/lukasballier)! - Fix disabled
  critical menu item icon color to grey

* [#1871](https://github.com/getflip/swirl/pull/1871)
  [`8d1378598`](https://github.com/getflip/swirl/commit/8d13785985c220c38a9f536728f7526999d65241)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Apply swirl-visually-hidden
  styles before the component renders, so content inserted above it no longer
  makes scroll containers jump
* Updated dependencies
  [[`9e23de25f`](https://github.com/getflip/swirl/commit/9e23de25fa814fefbedc5c95702729b2061e3e83),
  [`86f887232`](https://github.com/getflip/swirl/commit/86f887232999edb544ec383d2d43a648d87a1566),
  [`8d1378598`](https://github.com/getflip/swirl/commit/8d13785985c220c38a9f536728f7526999d65241)]:
  - @getflip/swirl-components@0.547.0

## 0.546.0

### Minor Changes

- [#1869](https://github.com/getflip/swirl/pull/1869)
  [`4470f4564`](https://github.com/getflip/swirl/commit/4470f456432a02ddcbed9afc5f396e286def49c3)
  Thanks [@lukasballier](https://github.com/lukasballier)! - Add info color to
  swirl-text

### Patch Changes

- Updated dependencies
  [[`4470f4564`](https://github.com/getflip/swirl/commit/4470f456432a02ddcbed9afc5f396e286def49c3)]:
  - @getflip/swirl-components@0.546.0

## 0.545.1

### Patch Changes

- [#1867](https://github.com/getflip/swirl/pull/1867)
  [`d0c7139c7`](https://github.com/getflip/swirl/commit/d0c7139c70e7d676d2c3007ec0e584e030819438)
  Thanks [@nunofaria11](https://github.com/nunofaria11)! - Show a
  swirl-data-cell-stack CTA that is added or removed after the stack first
  renders

- Updated dependencies
  [[`d0c7139c7`](https://github.com/getflip/swirl/commit/d0c7139c70e7d676d2c3007ec0e584e030819438)]:
  - @getflip/swirl-components@0.545.1

## 0.545.0

### Minor Changes

- [#1866](https://github.com/getflip/swirl/pull/1866)
  [`cc00f2d8a`](https://github.com/getflip/swirl/commit/cc00f2d8abb23ec92eca58a528477a1b396b2974)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Show the thumbnailUrl of
  swirl-file-viewer as the video poster and add a poster prop to
  swirl-file-viewer-video

### Patch Changes

- Updated dependencies
  [[`cc00f2d8a`](https://github.com/getflip/swirl/commit/cc00f2d8abb23ec92eca58a528477a1b396b2974),
  [`adf39620e`](https://github.com/getflip/swirl/commit/adf39620e8aaddbeebc4481ec7ef0f32d2a110ef)]:
  - @getflip/swirl-components@0.545.0

## 0.544.0

### Patch Changes

- Updated dependencies
  [[`14cfeba11`](https://github.com/getflip/swirl/commit/14cfeba11487d887a2a1cca1785c4b684d9cb083)]:
  - @getflip/swirl-components@0.544.0

## 0.543.0

### Minor Changes

- [#1861](https://github.com/getflip/swirl/pull/1861)
  [`846ab5a1d`](https://github.com/getflip/swirl/commit/846ab5a1de3af233c65e1fbda6a4f402a69448b8)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add podcast
  icon

### Patch Changes

- Updated dependencies
  [[`846ab5a1d`](https://github.com/getflip/swirl/commit/846ab5a1de3af233c65e1fbda6a4f402a69448b8)]:
  - @getflip/swirl-components@0.543.0

## 0.542.0

### Minor Changes

- [#1859](https://github.com/getflip/swirl/pull/1859)
  [`51afeb339`](https://github.com/getflip/swirl/commit/51afeb339c097df4426dcb380927aa4445e5d154)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Add palette
  icon

### Patch Changes

- Updated dependencies []:
  - @getflip/swirl-components@0.542.0

## 0.541.0

### Minor Changes

- [#1855](https://github.com/getflip/swirl/pull/1855)
  [`133e8d986`](https://github.com/getflip/swirl/commit/133e8d9868c70d70ddd1b8c64388a4d611071b15)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add replay-10
  and forward-10 icons

### Patch Changes

- Updated dependencies
  [[`133e8d986`](https://github.com/getflip/swirl/commit/133e8d9868c70d70ddd1b8c64388a4d611071b15),
  [`bb61e0aa7`](https://github.com/getflip/swirl/commit/bb61e0aa70d2cd92f1cfeb675c427dbcfd77a58b)]:
  - @getflip/swirl-components@0.541.0

## 0.540.0

### Minor Changes

- [#1852](https://github.com/getflip/swirl/pull/1852)
  [`32b8a63da`](https://github.com/getflip/swirl/commit/32b8a63da89e342387792c39d8599e35d1ab7fc4)
  Thanks [@nunofaria11](https://github.com/nunofaria11)! - Add hub and
  folder-supervised icons

### Patch Changes

- Updated dependencies
  [[`98f5b53fd`](https://github.com/getflip/swirl/commit/98f5b53fdf7a581e5fc5e63f91718468e5a30163),
  [`32b8a63da`](https://github.com/getflip/swirl/commit/32b8a63da89e342387792c39d8599e35d1ab7fc4)]:
  - @getflip/swirl-components@0.540.0

## 0.539.0

### Patch Changes

- [#1846](https://github.com/getflip/swirl/pull/1846)
  [`cbd91620b`](https://github.com/getflip/swirl/commit/cbd91620b3fd7f39c7be04dccb9d1ab9e81deb7f)
  Thanks [@brunosantos-flip](https://github.com/brunosantos-flip)! - Keep empty
  multi-line inputs in swirl-form-control at their rows height instead of
  collapsing them to a single line
- Updated dependencies
  [[`caea8df81`](https://github.com/getflip/swirl/commit/caea8df8135fa8484775efa3a59950a03ffd3b30),
  [`cbd91620b`](https://github.com/getflip/swirl/commit/cbd91620b3fd7f39c7be04dccb9d1ab9e81deb7f)]:
  - @getflip/swirl-components@0.539.0

## 0.538.0

### Minor Changes

- [#1845](https://github.com/getflip/swirl/pull/1845)
  [`1e2467866`](https://github.com/getflip/swirl/commit/1e2467866d4cf7d03b6077008c6a576511a46ceb)
  Thanks [@brunosantos-flip](https://github.com/brunosantos-flip)! - Fix long
  sub menus of swirl-menu overflowing the viewport.

### Patch Changes

- Updated dependencies
  [[`5663a7c76`](https://github.com/getflip/swirl/commit/5663a7c76d81b7f559d836c418eea932d04383ae),
  [`78e0efabe`](https://github.com/getflip/swirl/commit/78e0efabee863fba0976244e060de3d65352add3),
  [`1e2467866`](https://github.com/getflip/swirl/commit/1e2467866d4cf7d03b6077008c6a576511a46ceb)]:
  - @getflip/swirl-components@0.538.0

## 0.537.0

### Minor Changes

- [#1841](https://github.com/getflip/swirl/pull/1841)
  [`0d03bdeb5`](https://github.com/getflip/swirl/commit/0d03bdeb599d7c6a984aa852e51bc0e5a913afe4)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix form controls remaining
  interactive when `swirl-form-control` is readonly.

  - swirl-select: add `readonly` prop. A readonly select does not open its
    options and its multi-select tags can't be removed.
  - swirl-autocomplete: add `readonly` prop. A readonly autocomplete doesn't
    accept input or show suggestions, and its multi-select tags can't be
    removed.
  - swirl-file-uploader: add `readonly` prop. A readonly file uploader doesn't
    open the file picker or accept dropped files.
  - swirl-form-control: readonly and disabled now also turn off editing of
    slotted contenteditable controls.

### Patch Changes

- Updated dependencies
  [[`0d03bdeb5`](https://github.com/getflip/swirl/commit/0d03bdeb599d7c6a984aa852e51bc0e5a913afe4)]:
  - @getflip/swirl-components@0.537.0

## 0.536.0

### Minor Changes

- [#1840](https://github.com/getflip/swirl/pull/1840)
  [`56cab5836`](https://github.com/getflip/swirl/commit/56cab583602615ea1bc46a33ed3b2970fb2ae417)
  Thanks [@brunosantos-flip](https://github.com/brunosantos-flip)! -
  swirl-tooltip: the `focus` trigger now only opens the tooltip on keyboard
  focus (`:focus-visible`). Focus caused by a mouse click, or moved by a script
  after a mouse interaction (e.g. a popover returning focus to its trigger on
  close), no longer opens it. Use `show()` to open the tooltip programmatically.

### Patch Changes

- [#1836](https://github.com/getflip/swirl/pull/1836)
  [`f5a35f769`](https://github.com/getflip/swirl/commit/f5a35f769ed2a62f63934284a026b0d92ecbed67)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Update
  dependencies

- Updated dependencies
  [[`f5a35f769`](https://github.com/getflip/swirl/commit/f5a35f769ed2a62f63934284a026b0d92ecbed67),
  [`56cab5836`](https://github.com/getflip/swirl/commit/56cab583602615ea1bc46a33ed3b2970fb2ae417)]:
  - @getflip/swirl-components@0.536.0

## 0.535.0

### Patch Changes

- Updated dependencies
  [[`3f839ba01`](https://github.com/getflip/swirl/commit/3f839ba010f3baacc04f522bba11d85308d0ce25)]:
  - @getflip/swirl-components@0.535.0

## 0.534.1

### Patch Changes

- Updated dependencies
  [[`f9dabc109`](https://github.com/getflip/swirl/commit/f9dabc10943c65d19fd803520b45e6e8372d2a38)]:
  - @getflip/swirl-components@0.534.1

## 0.534.0

### Minor Changes

- [#1824](https://github.com/getflip/swirl/pull/1824)
  [`61bd35040`](https://github.com/getflip/swirl/commit/61bd3504027d106f9f8eb3061d90e67f3c44fd4c)
  Thanks [@fabio-carvalho88](https://github.com/fabio-carvalho88)! -
  swirl-table: add opt-in row virtualization

### Patch Changes

- Updated dependencies
  [[`61bd35040`](https://github.com/getflip/swirl/commit/61bd3504027d106f9f8eb3061d90e67f3c44fd4c)]:
  - @getflip/swirl-components@0.534.0

## 0.533.0

### Patch Changes

- Updated dependencies
  [[`ea425cddc`](https://github.com/getflip/swirl/commit/ea425cddc10d67d9089a6ebec667c1f03c2eb061),
  [`7ad8729e6`](https://github.com/getflip/swirl/commit/7ad8729e6eb5aab0db54b63ac0a7c87e0aece309)]:
  - @getflip/swirl-components@0.533.0

## 0.532.1

### Patch Changes

- [#1825](https://github.com/getflip/swirl/pull/1825)
  [`622b884bf`](https://github.com/getflip/swirl/commit/622b884bff6769317e203f08fa209d86cfaf696b)
  Thanks [@nunofaria11](https://github.com/nunofaria11)! - Make `inputId`
  optional on `swirl-checkbox`, `swirl-radio` and `swirl-switch`; a unique id is
  generated when omitted
- Updated dependencies
  [[`622b884bf`](https://github.com/getflip/swirl/commit/622b884bff6769317e203f08fa209d86cfaf696b)]:
  - @getflip/swirl-components@0.532.1

## 0.532.0

### Minor Changes

- [#1821](https://github.com/getflip/swirl/pull/1821)
  [`96b02083c`](https://github.com/getflip/swirl/commit/96b02083c1a1015d2295cf21c73705c09d8c0e20)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Add optional
  heading prop to swirl-banner

### Patch Changes

- Updated dependencies
  [[`96b02083c`](https://github.com/getflip/swirl/commit/96b02083c1a1015d2295cf21c73705c09d8c0e20)]:
  - @getflip/swirl-components@0.532.0

## 0.531.3

### Patch Changes

- [#1817](https://github.com/getflip/swirl/pull/1817)
  [`0a62c415f`](https://github.com/getflip/swirl/commit/0a62c415feeceafd8345505e1d775d62925745b3)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - hideLabel prop
  in swirl-button works with slotted icons

- Updated dependencies
  [[`0a62c415f`](https://github.com/getflip/swirl/commit/0a62c415feeceafd8345505e1d775d62925745b3)]:
  - @getflip/swirl-components@0.531.3

## 0.531.2

### Patch Changes

- Updated dependencies
  [[`5c1f8f786`](https://github.com/getflip/swirl/commit/5c1f8f786ff743a60171e6d798530676feecd633),
  [`d34b52b20`](https://github.com/getflip/swirl/commit/d34b52b2013ff4e66c829dfe3b1288550e4e815f)]:
  - @getflip/swirl-components@0.531.2

## 0.531.1

### Patch Changes

- Updated dependencies
  [[`fc17982af`](https://github.com/getflip/swirl/commit/fc17982af2a35ac86c541068e7c2ddb72d656924)]:
  - @getflip/swirl-components@0.531.1

## 0.531.0

### Minor Changes

- [#1810](https://github.com/getflip/swirl/pull/1810)
  [`18ecfa895`](https://github.com/getflip/swirl/commit/18ecfa89510f9da2e7d84ebc105130bff112aac5)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Add security
  icons

### Patch Changes

- Updated dependencies
  [[`18ecfa895`](https://github.com/getflip/swirl/commit/18ecfa89510f9da2e7d84ebc105130bff112aac5)]:
  - @getflip/swirl-components@0.531.0

## 0.530.0

### Patch Changes

- Updated dependencies
  [[`b4befd67a`](https://github.com/getflip/swirl/commit/b4befd67a0362611a95875f21accd91ca60e6613),
  [`20e5e7d51`](https://github.com/getflip/swirl/commit/20e5e7d5137c32d2b4f6a9480c9528d70871fec4)]:
  - @getflip/swirl-components@0.530.0

## 0.529.0

### Minor Changes

- [#1790](https://github.com/getflip/swirl/pull/1790)
  [`627d06f18`](https://github.com/getflip/swirl/commit/627d06f181825ae0af5bf26c6c14455038a04e3f)
  Thanks [@danizep](https://github.com/danizep)! - Add `trigger` prop to
  swirl-popover-trigger (`click` | `hover` | `focus`, array or space-separated
  string) so popovers used as hover cards are keyboard accessible (WCAG 1.4.13).

  Deprecates `triggerOnClick` and `triggerOnHover`; `triggerOnHover="true"` now
  also opens the popover on keyboard focus.

### Patch Changes

- [#1806](https://github.com/getflip/swirl/pull/1806)
  [`dabcc0e33`](https://github.com/getflip/swirl/commit/dabcc0e334f584eea3bb7d494c20a99a14a6f158)
  Thanks [@danizep](https://github.com/danizep)! - Fix SwirlFileViewer video
  rendering: videos now fill the available stage and letterbox the picture, so
  extremely wide/short videos are no longer covered by the native controls bar,
  and tall videos no longer overflow their container.
- Updated dependencies
  [[`dabcc0e33`](https://github.com/getflip/swirl/commit/dabcc0e334f584eea3bb7d494c20a99a14a6f158),
  [`627d06f18`](https://github.com/getflip/swirl/commit/627d06f181825ae0af5bf26c6c14455038a04e3f)]:
  - @getflip/swirl-components@0.529.0

## 0.528.0

### Minor Changes

- [#1803](https://github.com/getflip/swirl/pull/1803)
  [`eb2565ed5`](https://github.com/getflip/swirl/commit/eb2565ed59d5b8a48572efb3c74b198c9478d771)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add tab-move
  icon

### Patch Changes

- [#1792](https://github.com/getflip/swirl/pull/1792)
  [`c15d42b97`](https://github.com/getflip/swirl/commit/c15d42b97633385cf13c010371143a2381f4df7e)
  Thanks [@marcomFlip](https://github.com/marcomFlip)! - Fix the label of an
  `inline` `swirl-form-control` rendering on top of the input

* [#1802](https://github.com/getflip/swirl/pull/1802)
  [`64ae61352`](https://github.com/getflip/swirl/commit/64ae6135264a82d4bac71b46d81e20701ac96bf1)
  Thanks [@fabio-carvalho88](https://github.com/fabio-carvalho88)! -
  `swirl-modal` no longer moves focus back to `input[autofocus]` if focus
  already moved elsewhere inside the modal

* Updated dependencies
  [[`c15d42b97`](https://github.com/getflip/swirl/commit/c15d42b97633385cf13c010371143a2381f4df7e),
  [`64ae61352`](https://github.com/getflip/swirl/commit/64ae6135264a82d4bac71b46d81e20701ac96bf1),
  [`eb2565ed5`](https://github.com/getflip/swirl/commit/eb2565ed59d5b8a48572efb3c74b198c9478d771),
  [`bcbb4db2c`](https://github.com/getflip/swirl/commit/bcbb4db2c848f98f32357fcb040d624c3d5f6461)]:
  - @getflip/swirl-components@0.528.0

## 0.527.0

### Patch Changes

- Updated dependencies
  [[`19cc25ba8`](https://github.com/getflip/swirl/commit/19cc25ba8a30bca9167d31675d29f4ee12510d80)]:
  - @getflip/swirl-components@0.527.0

## 0.526.0

### Minor Changes

- [#1793](https://github.com/getflip/swirl/pull/1793)
  [`26459e5f0`](https://github.com/getflip/swirl/commit/26459e5f0995f3f15616af231bfe19a5fc05add7)
  Thanks [@danizep](https://github.com/danizep)! - Enhance centered avatar group
  layout with 4-avatar arrangement and improved symmetry

* [#1795](https://github.com/getflip/swirl/pull/1795)
  [`91d6e2723`](https://github.com/getflip/swirl/commit/91d6e2723ad75b5176b6c5a97f029d1148936572)
  Thanks [@danizep](https://github.com/danizep)! - Add `disableBackdropClose`
  prop to swirl-modal

### Patch Changes

- Updated dependencies
  [[`26459e5f0`](https://github.com/getflip/swirl/commit/26459e5f0995f3f15616af231bfe19a5fc05add7),
  [`91d6e2723`](https://github.com/getflip/swirl/commit/91d6e2723ad75b5176b6c5a97f029d1148936572)]:
  - @getflip/swirl-components@0.526.0

## 0.525.0

### Patch Changes

- Updated dependencies
  [[`9c09ee48b`](https://github.com/getflip/swirl/commit/9c09ee48bae3dafa52f37f47223e6eff7c491fb1)]:
  - @getflip/swirl-components@0.525.0

## 0.524.0

### Minor Changes

- [#1788](https://github.com/getflip/swirl/pull/1788)
  [`722d82fcd`](https://github.com/getflip/swirl/commit/722d82fcd2e9e2a69dce698934b182bc3e40de4c)
  Thanks [@danizep](https://github.com/danizep)! - Add translucent variant to
  swirl-dialog

* [#1789](https://github.com/getflip/swirl/pull/1789)
  [`2d032d6bc`](https://github.com/getflip/swirl/commit/2d032d6bc831e5b248e82866448a853104b44c07)
  Thanks [@danizep](https://github.com/danizep)! - Add a "centered" layout to
  SwirlAvatarGroup: a symmetric fan of up to 5 avatars scaled down from a
  full-size centered avatar.

- [#1784](https://github.com/getflip/swirl/pull/1784)
  [`b1ce63794`](https://github.com/getflip/swirl/commit/b1ce6379457933881ee854272cac1ec6ac24d16d)
  Thanks [@lukasballier](https://github.com/lukasballier)! - Add volume-off icon
  to Swirl components

### Patch Changes

- Updated dependencies
  [[`722d82fcd`](https://github.com/getflip/swirl/commit/722d82fcd2e9e2a69dce698934b182bc3e40de4c),
  [`a7a24feee`](https://github.com/getflip/swirl/commit/a7a24feee2f0d064e9ce3a77bf1a313e9acd5a90),
  [`2d032d6bc`](https://github.com/getflip/swirl/commit/2d032d6bc831e5b248e82866448a853104b44c07),
  [`b1ce63794`](https://github.com/getflip/swirl/commit/b1ce6379457933881ee854272cac1ec6ac24d16d),
  [`49944fdb1`](https://github.com/getflip/swirl/commit/49944fdb18b1d24e4f57d1b2f98e375bf94e599e)]:
  - @getflip/swirl-components@0.524.0

## 0.523.1

### Patch Changes

- Updated dependencies
  [[`2727af675`](https://github.com/getflip/swirl/commit/2727af6751193599dc8800f0e091b6383c1588e9)]:
  - @getflip/swirl-components@0.523.1

## 0.523.0

### Patch Changes

- Updated dependencies
  [[`fc4eb722c`](https://github.com/getflip/swirl/commit/fc4eb722ca54ee3a87b2ccca2ddef16a108e4dc0)]:
  - @getflip/swirl-components@0.523.0

## 0.522.0

### Minor Changes

- [#1778](https://github.com/getflip/swirl/pull/1778)
  [`e345fc1f8`](https://github.com/getflip/swirl/commit/e345fc1f8466da44841e8961dfdf76a9f6412de6)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Added new
  Front Hand Icon

### Patch Changes

- Updated dependencies
  [[`e345fc1f8`](https://github.com/getflip/swirl/commit/e345fc1f8466da44841e8961dfdf76a9f6412de6)]:
  - @getflip/swirl-components@0.522.0

## 0.521.0

### Patch Changes

- Updated dependencies
  [[`649df9a7a`](https://github.com/getflip/swirl/commit/649df9a7a27a843b9c460f3a037381d8ee4429d5)]:
  - @getflip/swirl-components@0.521.0

## 0.520.0

### Patch Changes

- Updated dependencies
  [[`3e416a58e`](https://github.com/getflip/swirl/commit/3e416a58e6895b904d4d4cf0dbc120f079a3f176)]:
  - @getflip/swirl-components@0.520.0

## 0.519.0

### Patch Changes

- Updated dependencies
  [[`6edc257b3`](https://github.com/getflip/swirl/commit/6edc257b3399279b8fde14aafbcca0ed701ac494),
  [`cfe1b9fd7`](https://github.com/getflip/swirl/commit/cfe1b9fd74e48ea33e63f2745def987a1dd1e84f)]:
  - @getflip/swirl-components@0.519.0

## 0.518.0

### Patch Changes

- Updated dependencies
  [[`8c19d7d96`](https://github.com/getflip/swirl/commit/8c19d7d9617f079b260ec0f3802782603ce9b6f9)]:
  - @getflip/swirl-components@0.518.0

## 0.517.1

### Patch Changes

- Updated dependencies
  [[`309b88f5f`](https://github.com/getflip/swirl/commit/309b88f5f2837c93d46745ab5a527ca6898a4470)]:
  - @getflip/swirl-components@0.517.1

## 0.517.0

### Patch Changes

- Updated dependencies
  [[`a477973a0`](https://github.com/getflip/swirl/commit/a477973a0d2769040da1db052505bb2edb51d3fb)]:
  - @getflip/swirl-components@0.517.0

## 0.516.0

### Minor Changes

- [#1750](https://github.com/getflip/swirl/pull/1750)
  [`56ec55e61`](https://github.com/getflip/swirl/commit/56ec55e6134ad433bc8b194ff599802b01e373e6)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Fix Drawer
  backdrop fade-out

* [#1757](https://github.com/getflip/swirl/pull/1757)
  [`991e37909`](https://github.com/getflip/swirl/commit/991e37909590a077d71a3f9ed32b40e3a1bc3e94)
  Thanks [@danizep](https://github.com/danizep)! - Update SwirlTreeView to
  support custom expand/collapse icons, remove drag handle and add grouping line
  on nested items

- [#1751](https://github.com/getflip/swirl/pull/1751)
  [`7321d3b0b`](https://github.com/getflip/swirl/commit/7321d3b0b918212b49b4acd5668aa56653fe7a92)
  Thanks [@fabio-carvalho88](https://github.com/fabio-carvalho88)! - Add
  min-width to swirl-button for improved layout consistency

### Patch Changes

- Updated dependencies
  [[`56ec55e61`](https://github.com/getflip/swirl/commit/56ec55e6134ad433bc8b194ff599802b01e373e6),
  [`991e37909`](https://github.com/getflip/swirl/commit/991e37909590a077d71a3f9ed32b40e3a1bc3e94),
  [`7321d3b0b`](https://github.com/getflip/swirl/commit/7321d3b0b918212b49b4acd5668aa56653fe7a92),
  [`cf4592931`](https://github.com/getflip/swirl/commit/cf4592931eb2128cdff29979c39d78709ddd6618),
  [`c3907322d`](https://github.com/getflip/swirl/commit/c3907322d490be6c15d98c6cab0ee3f75ec47ef9)]:
  - @getflip/swirl-components@0.516.0

## 0.515.0

### Minor Changes

- [#1747](https://github.com/getflip/swirl/pull/1747)
  [`72888f987`](https://github.com/getflip/swirl/commit/72888f9876b524096a00010ae52c582e8ba92708)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Add backdrop
  toggle to swirl modal

### Patch Changes

- Updated dependencies
  [[`72888f987`](https://github.com/getflip/swirl/commit/72888f9876b524096a00010ae52c582e8ba92708)]:
  - @getflip/swirl-components@0.515.0

## 0.514.1

### Patch Changes

- [#1746](https://github.com/getflip/swirl/pull/1746)
  [`82029004c`](https://github.com/getflip/swirl/commit/82029004ce20906b6c225d0b2ae4d0f5d15db587)
  Thanks [@lukasballier](https://github.com/lukasballier)! - Improve toggle
  filter contrast by removing the default SwirlToggleButton background and
  adding a raised surface background for the translucent SwirlToggleGroup
  variant.

- Updated dependencies
  [[`82029004c`](https://github.com/getflip/swirl/commit/82029004ce20906b6c225d0b2ae4d0f5d15db587)]:
  - @getflip/swirl-components@0.514.1

## 0.514.0

### Minor Changes

- [#1744](https://github.com/getflip/swirl/pull/1744)
  [`1bef57e80`](https://github.com/getflip/swirl/commit/1bef57e8078345792ab08cb9a1dd3be6620f78a5)
  Thanks [@danizep](https://github.com/danizep)! - Add select and select-edit
  icons to Swirl components

### Patch Changes

- Updated dependencies
  [[`1bef57e80`](https://github.com/getflip/swirl/commit/1bef57e8078345792ab08cb9a1dd3be6620f78a5)]:
  - @getflip/swirl-components@0.514.0

## 0.513.0

### Patch Changes

- Updated dependencies
  [[`7d01b0607`](https://github.com/getflip/swirl/commit/7d01b06070ed45bc9761b01604b90ef09e9899bd)]:
  - @getflip/swirl-components@0.513.0

## 0.512.0

### Patch Changes

- Updated dependencies
  [[`8cc0c2838`](https://github.com/getflip/swirl/commit/8cc0c283804122878383e785e6da8f87eb9245bc)]:
  - @getflip/swirl-components@0.512.0

## 0.511.0

### Patch Changes

- Updated dependencies
  [[`6acef0b19`](https://github.com/getflip/swirl/commit/6acef0b19038c2c02a167c0f8f050bc85791cb1f)]:
  - @getflip/swirl-components@0.511.0

## 0.510.0

### Patch Changes

- Updated dependencies
  [[`6149aa311`](https://github.com/getflip/swirl/commit/6149aa311e1d9062a3daa1f33ea89a2a1acd9e09)]:
  - @getflip/swirl-components@0.510.0

## 0.509.0

### Patch Changes

- Updated dependencies
  [[`b5b68321a`](https://github.com/getflip/swirl/commit/b5b68321a54a763de226d9f874e1233f206ef6b1)]:
  - @getflip/swirl-components@0.509.0

## 0.508.0

### Minor Changes

- [#1727](https://github.com/getflip/swirl/pull/1727)
  [`dcad8a48b`](https://github.com/getflip/swirl/commit/dcad8a48bfa42566ffc010d90ead2872ffee9715)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Added
  trailing content slot to Swirl-Chip

### Patch Changes

- Updated dependencies
  [[`dcad8a48b`](https://github.com/getflip/swirl/commit/dcad8a48bfa42566ffc010d90ead2872ffee9715)]:
  - @getflip/swirl-components@0.508.0

## 0.507.0

### Patch Changes

- Updated dependencies
  [[`d0092ca2f`](https://github.com/getflip/swirl/commit/d0092ca2f4d7363c5e5f1d1637f520b9e2cb0b9f)]:
  - @getflip/swirl-components@0.507.0

## 0.506.0

### Patch Changes

- Updated dependencies
  [[`6750f0d5c`](https://github.com/getflip/swirl/commit/6750f0d5cc73810edc25c27e1483b2ba2df379a5),
  [`33fcd52a8`](https://github.com/getflip/swirl/commit/33fcd52a89499ed1a4dab335783b0b7ad768a08a)]:
  - @getflip/swirl-components@0.506.0

## 0.505.0

### Patch Changes

- Updated dependencies
  [[`206be7098`](https://github.com/getflip/swirl/commit/206be7098fd6104bf4729eb0d0652ff1eb3ed147)]:
  - @getflip/swirl-components@0.505.0

## 0.504.0

### Patch Changes

- Updated dependencies
  [[`984b9c304`](https://github.com/getflip/swirl/commit/984b9c30435a55d371518e5f51c5c1e9629a0e98),
  [`ed983265a`](https://github.com/getflip/swirl/commit/ed983265afe3eb276c4bae40e0fde8c94e0b7390)]:
  - @getflip/swirl-components@0.504.0

## 0.503.0

### Patch Changes

- Updated dependencies
  [[`467c03557`](https://github.com/getflip/swirl/commit/467c0355783590145fcc177d1c16501f01010934)]:
  - @getflip/swirl-components@0.503.0

## 0.502.1

### Patch Changes

- Updated dependencies
  [[`81c20caa4`](https://github.com/getflip/swirl/commit/81c20caa40111429a509049184455b8d6e9c9940)]:
  - @getflip/swirl-components@0.502.1

## 0.502.0

### Patch Changes

- [#1709](https://github.com/getflip/swirl/pull/1709)
  [`614d45ca1`](https://github.com/getflip/swirl/commit/614d45ca1a3f128da8d62aad4d009e7e0f84ef31)
  Thanks [@danizep](https://github.com/danizep)! - Rename `remove` event to
  `removeThumbnail` to avoid conflicts with native `HTMLElement.remove` function
- Updated dependencies
  [[`614d45ca1`](https://github.com/getflip/swirl/commit/614d45ca1a3f128da8d62aad4d009e7e0f84ef31),
  [`5e8eb1fb6`](https://github.com/getflip/swirl/commit/5e8eb1fb6952bcb5dfe364833915524c08dbee60)]:
  - @getflip/swirl-components@0.502.0

## 0.501.0

### Minor Changes

- [#1705](https://github.com/getflip/swirl/pull/1705)
  [`6543e8f90`](https://github.com/getflip/swirl/commit/6543e8f9022734b398f8122f729cf89db034e89c)
  Thanks [@gliwka](https://github.com/gliwka)! - Add qr-code-scanner symbol

### Patch Changes

- Updated dependencies
  [[`6543e8f90`](https://github.com/getflip/swirl/commit/6543e8f9022734b398f8122f729cf89db034e89c)]:
  - @getflip/swirl-components@0.501.0

## 0.500.0

### Minor Changes

- [#1702](https://github.com/getflip/swirl/pull/1702)
  [`47d1ac222`](https://github.com/getflip/swirl/commit/47d1ac222c0ba7ea0024810a2a1c36b8fb5a53cc)
  Thanks [@danizep](https://github.com/danizep)! - Add api icon

### Patch Changes

- Updated dependencies
  [[`47d1ac222`](https://github.com/getflip/swirl/commit/47d1ac222c0ba7ea0024810a2a1c36b8fb5a53cc)]:
  - @getflip/swirl-components@0.500.0

## 0.499.0

### Patch Changes

- Updated dependencies
  [[`d2c98133a`](https://github.com/getflip/swirl/commit/d2c98133a21ee44ab246dfbf8e5d34fc68d8b804)]:
  - @getflip/swirl-components@0.499.0

## 0.498.1

### Patch Changes

- Updated dependencies
  [[`82dd369f0`](https://github.com/getflip/swirl/commit/82dd369f020dc7ef1e88e5cf7343b4956c784c40),
  [`05ada3a81`](https://github.com/getflip/swirl/commit/05ada3a81e5fd50b24e625114471ca926f83b29d)]:
  - @getflip/swirl-components@0.498.1

## 0.498.0

### Minor Changes

- [#1694](https://github.com/getflip/swirl/pull/1694)
  [`c2b94a4ea`](https://github.com/getflip/swirl/commit/c2b94a4ea87b2725ef20c7862205e71c5610e56a)
  Thanks [@danizep](https://github.com/danizep)! - Extend
  SwirlTreeNavigationItem with custom icon and external link icon hover/focused
  interaction

### Patch Changes

- Updated dependencies
  [[`c2b94a4ea`](https://github.com/getflip/swirl/commit/c2b94a4ea87b2725ef20c7862205e71c5610e56a)]:
  - @getflip/swirl-components@0.498.0

## 0.497.0

### Minor Changes

- [#1692](https://github.com/getflip/swirl/pull/1692)
  [`cec0c9288`](https://github.com/getflip/swirl/commit/cec0c928885665435c790ec24ff437b7a184230f)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Add
  rocket-launch icon

### Patch Changes

- Updated dependencies
  [[`cec0c9288`](https://github.com/getflip/swirl/commit/cec0c928885665435c790ec24ff437b7a184230f)]:
  - @getflip/swirl-components@0.497.0

## 0.496.0

### Patch Changes

- Updated dependencies
  [[`fdc29f0a5`](https://github.com/getflip/swirl/commit/fdc29f0a5d042eb9573e5ac57c97e7eb908205b2)]:
  - @getflip/swirl-components@0.496.0

## 0.495.0

### Patch Changes

- Updated dependencies
  [[`77a1007e2`](https://github.com/getflip/swirl/commit/77a1007e2e03d9e39a594edd81350a45d17beb02)]:
  - @getflip/swirl-components@0.495.0

## 0.494.0

### Minor Changes

- [#1680](https://github.com/getflip/swirl/pull/1680)
  [`a786d57d2`](https://github.com/getflip/swirl/commit/a786d57d2aac011e2c24c0f792d1a9ddeb4efaee)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Added fixed
  aspect ratio prop to date picker

### Patch Changes

- Updated dependencies
  [[`a786d57d2`](https://github.com/getflip/swirl/commit/a786d57d2aac011e2c24c0f792d1a9ddeb4efaee)]:
  - @getflip/swirl-components@0.494.0

## 0.493.2

### Patch Changes

- Updated dependencies
  [[`ded31dde4`](https://github.com/getflip/swirl/commit/ded31dde46f5089eeea7dd9fac5677bc54e441dc)]:
  - @getflip/swirl-components@0.493.2

## 0.493.1

### Patch Changes

- Updated dependencies
  [[`77e6a60ae`](https://github.com/getflip/swirl/commit/77e6a60aeef36973ad7b1b8d439bf56d1d9b199e)]:
  - @getflip/swirl-components@0.493.1

## 0.493.0

### Minor Changes

- [#1676](https://github.com/getflip/swirl/pull/1676)
  [`1135ab61d`](https://github.com/getflip/swirl/commit/1135ab61db7af28ca3c769390023f56fb42b3387)
  Thanks [@danizep](https://github.com/danizep)! - Add support small button

### Patch Changes

- Updated dependencies
  [[`1135ab61d`](https://github.com/getflip/swirl/commit/1135ab61db7af28ca3c769390023f56fb42b3387)]:
  - @getflip/swirl-components@0.493.0

## 0.492.1

### Patch Changes

- Updated dependencies []:
  - @getflip/swirl-components@0.492.1

## 0.492.0

### Patch Changes

- Updated dependencies
  [[`09fb91f2c`](https://github.com/getflip/swirl/commit/09fb91f2c04e77a17cea2e8b9ab9190e878c3ead)]:
  - @getflip/swirl-components@0.492.0

## 0.491.0

### Patch Changes

- Updated dependencies
  [[`b1ff7e0d2`](https://github.com/getflip/swirl/commit/b1ff7e0d24eb1cad0c8bf1789eecf5785a65ecf1),
  [`ef0f20b08`](https://github.com/getflip/swirl/commit/ef0f20b08c6b2de46d64fe42895b0b0c81032e4a)]:
  - @getflip/swirl-components@0.491.0

## 0.490.0

### Patch Changes

- Updated dependencies
  [[`50854ea82`](https://github.com/getflip/swirl/commit/50854ea825d4be123e415feadf77c0df634887a1)]:
  - @getflip/swirl-components@0.490.0

## 0.489.0

### Patch Changes

- Updated dependencies
  [[`2971f5b14`](https://github.com/getflip/swirl/commit/2971f5b14fe66a0b6ebc0d9109573cd75c889a52)]:
  - @getflip/swirl-components@0.489.0

## 0.488.0

### Minor Changes

- [#1653](https://github.com/getflip/swirl/pull/1653)
  [`f83e75068`](https://github.com/getflip/swirl/commit/f83e75068c6179ad66e7e1f4ed7e1d7389d0405a)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Add xs size to
  swirl-progress-indicator

### Patch Changes

- Updated dependencies
  [[`f83e75068`](https://github.com/getflip/swirl/commit/f83e75068c6179ad66e7e1f4ed7e1d7389d0405a)]:
  - @getflip/swirl-components@0.488.0

## 0.487.0

### Minor Changes

- [#1629](https://github.com/getflip/swirl/pull/1629)
  [`04d6e1e59`](https://github.com/getflip/swirl/commit/04d6e1e598e9e2124b6f59917b44521348c8aade)
  Thanks [@fabio-carvalho88](https://github.com/fabio-carvalho88)! - Make sure
  form controls inside data cells use the correct background color

### Patch Changes

- Updated dependencies
  [[`04d6e1e59`](https://github.com/getflip/swirl/commit/04d6e1e598e9e2124b6f59917b44521348c8aade)]:
  - @getflip/swirl-components@0.487.0

## 0.486.0

### Patch Changes

- Updated dependencies
  [[`e8d47c3f4`](https://github.com/getflip/swirl/commit/e8d47c3f4e21cea7b820898a2a690109849ebb50)]:
  - @getflip/swirl-components@0.486.0

## 0.485.2

### Patch Changes

- [#1644](https://github.com/getflip/swirl/pull/1644)
  [`5d49a9dd5`](https://github.com/getflip/swirl/commit/5d49a9dd5515dfa2b68a0164a0d4135d6a679af8)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Remove
  hover/pressed effect from swirl-chip remove button

- Updated dependencies
  [[`325acc1fd`](https://github.com/getflip/swirl/commit/325acc1fda2253359a93703c6e7b878256c701cb),
  [`5d49a9dd5`](https://github.com/getflip/swirl/commit/5d49a9dd5515dfa2b68a0164a0d4135d6a679af8)]:
  - @getflip/swirl-components@0.485.2

## 0.485.1

### Patch Changes

- Updated dependencies
  [[`ee6f2f372`](https://github.com/getflip/swirl/commit/ee6f2f37237cd9b28736b54cd7faddc51e98b31d)]:
  - @getflip/swirl-components@0.485.1

## 0.485.0

### Minor Changes

- [#1638](https://github.com/getflip/swirl/pull/1638)
  [`d488a66ea`](https://github.com/getflip/swirl/commit/d488a66eaabe748e6c114dd9c83dd56ce186ab42)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Add
  sidebarWidth property to swirl-app-layout

### Patch Changes

- Updated dependencies
  [[`d488a66ea`](https://github.com/getflip/swirl/commit/d488a66eaabe748e6c114dd9c83dd56ce186ab42)]:
  - @getflip/swirl-components@0.485.0

## 0.484.0

### Minor Changes

- [#1614](https://github.com/getflip/swirl/pull/1614)
  [`2602033cf`](https://github.com/getflip/swirl/commit/2602033cff1dc5bfe93032d92f77991252bb46a0)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Revamp
  swirl-thumbnail component

### Patch Changes

- [#1614](https://github.com/getflip/swirl/pull/1614)
  [`2602033cf`](https://github.com/getflip/swirl/commit/2602033cff1dc5bfe93032d92f77991252bb46a0)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Fix
  `swirl-popover` closing immediately after opening in iOS

- Updated dependencies
  [[`2602033cf`](https://github.com/getflip/swirl/commit/2602033cff1dc5bfe93032d92f77991252bb46a0),
  [`2602033cf`](https://github.com/getflip/swirl/commit/2602033cff1dc5bfe93032d92f77991252bb46a0),
  [`2602033cf`](https://github.com/getflip/swirl/commit/2602033cff1dc5bfe93032d92f77991252bb46a0),
  [`2602033cf`](https://github.com/getflip/swirl/commit/2602033cff1dc5bfe93032d92f77991252bb46a0)]:
  - @getflip/swirl-components@0.484.0

## 0.483.0

### Minor Changes

- [#1634](https://github.com/getflip/swirl/pull/1634)
  [`42274eb7b`](https://github.com/getflip/swirl/commit/42274eb7b0aa7f920418719ee75fd89e3ff9e7bb)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Add `success`
  intent to swirl-badge

### Patch Changes

- Updated dependencies
  [[`3d3a5078c`](https://github.com/getflip/swirl/commit/3d3a5078c9e4b283ed04f27ef1f98d72ca405527),
  [`42274eb7b`](https://github.com/getflip/swirl/commit/42274eb7b0aa7f920418719ee75fd89e3ff9e7bb),
  [`075794368`](https://github.com/getflip/swirl/commit/075794368fd96e147446d8f85b643e3fbf8caa5a)]:
  - @getflip/swirl-components@0.483.0

## 0.482.2

### Patch Changes

- [#1627](https://github.com/getflip/swirl/pull/1627)
  [`9df2dc447`](https://github.com/getflip/swirl/commit/9df2dc447aa406eff5a24fc5787af3153213d151)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Improve
  swirl-tooltip positioning

- Updated dependencies
  [[`9df2dc447`](https://github.com/getflip/swirl/commit/9df2dc447aa406eff5a24fc5787af3153213d151)]:
  - @getflip/swirl-components@0.482.2

## 0.482.1

### Patch Changes

- [#1625](https://github.com/getflip/swirl/pull/1625)
  [`096054680`](https://github.com/getflip/swirl/commit/09605468070ef73b090a1a9dc3526941a028f06c)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Fix incorrect
  tooltip positions

- Updated dependencies
  [[`096054680`](https://github.com/getflip/swirl/commit/09605468070ef73b090a1a9dc3526941a028f06c)]:
  - @getflip/swirl-components@0.482.1

## 0.482.0

### Minor Changes

- [#1623](https://github.com/getflip/swirl/pull/1623)
  [`2407478e9`](https://github.com/getflip/swirl/commit/2407478e91018b77e11e5c9ce74338908cdfd6e4)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Fix data cell
  spacing with empty slots

### Patch Changes

- Updated dependencies
  [[`2407478e9`](https://github.com/getflip/swirl/commit/2407478e91018b77e11e5c9ce74338908cdfd6e4)]:
  - @getflip/swirl-components@0.482.0

## 0.481.0

### Patch Changes

- Updated dependencies
  [[`ebf49f0ab`](https://github.com/getflip/swirl/commit/ebf49f0abbcc1df0dfb4398ad4b55536c4cc1ca6),
  [`ebf49f0ab`](https://github.com/getflip/swirl/commit/ebf49f0abbcc1df0dfb4398ad4b55536c4cc1ca6)]:
  - @getflip/swirl-components@0.481.0

## 0.480.0

### Minor Changes

- [#1621](https://github.com/getflip/swirl/pull/1621)
  [`ba93fcfd6`](https://github.com/getflip/swirl/commit/ba93fcfd6dbbd1c3073d8bb6c851808f97cfe996)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Fix text
  input jumping when auto growing

### Patch Changes

- Updated dependencies
  [[`ba93fcfd6`](https://github.com/getflip/swirl/commit/ba93fcfd6dbbd1c3073d8bb6c851808f97cfe996),
  [`1332c3411`](https://github.com/getflip/swirl/commit/1332c34114f4613b862ef696e950cfdc8b1e5735)]:
  - @getflip/swirl-components@0.480.0

## 0.479.0

### Minor Changes

- [#1611](https://github.com/getflip/swirl/pull/1611)
  [`cf725235d`](https://github.com/getflip/swirl/commit/cf725235d460e242597f53efdf1e04accf3088d0)
  Thanks [@fabio-carvalho88](https://github.com/fabio-carvalho88)! - Fix
  swirl-dialog title and long button labels

* [#1613](https://github.com/getflip/swirl/pull/1613)
  [`f410f48a6`](https://github.com/getflip/swirl/commit/f410f48a6b16379f2ebd6781031da16bbe1544f0)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Add
  `enableFlip` to swirl-tooltip

### Patch Changes

- Updated dependencies
  [[`cf725235d`](https://github.com/getflip/swirl/commit/cf725235d460e242597f53efdf1e04accf3088d0),
  [`f410f48a6`](https://github.com/getflip/swirl/commit/f410f48a6b16379f2ebd6781031da16bbe1544f0)]:
  - @getflip/swirl-components@0.479.0

## 0.478.0

### Minor Changes

- [#1608](https://github.com/getflip/swirl/pull/1608)
  [`2a1859e45`](https://github.com/getflip/swirl/commit/2a1859e45420338e41d253e3d65689ac84c7c1b2)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Add
  trailingIcon to swirl-chip

### Patch Changes

- Updated dependencies
  [[`2a1859e45`](https://github.com/getflip/swirl/commit/2a1859e45420338e41d253e3d65689ac84c7c1b2)]:
  - @getflip/swirl-components@0.478.0

## 0.477.0

### Patch Changes

- Updated dependencies
  [[`d5c103a6e`](https://github.com/getflip/swirl/commit/d5c103a6e18593f1eb3e4daea774f737f4482a6c)]:
  - @getflip/swirl-components@0.477.0

## 0.476.0

### Patch Changes

- Updated dependencies []:
  - @getflip/swirl-components@0.476.0

## 0.475.0

### Patch Changes

- Updated dependencies
  [[`46adaa03b`](https://github.com/getflip/swirl/commit/46adaa03b468927a8f2949ac770635b2d99cd2b8)]:
  - @getflip/swirl-components@0.475.0

## 0.474.0

### Patch Changes

- Updated dependencies
  [[`d4ca96850`](https://github.com/getflip/swirl/commit/d4ca96850acae8678c52404d542fe97736fc890a)]:
  - @getflip/swirl-components@0.474.0

## 0.473.0

### Minor Changes

- [#1579](https://github.com/getflip/swirl/pull/1579)
  [`6c5a1bfd6`](https://github.com/getflip/swirl/commit/6c5a1bfd6bdabbd074ef98ff9e1a52640d88cedc)
  Thanks [@fabio-carvalho88](https://github.com/fabio-carvalho88)! - Fix
  swirl-data-cell-stack markup

### Patch Changes

- [#1588](https://github.com/getflip/swirl/pull/1588)
  [`3c75cb204`](https://github.com/getflip/swirl/commit/3c75cb20453f29a868c3229f2e17ce33bd1f3946)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Deprecate
  swirl-shell-layout and swirl-shell-navigation-item components. These
  components will be removed in the next major release.
- Updated dependencies
  [[`6c5a1bfd6`](https://github.com/getflip/swirl/commit/6c5a1bfd6bdabbd074ef98ff9e1a52640d88cedc),
  [`a68d4ac43`](https://github.com/getflip/swirl/commit/a68d4ac438c5c30410882be0073dc18dc4e1d7fe),
  [`3c75cb204`](https://github.com/getflip/swirl/commit/3c75cb20453f29a868c3229f2e17ce33bd1f3946)]:
  - @getflip/swirl-components@0.473.0

## 0.472.0

### Minor Changes

- [#1599](https://github.com/getflip/swirl/pull/1599)
  [`28d0a1805`](https://github.com/getflip/swirl/commit/28d0a18059c8f0d43c2ba016d3f053a5058fb605)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Add
  `fallbackAxisSideDirection` option to swirl-popover

* [#1589](https://github.com/getflip/swirl/pull/1589)
  [`40ed6f75f`](https://github.com/getflip/swirl/commit/40ed6f75f42bad0af615dd9c4276262b3ae40e70)
  Thanks [@danizep](https://github.com/danizep)! - Update Swirl Components
  Angular to v20.x

### Patch Changes

- [#1590](https://github.com/getflip/swirl/pull/1590)
  [`2770bd02b`](https://github.com/getflip/swirl/commit/2770bd02bcb350b8c362b1b1282fb94b7fbd7bdb)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add
  getScrollContainer method to swirl-app-layout

* [#1595](https://github.com/getflip/swirl/pull/1595)
  [`aa73df602`](https://github.com/getflip/swirl/commit/aa73df602eb5f6db535d4e00024d157ec325c368)
  Thanks [@danizep](https://github.com/danizep)! - Revert swirl angular update

* Updated dependencies
  [[`28d0a1805`](https://github.com/getflip/swirl/commit/28d0a18059c8f0d43c2ba016d3f053a5058fb605),
  [`2770bd02b`](https://github.com/getflip/swirl/commit/2770bd02bcb350b8c362b1b1282fb94b7fbd7bdb),
  [`aa73df602`](https://github.com/getflip/swirl/commit/aa73df602eb5f6db535d4e00024d157ec325c368),
  [`40ed6f75f`](https://github.com/getflip/swirl/commit/40ed6f75f42bad0af615dd9c4276262b3ae40e70)]:
  - @getflip/swirl-components@0.472.0

## 0.471.0

### Minor Changes

- [#1584](https://github.com/getflip/swirl/pull/1584)
  [`bf594bcf0`](https://github.com/getflip/swirl/commit/bf594bcf045e56850cebec7b2c31b9a2a6fe6fe1)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Add EndSeries
  icon

### Patch Changes

- Updated dependencies
  [[`bf594bcf0`](https://github.com/getflip/swirl/commit/bf594bcf045e56850cebec7b2c31b9a2a6fe6fe1)]:
  - @getflip/swirl-components@0.471.0

## 0.470.1

### Patch Changes

- Updated dependencies
  [[`f0a0d9a54`](https://github.com/getflip/swirl/commit/f0a0d9a5431bf5711d8f0e9b29b3e33d4a9611c6)]:
  - @getflip/swirl-components@0.470.1

## 0.470.0

### Patch Changes

- Updated dependencies
  [[`43a9f2756`](https://github.com/getflip/swirl/commit/43a9f2756486776586e46b57a4abb94f6e1dffb2)]:
  - @getflip/swirl-components@0.470.0

## 0.469.0

### Minor Changes

- [#1574](https://github.com/getflip/swirl/pull/1574)
  [`d6850bc9b`](https://github.com/getflip/swirl/commit/d6850bc9bc2f3892a5570770458c0bff584204ad)
  Thanks [@danizep](https://github.com/danizep)! - Add several icons for flows

### Patch Changes

- Updated dependencies
  [[`d6850bc9b`](https://github.com/getflip/swirl/commit/d6850bc9bc2f3892a5570770458c0bff584204ad)]:
  - @getflip/swirl-components@0.469.0

## 0.468.1

### Patch Changes

- [#1572](https://github.com/getflip/swirl/pull/1572)
  [`81bfdbb98`](https://github.com/getflip/swirl/commit/81bfdbb983790494be1b944921190cdd879a0ab4)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Update
  core-gray-06 token

- Updated dependencies
  [[`81bfdbb98`](https://github.com/getflip/swirl/commit/81bfdbb983790494be1b944921190cdd879a0ab4)]:
  - @getflip/swirl-components@0.468.1

## 0.468.0

### Minor Changes

- [#1570](https://github.com/getflip/swirl/pull/1570)
  [`b2ed81b8a`](https://github.com/getflip/swirl/commit/b2ed81b8aa99a8199e17a425d4644072f22246aa)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add print styles for swirl-card

### Patch Changes

- Updated dependencies
  [[`b2ed81b8a`](https://github.com/getflip/swirl/commit/b2ed81b8aa99a8199e17a425d4644072f22246aa)]:
  - @getflip/swirl-components@0.468.0

## 0.467.0

### Minor Changes

- [#1566](https://github.com/getflip/swirl/pull/1566)
  [`9f0092653`](https://github.com/getflip/swirl/commit/9f009265394edc11aca4628b259d406c63470b2e)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add swirl-app-layout print styles

### Patch Changes

- Updated dependencies
  [[`9f0092653`](https://github.com/getflip/swirl/commit/9f009265394edc11aca4628b259d406c63470b2e)]:
  - @getflip/swirl-components@0.467.0

## 0.466.2

### Patch Changes

- [#1567](https://github.com/getflip/swirl/pull/1567)
  [`e68469d40`](https://github.com/getflip/swirl/commit/e68469d4086386703034c11016432fb6db6710b7)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Change
  text-subdued and icon-default token values

- Updated dependencies
  [[`e68469d40`](https://github.com/getflip/swirl/commit/e68469d4086386703034c11016432fb6db6710b7)]:
  - @getflip/swirl-components@0.466.2

## 0.466.1

### Patch Changes

- [#1563](https://github.com/getflip/swirl/pull/1563)
  [`57e74db36`](https://github.com/getflip/swirl/commit/57e74db36e56d8bbe7221d76b3f391d2a67f9be5)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Fix background
  color of swirl-pdf-reader

- Updated dependencies
  [[`57e74db36`](https://github.com/getflip/swirl/commit/57e74db36e56d8bbe7221d76b3f391d2a67f9be5)]:
  - @getflip/swirl-components@0.466.1

## 0.466.0

### Minor Changes

- [#1558](https://github.com/getflip/swirl/pull/1558)
  [`108ffb7cf`](https://github.com/getflip/swirl/commit/108ffb7cf8bace4f734ed079f587e21bb3c3dff4)
  Thanks [@FabianMetzger](https://github.com/FabianMetzger)! - Add repeat icon

### Patch Changes

- Updated dependencies
  [[`108ffb7cf`](https://github.com/getflip/swirl/commit/108ffb7cf8bace4f734ed079f587e21bb3c3dff4)]:
  - @getflip/swirl-components@0.466.0

## 0.465.0

### Minor Changes

- [#1556](https://github.com/getflip/swirl/pull/1556)
  [`52d3338ff`](https://github.com/getflip/swirl/commit/52d3338ffd2ed812ccba8d40a88de83a26c0e90d)
  Thanks [@FabianMetzger](https://github.com/FabianMetzger)! - Added repeat icon

### Patch Changes

- Updated dependencies
  [[`52d3338ff`](https://github.com/getflip/swirl/commit/52d3338ffd2ed812ccba8d40a88de83a26c0e90d)]:
  - @getflip/swirl-components@0.465.0

## 0.464.1

### Patch Changes

- [#1552](https://github.com/getflip/swirl/pull/1552)
  [`a48b3714a`](https://github.com/getflip/swirl/commit/a48b3714a108fe58dd966fb50a0a56ed90db4d27)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Fix emoji
  assets name

- Updated dependencies
  [[`a48b3714a`](https://github.com/getflip/swirl/commit/a48b3714a108fe58dd966fb50a0a56ed90db4d27)]:
  - @getflip/swirl-components@0.464.1

## 0.464.0

### Minor Changes

- [#1549](https://github.com/getflip/swirl/pull/1549)
  [`c334eff6c`](https://github.com/getflip/swirl/commit/c334eff6caeeffe079b10b85f43dd01f94166ab8)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add support for
  12px size in swirl-emoji

### Patch Changes

- [#1549](https://github.com/getflip/swirl/pull/1549)
  [`c334eff6c`](https://github.com/getflip/swirl/commit/c334eff6caeeffe079b10b85f43dd01f94166ab8)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Fix background
  contrast for overlaying sidebar in swirl-app-layout

* [#1549](https://github.com/getflip/swirl/pull/1549)
  [`c334eff6c`](https://github.com/getflip/swirl/commit/c334eff6caeeffe079b10b85f43dd01f94166ab8)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Ensure icon and
  avatar aren't cut off in plain swirl-chip

* Updated dependencies
  [[`c334eff6c`](https://github.com/getflip/swirl/commit/c334eff6caeeffe079b10b85f43dd01f94166ab8),
  [`c334eff6c`](https://github.com/getflip/swirl/commit/c334eff6caeeffe079b10b85f43dd01f94166ab8),
  [`c334eff6c`](https://github.com/getflip/swirl/commit/c334eff6caeeffe079b10b85f43dd01f94166ab8)]:
  - @getflip/swirl-components@0.464.0

## 0.463.0

### Minor Changes

- [#1545](https://github.com/getflip/swirl/pull/1545)
  [`b528acd56`](https://github.com/getflip/swirl/commit/b528acd5617c25368dbc8df5a93817c6608e4137)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Implement
  icon-only swirl-toggle-button

### Patch Changes

- Updated dependencies
  [[`b528acd56`](https://github.com/getflip/swirl/commit/b528acd5617c25368dbc8df5a93817c6608e4137)]:
  - @getflip/swirl-components@0.463.0

## 0.462.0

### Minor Changes

- [#1525](https://github.com/getflip/swirl/pull/1525)
  [`8170faef0`](https://github.com/getflip/swirl/commit/8170faef0cb0e9b30fac3c0aa4b235d52c1f6426)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Update tokens
  and components to translucent design

### Patch Changes

- Updated dependencies
  [[`8170faef0`](https://github.com/getflip/swirl/commit/8170faef0cb0e9b30fac3c0aa4b235d52c1f6426)]:
  - @getflip/swirl-components@0.462.0

## 0.461.0

### Minor Changes

- [#1540](https://github.com/getflip/swirl/pull/1540)
  [`c3c72473b`](https://github.com/getflip/swirl/commit/c3c72473b9741fefffcf3b17998f162356f102ca)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add wrap-label-max-lines to
  swirl-resource-list-item

### Patch Changes

- Updated dependencies
  [[`c3c72473b`](https://github.com/getflip/swirl/commit/c3c72473b9741fefffcf3b17998f162356f102ca)]:
  - @getflip/swirl-components@0.461.0

## 0.460.0

### Minor Changes

- [#1538](https://github.com/getflip/swirl/pull/1538)
  [`e5a7335c5`](https://github.com/getflip/swirl/commit/e5a7335c542dbbb46cf2ce09961f502e946048db)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "multiLineLabel" prop to
  swirl-resource-list-item

### Patch Changes

- Updated dependencies
  [[`e5a7335c5`](https://github.com/getflip/swirl/commit/e5a7335c542dbbb46cf2ce09961f502e946048db)]:
  - @getflip/swirl-components@0.460.0

## 0.459.2

### Patch Changes

- [#1536](https://github.com/getflip/swirl/pull/1536)
  [`2a73e2429`](https://github.com/getflip/swirl/commit/2a73e24293073a973b003ca336030ba938b48522)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Ensure event
  listeners are re-added when components are reattached to the DOM

- Updated dependencies
  [[`2a73e2429`](https://github.com/getflip/swirl/commit/2a73e24293073a973b003ca336030ba938b48522)]:
  - @getflip/swirl-components@0.459.2

## 0.459.1

### Patch Changes

- [#1528](https://github.com/getflip/swirl/pull/1528)
  [`279a5136a`](https://github.com/getflip/swirl/commit/279a5136aa391056c63b7dc635be2b0b18268802)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Fix rendering
  of images in swirl-file-viewer-pdf

- Updated dependencies
  [[`279a5136a`](https://github.com/getflip/swirl/commit/279a5136aa391056c63b7dc635be2b0b18268802)]:
  - @getflip/swirl-components@0.459.1

## 0.459.0

### Minor Changes

- [#1524](https://github.com/getflip/swirl/pull/1524)
  [`7543a79d5`](https://github.com/getflip/swirl/commit/7543a79d5d959c497f06c531d1194372bfe04317)
  Thanks [@fabio-carvalho88](https://github.com/fabio-carvalho88)! - Add Passkey
  and VerifiedUser icons

### Patch Changes

- Updated dependencies
  [[`7543a79d5`](https://github.com/getflip/swirl/commit/7543a79d5d959c497f06c531d1194372bfe04317)]:
  - @getflip/swirl-components@0.459.0

## 0.458.0

### Minor Changes

- [#1519](https://github.com/getflip/swirl/pull/1519)
  [`68c610e03`](https://github.com/getflip/swirl/commit/68c610e03e4597ef43a7ffb12d2483cc7f45ca5a)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Add Mark as
  new Tag to Tree-Navigation-item

### Patch Changes

- Updated dependencies
  [[`68c610e03`](https://github.com/getflip/swirl/commit/68c610e03e4597ef43a7ffb12d2483cc7f45ca5a)]:
  - @getflip/swirl-components@0.458.0

## 0.457.1

### Patch Changes

- [#1520](https://github.com/getflip/swirl/pull/1520)
  [`6af6fc8ea`](https://github.com/getflip/swirl/commit/6af6fc8ea9d7bf5297d1ed0b1b756ca141d71c66)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Fix
  swirl-popover flicker

- Updated dependencies
  [[`6af6fc8ea`](https://github.com/getflip/swirl/commit/6af6fc8ea9d7bf5297d1ed0b1b756ca141d71c66)]:
  - @getflip/swirl-components@0.457.1

## 0.457.0

### Minor Changes

- [#1517](https://github.com/getflip/swirl/pull/1517)
  [`2f0a4df25`](https://github.com/getflip/swirl/commit/2f0a4df2516e67d276dba30611dd915f2fe70aad)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Revert stencil
  react wrapper update

* [#1511](https://github.com/getflip/swirl/pull/1511)
  [`8ab78d538`](https://github.com/getflip/swirl/commit/8ab78d538871da6676d822a36c544dbbfbff330d)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Add type-ahead
  capability to swirl-select

### Patch Changes

- Updated dependencies
  [[`2f0a4df25`](https://github.com/getflip/swirl/commit/2f0a4df2516e67d276dba30611dd915f2fe70aad),
  [`8ab78d538`](https://github.com/getflip/swirl/commit/8ab78d538871da6676d822a36c544dbbfbff330d)]:
  - @getflip/swirl-components@0.457.0

## 0.456.3

### Patch Changes

- [#1512](https://github.com/getflip/swirl/pull/1512)
  [`6bc3202fc`](https://github.com/getflip/swirl/commit/6bc3202fc542853a280526823bb3b4e74302f941)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Ensure
  references of disconnected dialogs are released in swirl-toast-provider

- Updated dependencies
  [[`6bc3202fc`](https://github.com/getflip/swirl/commit/6bc3202fc542853a280526823bb3b4e74302f941)]:
  - @getflip/swirl-components@0.456.3

## 0.456.2

### Patch Changes

- [`a40d64f8d`](https://github.com/getflip/swirl/commit/a40d64f8d781b6359fd55699aa6cf795087768e4)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Release trigger

- Updated dependencies
  [[`a40d64f8d`](https://github.com/getflip/swirl/commit/a40d64f8d781b6359fd55699aa6cf795087768e4)]:
  - @getflip/swirl-components@0.456.2

## 0.456.1

### Patch Changes

- [#1513](https://github.com/getflip/swirl/pull/1513)
  [`7dbec770f`](https://github.com/getflip/swirl/commit/7dbec770f8fa32e1b1112001fa88f53a43cda800)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Increase swirl-app-layout bottom
  banner z-index

- Updated dependencies
  [[`7dbec770f`](https://github.com/getflip/swirl/commit/7dbec770f8fa32e1b1112001fa88f53a43cda800)]:
  - @getflip/swirl-components@0.456.1

## 0.456.0

### Minor Changes

- [#1502](https://github.com/getflip/swirl/pull/1502)
  [`dae8bc64b`](https://github.com/getflip/swirl/commit/dae8bc64bc66caa6371764e34c97ed4a7aac9d77)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Update stencil
  react wrapper

### Patch Changes

- Updated dependencies
  [[`dae8bc64b`](https://github.com/getflip/swirl/commit/dae8bc64bc66caa6371764e34c97ed4a7aac9d77)]:
  - @getflip/swirl-components@0.456.0

## 0.455.0

### Minor Changes

- [#1503](https://github.com/getflip/swirl/pull/1503)
  [`921ce2c7d`](https://github.com/getflip/swirl/commit/921ce2c7d7721581cf5b4ca2767d84d61496a55d)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add prevent-content-overflow prop
  to swirl-app-layout

### Patch Changes

- Updated dependencies
  [[`921ce2c7d`](https://github.com/getflip/swirl/commit/921ce2c7d7721581cf5b4ca2767d84d61496a55d)]:
  - @getflip/swirl-components@0.455.0

## 0.454.0

### Minor Changes

- [#1501](https://github.com/getflip/swirl/pull/1501)
  [`5a8729ebc`](https://github.com/getflip/swirl/commit/5a8729ebc118a4dfd9cf4fdef226c6bfe42bec8e)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add bottom-banner slot to
  swirl-app-layout

### Patch Changes

- [#1498](https://github.com/getflip/swirl/pull/1498)
  [`0ccf9f367`](https://github.com/getflip/swirl/commit/0ccf9f367143dec5f4b72fbbfedde24f6192a118)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Ensure event
  listeners are properly cleaned up in swirl-popover, swirl-popover-trigger,
  swirl-radio-group, swirl-option-list, swirl-resource-list, swirl-accordion and
  swirl-lightbox

- Updated dependencies
  [[`0ccf9f367`](https://github.com/getflip/swirl/commit/0ccf9f367143dec5f4b72fbbfedde24f6192a118),
  [`5a8729ebc`](https://github.com/getflip/swirl/commit/5a8729ebc118a4dfd9cf4fdef226c6bfe42bec8e)]:
  - @getflip/swirl-components@0.454.0

## 0.453.0

### Minor Changes

- [#1496](https://github.com/getflip/swirl/pull/1496)
  [`dd9f9b64b`](https://github.com/getflip/swirl/commit/dd9f9b64b66cc32ee7dc3c0164f3740e2060c290)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Adjust
  swirl-chip size, add intent=highlight

### Patch Changes

- Updated dependencies
  [[`dd9f9b64b`](https://github.com/getflip/swirl/commit/dd9f9b64b66cc32ee7dc3c0164f3740e2060c290)]:
  - @getflip/swirl-components@0.453.0

## 0.452.1

### Patch Changes

- [#1493](https://github.com/getflip/swirl/pull/1493)
  [`95baa99f5`](https://github.com/getflip/swirl/commit/95baa99f503fa960c6fcbdbcbc81f186987be45b)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Align angular
  versions

- Updated dependencies
  [[`95baa99f5`](https://github.com/getflip/swirl/commit/95baa99f503fa960c6fcbdbcbc81f186987be45b)]:
  - @getflip/swirl-components@0.452.1

## 0.452.0

### Minor Changes

- [#1487](https://github.com/getflip/swirl/pull/1487)
  [`447d2b732`](https://github.com/getflip/swirl/commit/447d2b7325a784c38cb2aa11315a50a7b3b03511)
  Thanks [@fabio-carvalho88](https://github.com/fabio-carvalho88)! - Update flip
  logo in swirl-console-layout

### Patch Changes

- [#1492](https://github.com/getflip/swirl/pull/1492)
  [`15a27cabf`](https://github.com/getflip/swirl/commit/15a27cabf86c44678d812416a14fe512dcf47448)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Fix open
  flickering in swirl-menu

- Updated dependencies
  [[`15a27cabf`](https://github.com/getflip/swirl/commit/15a27cabf86c44678d812416a14fe512dcf47448),
  [`447d2b732`](https://github.com/getflip/swirl/commit/447d2b7325a784c38cb2aa11315a50a7b3b03511)]:
  - @getflip/swirl-components@0.452.0

## 0.451.2

### Patch Changes

- [#1484](https://github.com/getflip/swirl/pull/1484)
  [`f5dbdf1a9`](https://github.com/getflip/swirl/commit/f5dbdf1a972c63e728e35270d33249c8d36f1e0b)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Move swirl-file-viewer watermark
  to top right corner

- Updated dependencies
  [[`f5dbdf1a9`](https://github.com/getflip/swirl/commit/f5dbdf1a972c63e728e35270d33249c8d36f1e0b)]:
  - @getflip/swirl-components@0.451.2

## 0.451.1

### Patch Changes

- [#1480](https://github.com/getflip/swirl/pull/1480)
  [`ee2243e10`](https://github.com/getflip/swirl/commit/ee2243e10ba92339c4d6292ced701bd234a421a7)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Move swirl-image-grid-item
  watermark to top right corner

- Updated dependencies
  [[`ee2243e10`](https://github.com/getflip/swirl/commit/ee2243e10ba92339c4d6292ced701bd234a421a7)]:
  - @getflip/swirl-components@0.451.1

## 0.451.0

### Minor Changes

- [#1467](https://github.com/getflip/swirl/pull/1467)
  [`4fefeb594`](https://github.com/getflip/swirl/commit/4fefeb59455977b6561a8a306bf12869e3f19893)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Support links
  in swirl-file-viewer-pdf

### Patch Changes

- Updated dependencies
  [[`4fefeb594`](https://github.com/getflip/swirl/commit/4fefeb59455977b6561a8a306bf12869e3f19893)]:
  - @getflip/swirl-components@0.451.0

## 0.450.0

### Minor Changes

- [#1477](https://github.com/getflip/swirl/pull/1477)
  [`5c8f08415`](https://github.com/getflip/swirl/commit/5c8f08415fe5f1666febd9685965cf020ba13773)
  Thanks [@fabio-carvalho88](https://github.com/fabio-carvalho88)! - Add default
  icon wrapper color

### Patch Changes

- Updated dependencies
  [[`5c8f08415`](https://github.com/getflip/swirl/commit/5c8f08415fe5f1666febd9685965cf020ba13773)]:
  - @getflip/swirl-components@0.450.0

## 0.449.0

### Minor Changes

- [#1475](https://github.com/getflip/swirl/pull/1475)
  [`d7393b37b`](https://github.com/getflip/swirl/commit/d7393b37b0992afeca65b4a60fdb81fef1da16dd)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Add suffix
  slot for swirl form control

* [#1474](https://github.com/getflip/swirl/pull/1474)
  [`45cc56d11`](https://github.com/getflip/swirl/commit/45cc56d1119f8a9419117e34fc428dc9dcd11a0d)
  Thanks [@fabio-carvalho88](https://github.com/fabio-carvalho88)! - Add intent
  prop to DataCell component

### Patch Changes

- [#1472](https://github.com/getflip/swirl/pull/1472)
  [`340398697`](https://github.com/getflip/swirl/commit/34039869799a51f34d5ee4948214b5aca6a77f67)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Fix output
  scaling in swirl-file-viewer-pdf

- Updated dependencies
  [[`340398697`](https://github.com/getflip/swirl/commit/34039869799a51f34d5ee4948214b5aca6a77f67),
  [`d7393b37b`](https://github.com/getflip/swirl/commit/d7393b37b0992afeca65b4a60fdb81fef1da16dd),
  [`45cc56d11`](https://github.com/getflip/swirl/commit/45cc56d1119f8a9419117e34fc428dc9dcd11a0d)]:
  - @getflip/swirl-components@0.449.0

## 0.448.1

### Patch Changes

- [#1470](https://github.com/getflip/swirl/pull/1470)
  [`578f397c9`](https://github.com/getflip/swirl/commit/578f397c9d30020b5317eae39b6148ccc8a4eea4)
  Thanks [@paulrohrbeck](https://github.com/paulrohrbeck)! - Add safe area inset
  for swirl-app-layout

- Updated dependencies
  [[`578f397c9`](https://github.com/getflip/swirl/commit/578f397c9d30020b5317eae39b6148ccc8a4eea4)]:
  - @getflip/swirl-components@0.448.1

## 0.448.0

### Minor Changes

- [#1468](https://github.com/getflip/swirl/pull/1468)
  [`335c8cc49`](https://github.com/getflip/swirl/commit/335c8cc497b868e3cde79b5d2e388299700237ac)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Add
  border-radius prop to swirl-popover

### Patch Changes

- Updated dependencies
  [[`335c8cc49`](https://github.com/getflip/swirl/commit/335c8cc497b868e3cde79b5d2e388299700237ac)]:
  - @getflip/swirl-components@0.448.0

## 0.447.0

### Minor Changes

- [#1460](https://github.com/getflip/swirl/pull/1460)
  [`7b07609a1`](https://github.com/getflip/swirl/commit/7b07609a163a8bf5806d2f93b3b7ee742b2791dc)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add translucent
  variant to swirl-popover

### Patch Changes

- [#1466](https://github.com/getflip/swirl/pull/1466)
  [`1d021b6e4`](https://github.com/getflip/swirl/commit/1d021b6e49e99416e5a2cf3be1d2abda26fa950e)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Improve return
  focus to trigger in swirl-popover

* [#1464](https://github.com/getflip/swirl/pull/1464)
  [`2eb4f6afb`](https://github.com/getflip/swirl/commit/2eb4f6afbe1cbbacab731e48bb072d90bb9d19c8)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Ensure
  swirl-app-layout renders when bottom-bar slot is added

* Updated dependencies
  [[`7b07609a1`](https://github.com/getflip/swirl/commit/7b07609a163a8bf5806d2f93b3b7ee742b2791dc),
  [`1d021b6e4`](https://github.com/getflip/swirl/commit/1d021b6e49e99416e5a2cf3be1d2abda26fa950e),
  [`2eb4f6afb`](https://github.com/getflip/swirl/commit/2eb4f6afbe1cbbacab731e48bb072d90bb9d19c8)]:
  - @getflip/swirl-components@0.447.0

## 0.446.0

### Minor Changes

- [#1462](https://github.com/getflip/swirl/pull/1462)
  [`9a981c69e`](https://github.com/getflip/swirl/commit/9a981c69e7273e2e7918d4e8d0dfccc214743b73)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Control for
  label truncation of swirl-menu-item, swirl-option-list-item,
  swirl-action-list-item

### Patch Changes

- Updated dependencies
  [[`9a981c69e`](https://github.com/getflip/swirl/commit/9a981c69e7273e2e7918d4e8d0dfccc214743b73)]:
  - @getflip/swirl-components@0.446.0

## 0.445.1

### Patch Changes

- [#1459](https://github.com/getflip/swirl/pull/1459)
  [`f7656f42d`](https://github.com/getflip/swirl/commit/f7656f42dbcefb2b6cca9fff8b8a9cac29ec5df6)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Fix
  swirl-tooltip position while dragging

- Updated dependencies
  [[`f7656f42d`](https://github.com/getflip/swirl/commit/f7656f42dbcefb2b6cca9fff8b8a9cac29ec5df6)]:
  - @getflip/swirl-components@0.445.1

## 0.445.0

### Minor Changes

- [#1457](https://github.com/getflip/swirl/pull/1457)
  [`4a5ed7ed5`](https://github.com/getflip/swirl/commit/4a5ed7ed5582db08e8df98d1534d19de6743cedb)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Allow setting returnToFocus
  element when opening a swirl-dialog or swirl-modal

### Patch Changes

- Updated dependencies
  [[`4a5ed7ed5`](https://github.com/getflip/swirl/commit/4a5ed7ed5582db08e8df98d1534d19de6743cedb)]:
  - @getflip/swirl-components@0.445.0

## 0.444.0

### Minor Changes

- [#1455](https://github.com/getflip/swirl/pull/1455)
  [`ecf6c4c7a`](https://github.com/getflip/swirl/commit/ecf6c4c7ac68c1aa0a6a921f876e252f4f447cd9)
  Thanks [@nunofaria11](https://github.com/nunofaria11)! - Add sell icon

### Patch Changes

- Updated dependencies
  [[`ecf6c4c7a`](https://github.com/getflip/swirl/commit/ecf6c4c7ac68c1aa0a6a921f876e252f4f447cd9)]:
  - @getflip/swirl-components@0.444.0

## 0.443.0

### Minor Changes

- [#1453](https://github.com/getflip/swirl/pull/1453)
  [`2af8d458b`](https://github.com/getflip/swirl/commit/2af8d458bcb1493f5f81e7d752faa15f0e56532b)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add return-focus-to prop to
  swirl-dialog

### Patch Changes

- Updated dependencies
  [[`2af8d458b`](https://github.com/getflip/swirl/commit/2af8d458bcb1493f5f81e7d752faa15f0e56532b)]:
  - @getflip/swirl-components@0.443.0

## 0.442.0

### Minor Changes

- [#1451](https://github.com/getflip/swirl/pull/1451)
  [`9e18b0994`](https://github.com/getflip/swirl/commit/9e18b0994391d42e03552ca7d257714783a0c8b7)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add return-focus-to prop to
  swirl-modal

### Patch Changes

- Updated dependencies
  [[`9e18b0994`](https://github.com/getflip/swirl/commit/9e18b0994391d42e03552ca7d257714783a0c8b7)]:
  - @getflip/swirl-components@0.442.0

## 0.441.0

### Minor Changes

- [#1448](https://github.com/getflip/swirl/pull/1448)
  [`9688d9259`](https://github.com/getflip/swirl/commit/9688d9259b5cc6bc0719638ac37806ef57720b83)
  Thanks [@nunofaria11](https://github.com/nunofaria11)! - Fix swirl-components
  release version

### Patch Changes

- Updated dependencies
  [[`9688d9259`](https://github.com/getflip/swirl/commit/9688d9259b5cc6bc0719638ac37806ef57720b83)]:
  - @getflip/swirl-components@0.441.0

## 0.440.1

### Patch Changes

- Updated dependencies
  [[`fe09363b8`](https://github.com/getflip/swirl/commit/fe09363b889d948aa7e9e344684b35a750782c99)]:
  - @getflip/swirl-components@0.440.0

## 0.440.0

### Minor Changes

- [#1433](https://github.com/getflip/swirl/pull/1433)
  [`733a2c15d`](https://github.com/getflip/swirl/commit/733a2c15d471d54050f22e1d5afe6ffc3530f25a)
  Thanks [@fabio-carvalho88](https://github.com/fabio-carvalho88)! - Fix Avatar
  icon size in Data Cell component

### Patch Changes

- Updated dependencies
  [[`733a2c15d`](https://github.com/getflip/swirl/commit/733a2c15d471d54050f22e1d5afe6ffc3530f25a)]:
  - @getflip/swirl-components@0.439.0

## 0.439.1

### Patch Changes

- [#1442](https://github.com/getflip/swirl/pull/1442)
  [`407233d4e`](https://github.com/getflip/swirl/commit/407233d4e6de52467a6119027d48c4a4539e7f90)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Fix scroll
  state calculation in swirl-box

- Updated dependencies
  [[`407233d4e`](https://github.com/getflip/swirl/commit/407233d4e6de52467a6119027d48c4a4539e7f90)]:
  - @getflip/swirl-components@0.438.4

## 0.439.0

### Minor Changes

- [#1440](https://github.com/getflip/swirl/pull/1440)
  [`15e25618b`](https://github.com/getflip/swirl/commit/15e25618b1e544ed3590cd4fa1c23bd72076ecdd)
  Thanks [@nunofaria11](https://github.com/nunofaria11)! - Apply appropriate
  contrast text color to wrapped icons

### Patch Changes

- [#1441](https://github.com/getflip/swirl/pull/1441)
  [`de4eb0864`](https://github.com/getflip/swirl/commit/de4eb08646a85c251045b3279ba37ba50f232bad)
  Thanks [@nunofaria11](https://github.com/nunofaria11)! - Support icon wrapper
  size 2xl

- Updated dependencies []:
  - @getflip/swirl-components@0.438.3

## 0.438.2

### Patch Changes

- [#1438](https://github.com/getflip/swirl/pull/1438)
  [`94d25dd03`](https://github.com/getflip/swirl/commit/94d25dd035592baf0f8f22bdad3c3d06ebb40577)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-resource-list-item
  alignment issue caused by an empty control container
- Updated dependencies
  [[`94d25dd03`](https://github.com/getflip/swirl/commit/94d25dd035592baf0f8f22bdad3c3d06ebb40577)]:
  - @getflip/swirl-components@0.438.2

## 0.438.1

### Patch Changes

- [#1436](https://github.com/getflip/swirl/pull/1436)
  [`8978d48c5`](https://github.com/getflip/swirl/commit/8978d48c5ba0968d3fca121db91b25becf7c0b42)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Ensure rounded
  corners are not cut off in swirl-app-layout

- Updated dependencies
  [[`8978d48c5`](https://github.com/getflip/swirl/commit/8978d48c5ba0968d3fca121db91b25becf7c0b42)]:
  - @getflip/swirl-components@0.438.1

## 0.438.0

### Minor Changes

- [#1432](https://github.com/getflip/swirl/pull/1432)
  [`723206df9`](https://github.com/getflip/swirl/commit/723206df90da784f66da4db1a6f40a5b70d97492)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add
  rouded-corners prop to swirl-app-layout

* [#1432](https://github.com/getflip/swirl/pull/1432)
  [`723206df9`](https://github.com/getflip/swirl/commit/723206df90da784f66da4db1a6f40a5b70d97492)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add
  sidebar-positioning prop to swirl-app-layout

### Patch Changes

- [#1434](https://github.com/getflip/swirl/pull/1434)
  [`8f75c1cf5`](https://github.com/getflip/swirl/commit/8f75c1cf534478c98e0aae4245671f9650b7fd6e)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Fix icon size
  forcing in swirl-button

- Updated dependencies
  [[`723206df9`](https://github.com/getflip/swirl/commit/723206df90da784f66da4db1a6f40a5b70d97492),
  [`723206df9`](https://github.com/getflip/swirl/commit/723206df90da784f66da4db1a6f40a5b70d97492),
  [`8f75c1cf5`](https://github.com/getflip/swirl/commit/8f75c1cf534478c98e0aae4245671f9650b7fd6e)]:
  - @getflip/swirl-components@0.438.0

## 0.437.0

### Minor Changes

- [#1430](https://github.com/getflip/swirl/pull/1430)
  [`7e63accd1`](https://github.com/getflip/swirl/commit/7e63accd190d472eeff2eb5ee25d35d21fd38c68)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Remove the SwirlLightbox … menu
  and replace with its header toolbar

### Patch Changes

- Updated dependencies
  [[`7e63accd1`](https://github.com/getflip/swirl/commit/7e63accd190d472eeff2eb5ee25d35d21fd38c68)]:
  - @getflip/swirl-components@0.437.0

## 0.436.2

### Patch Changes

- [#1428](https://github.com/getflip/swirl/pull/1428)
  [`de966a218`](https://github.com/getflip/swirl/commit/de966a2182993e0e22d738630b3afb5600d2b44e)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Update
  swirl-popover to define transform-origin per placement

- Updated dependencies
  [[`de966a218`](https://github.com/getflip/swirl/commit/de966a2182993e0e22d738630b3afb5600d2b44e)]:
  - @getflip/swirl-components@0.436.2

## 0.436.1

### Patch Changes

- [#1426](https://github.com/getflip/swirl/pull/1426)
  [`d11ee8592`](https://github.com/getflip/swirl/commit/d11ee859201f1f02ede6ecccb79812334412dc45)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-box overflow props

- Updated dependencies
  [[`d11ee8592`](https://github.com/getflip/swirl/commit/d11ee859201f1f02ede6ecccb79812334412dc45)]:
  - @getflip/swirl-components@0.436.1

## 0.436.0

### Minor Changes

- [#1424](https://github.com/getflip/swirl/pull/1424)
  [`8f78e3ef8`](https://github.com/getflip/swirl/commit/8f78e3ef8a8a50bac019a31ad05e88d709c73b72)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Use native
  popover in swirl-tooltip

### Patch Changes

- Updated dependencies
  [[`8f78e3ef8`](https://github.com/getflip/swirl/commit/8f78e3ef8a8a50bac019a31ad05e88d709c73b72)]:
  - @getflip/swirl-components@0.436.0

## 0.435.0

### Minor Changes

- [#1418](https://github.com/getflip/swirl/pull/1418)
  [`f3543ba60`](https://github.com/getflip/swirl/commit/f3543ba60848d7a2c4322a8f0bfa30d19c3dcff8)
  Thanks [@fabio-carvalho88](https://github.com/fabio-carvalho88)! - Vertically
  center radio button

* [#1422](https://github.com/getflip/swirl/pull/1422)
  [`b43e30be0`](https://github.com/getflip/swirl/commit/b43e30be00ee91ccd55ca904901539ff6585c7fc)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add placement
  prop to swirl-menu

- [#1417](https://github.com/getflip/swirl/pull/1417)
  [`a81c249b5`](https://github.com/getflip/swirl/commit/a81c249b53cf62941d29b096143dea275ba2fd9e)
  Thanks [@fabio-carvalho88](https://github.com/fabio-carvalho88)! - Add
  borderRadius prop to InlineNotification

### Patch Changes

- [#1423](https://github.com/getflip/swirl/pull/1423)
  [`431f0401c`](https://github.com/getflip/swirl/commit/431f0401ce28afe6613a6ce659c1168426ad107a)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-modal auto-focus
  handling

- Updated dependencies
  [[`431f0401c`](https://github.com/getflip/swirl/commit/431f0401ce28afe6613a6ce659c1168426ad107a),
  [`f3543ba60`](https://github.com/getflip/swirl/commit/f3543ba60848d7a2c4322a8f0bfa30d19c3dcff8),
  [`b43e30be0`](https://github.com/getflip/swirl/commit/b43e30be00ee91ccd55ca904901539ff6585c7fc),
  [`a81c249b5`](https://github.com/getflip/swirl/commit/a81c249b53cf62941d29b096143dea275ba2fd9e)]:
  - @getflip/swirl-components@0.435.0

## 0.434.0

### Minor Changes

- [#1419](https://github.com/getflip/swirl/pull/1419)
  [`69ae2c154`](https://github.com/getflip/swirl/commit/69ae2c154b86401e46149d2109f1766dabcb0b9b)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add overflowX,
  overflowY and hideScrollbar props to swirl-box

### Patch Changes

- Updated dependencies
  [[`69ae2c154`](https://github.com/getflip/swirl/commit/69ae2c154b86401e46149d2109f1766dabcb0b9b)]:
  - @getflip/swirl-components@0.434.0

## 0.433.0

### Minor Changes

- [#1415](https://github.com/getflip/swirl/pull/1415)
  [`583ff0d3d`](https://github.com/getflip/swirl/commit/583ff0d3d22f6ec72b9f6bb3a0d5bb85eef66cf8)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Fix floating
  elements positioning

### Patch Changes

- Updated dependencies
  [[`583ff0d3d`](https://github.com/getflip/swirl/commit/583ff0d3d22f6ec72b9f6bb3a0d5bb85eef66cf8)]:
  - @getflip/swirl-components@0.433.0

## 0.432.1

### Patch Changes

- [#1413](https://github.com/getflip/swirl/pull/1413)
  [`ed9c4bf18`](https://github.com/getflip/swirl/commit/ed9c4bf18cb2f364e18e1441ee08906ff7e2ebf3)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Replace :before
  with z-index with :after in swirl-skeleton-box

- Updated dependencies
  [[`ed9c4bf18`](https://github.com/getflip/swirl/commit/ed9c4bf18cb2f364e18e1441ee08906ff7e2ebf3)]:
  - @getflip/swirl-components@0.432.1

## 0.432.0

### Minor Changes

- [#1390](https://github.com/getflip/swirl/pull/1390)
  [`e52d33fb0`](https://github.com/getflip/swirl/commit/e52d33fb0a0cfcee7151dba3928d11f219dcc2b0)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Use the native
  HTML dialog element for swirl-dialog

* [#1390](https://github.com/getflip/swirl/pull/1390)
  [`e52d33fb0`](https://github.com/getflip/swirl/commit/e52d33fb0a0cfcee7151dba3928d11f219dcc2b0)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Extend
  swirl-toast-provider to ensure it's positioned inside the top most layer

- [#1390](https://github.com/getflip/swirl/pull/1390)
  [`e52d33fb0`](https://github.com/getflip/swirl/commit/e52d33fb0a0cfcee7151dba3928d11f219dcc2b0)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Use the native
  HTML dialog element for swirl-modal-shell

* [#1390](https://github.com/getflip/swirl/pull/1390)
  [`e52d33fb0`](https://github.com/getflip/swirl/commit/e52d33fb0a0cfcee7151dba3928d11f219dcc2b0)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Use the native
  HTML dialog element for swirl-pdf-reader

- [#1390](https://github.com/getflip/swirl/pull/1390)
  [`e52d33fb0`](https://github.com/getflip/swirl/commit/e52d33fb0a0cfcee7151dba3928d11f219dcc2b0)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Use native
  popover in swirl-popover

* [#1390](https://github.com/getflip/swirl/pull/1390)
  [`e52d33fb0`](https://github.com/getflip/swirl/commit/e52d33fb0a0cfcee7151dba3928d11f219dcc2b0)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add action
  button to swirl-toast

- [#1390](https://github.com/getflip/swirl/pull/1390)
  [`e52d33fb0`](https://github.com/getflip/swirl/commit/e52d33fb0a0cfcee7151dba3928d11f219dcc2b0)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Use the native
  HTML dialog element for swirl-lightbox

* [#1390](https://github.com/getflip/swirl/pull/1390)
  [`e52d33fb0`](https://github.com/getflip/swirl/commit/e52d33fb0a0cfcee7151dba3928d11f219dcc2b0)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Use native
  popover in swirl-toast-provider

- [#1390](https://github.com/getflip/swirl/pull/1390)
  [`e52d33fb0`](https://github.com/getflip/swirl/commit/e52d33fb0a0cfcee7151dba3928d11f219dcc2b0)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Fix event
  bubbling in swirl-modal, swirl-lightbox and swirl-action-list

* [#1390](https://github.com/getflip/swirl/pull/1390)
  [`e52d33fb0`](https://github.com/getflip/swirl/commit/e52d33fb0a0cfcee7151dba3928d11f219dcc2b0)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Use native
  dialog in swirl-modal

### Patch Changes

- [#1390](https://github.com/getflip/swirl/pull/1390)
  [`e52d33fb0`](https://github.com/getflip/swirl/commit/e52d33fb0a0cfcee7151dba3928d11f219dcc2b0)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Skip native
  behavior of setting text-align when using the align attribute in swirl-stack
- Updated dependencies
  [[`e52d33fb0`](https://github.com/getflip/swirl/commit/e52d33fb0a0cfcee7151dba3928d11f219dcc2b0),
  [`e52d33fb0`](https://github.com/getflip/swirl/commit/e52d33fb0a0cfcee7151dba3928d11f219dcc2b0),
  [`e52d33fb0`](https://github.com/getflip/swirl/commit/e52d33fb0a0cfcee7151dba3928d11f219dcc2b0),
  [`e52d33fb0`](https://github.com/getflip/swirl/commit/e52d33fb0a0cfcee7151dba3928d11f219dcc2b0),
  [`e52d33fb0`](https://github.com/getflip/swirl/commit/e52d33fb0a0cfcee7151dba3928d11f219dcc2b0),
  [`e52d33fb0`](https://github.com/getflip/swirl/commit/e52d33fb0a0cfcee7151dba3928d11f219dcc2b0),
  [`e52d33fb0`](https://github.com/getflip/swirl/commit/e52d33fb0a0cfcee7151dba3928d11f219dcc2b0),
  [`e52d33fb0`](https://github.com/getflip/swirl/commit/e52d33fb0a0cfcee7151dba3928d11f219dcc2b0),
  [`e52d33fb0`](https://github.com/getflip/swirl/commit/e52d33fb0a0cfcee7151dba3928d11f219dcc2b0),
  [`e52d33fb0`](https://github.com/getflip/swirl/commit/e52d33fb0a0cfcee7151dba3928d11f219dcc2b0),
  [`e52d33fb0`](https://github.com/getflip/swirl/commit/e52d33fb0a0cfcee7151dba3928d11f219dcc2b0)]:
  - @getflip/swirl-components@0.432.0

## 0.431.0

### Minor Changes

- [#1405](https://github.com/getflip/swirl/pull/1405)
  [`213e0c9c1`](https://github.com/getflip/swirl/commit/213e0c9c19320f7c9e9f4ea0c59e73ad10e88e7c)
  Thanks [@fabio-carvalho88](https://github.com/fabio-carvalho88)! - Add Icon
  backgroundColor support

### Patch Changes

- Updated dependencies
  [[`213e0c9c1`](https://github.com/getflip/swirl/commit/213e0c9c19320f7c9e9f4ea0c59e73ad10e88e7c)]:
  - @getflip/swirl-components@0.431.0

## 0.430.0

### Minor Changes

- [#1402](https://github.com/getflip/swirl/pull/1402)
  [`0405e888d`](https://github.com/getflip/swirl/commit/0405e888d458af8006fb8ec5314023d9f32b8818)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "watermark" slot to
  swirl-file-viewer and swirl-image-grid-item

### Patch Changes

- Updated dependencies
  [[`0405e888d`](https://github.com/getflip/swirl/commit/0405e888d458af8006fb8ec5314023d9f32b8818)]:
  - @getflip/swirl-components@0.430.0

## 0.429.0

### Minor Changes

- [#1393](https://github.com/getflip/swirl/pull/1393)
  [`56321f4cc`](https://github.com/getflip/swirl/commit/56321f4ccbd10cfbf3d14184aa0269014e843005)
  Thanks [@fabio-carvalho88](https://github.com/fabio-carvalho88)! - Add content
  slot to swirl-data-cell

### Patch Changes

- Updated dependencies
  [[`56321f4cc`](https://github.com/getflip/swirl/commit/56321f4ccbd10cfbf3d14184aa0269014e843005)]:
  - @getflip/swirl-components@0.429.0

## 0.428.0

### Minor Changes

- [#1391](https://github.com/getflip/swirl/pull/1391)
  [`b61908057`](https://github.com/getflip/swirl/commit/b619080574fb8e3daf0b339aa0de0b0f5edb4e64)
  Thanks [@fabio-carvalho88](https://github.com/fabio-carvalho88)! - Fix
  resource list reset focus method

### Patch Changes

- Updated dependencies
  [[`b61908057`](https://github.com/getflip/swirl/commit/b619080574fb8e3daf0b339aa0de0b0f5edb4e64)]:
  - @getflip/swirl-components@0.428.0

## 0.427.1

### Patch Changes

- [#1392](https://github.com/getflip/swirl/pull/1392)
  [`32bff9c4c`](https://github.com/getflip/swirl/commit/32bff9c4c9d077f5ea412b43f86c78cbbd82b053)
  Thanks [@maraikeschneider](https://github.com/maraikeschneider)! - Truncate
  value of SwirlDataCell in horizontal layout

- Updated dependencies
  [[`32bff9c4c`](https://github.com/getflip/swirl/commit/32bff9c4c9d077f5ea412b43f86c78cbbd82b053)]:
  - @getflip/swirl-components@0.427.1

## 0.427.0

### Minor Changes

- [#1387](https://github.com/getflip/swirl/pull/1387)
  [`512db747d`](https://github.com/getflip/swirl/commit/512db747d42b9ff3f83fb5c521667de3bc08a661)
  Thanks [@fabio-carvalho88](https://github.com/fabio-carvalho88)! - Add
  resetFocus method o swirl-resource-list

### Patch Changes

- [#1382](https://github.com/getflip/swirl/pull/1382)
  [`563d55f65`](https://github.com/getflip/swirl/commit/563d55f6534886d22740e8b1cc1db0c0dcb5a919)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Ensure focus is
  restores when focused element is removed from DOM in swirl-modal

- Updated dependencies
  [[`512db747d`](https://github.com/getflip/swirl/commit/512db747d42b9ff3f83fb5c521667de3bc08a661),
  [`563d55f65`](https://github.com/getflip/swirl/commit/563d55f6534886d22740e8b1cc1db0c0dcb5a919)]:
  - @getflip/swirl-components@0.427.0

## 0.426.4

### Patch Changes

- [#1381](https://github.com/getflip/swirl/pull/1381)
  [`bd4144a93`](https://github.com/getflip/swirl/commit/bd4144a934a1afda199ba684a6c3e84de4c11a16)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Patch Angular (19.2.18,
  CVE-2025-66412)

- Updated dependencies
  [[`bd4144a93`](https://github.com/getflip/swirl/commit/bd4144a934a1afda199ba684a6c3e84de4c11a16)]:
  - @getflip/swirl-components@0.426.4

## 0.426.3

### Patch Changes

- [#1379](https://github.com/getflip/swirl/pull/1379)
  [`c3fc293ea`](https://github.com/getflip/swirl/commit/c3fc293ea7d2450d857806a524b998966974ea61)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix icon padding for swirl-tag
  with size "s"

- Updated dependencies
  [[`c3fc293ea`](https://github.com/getflip/swirl/commit/c3fc293ea7d2450d857806a524b998966974ea61)]:
  - @getflip/swirl-components@0.426.3

## 0.426.2

### Patch Changes

- [#1377](https://github.com/getflip/swirl/pull/1377)
  [`acb770af2`](https://github.com/getflip/swirl/commit/acb770af23dc6703d462d675c8d45eca079b009b)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Don't set aria-expanded for
  swirl-popover-trigger if related popover is triggered on hover
- Updated dependencies
  [[`acb770af2`](https://github.com/getflip/swirl/commit/acb770af23dc6703d462d675c8d45eca079b009b)]:
  - @getflip/swirl-components@0.426.2

## 0.426.1

### Patch Changes

- [#1373](https://github.com/getflip/swirl/pull/1373)
  [`1f0b3bdd4`](https://github.com/getflip/swirl/commit/1f0b3bdd47edc59b04ba142fa9e32f8078e1232e)
  Thanks [@nunofaria11](https://github.com/nunofaria11)! - Fix missing shadow in
  table sticky columns for dark mode

- Updated dependencies
  [[`1f0b3bdd4`](https://github.com/getflip/swirl/commit/1f0b3bdd47edc59b04ba142fa9e32f8078e1232e)]:
  - @getflip/swirl-components@0.426.1

## 0.426.0

### Minor Changes

- [#1375](https://github.com/getflip/swirl/pull/1375)
  [`1cf082b28`](https://github.com/getflip/swirl/commit/1cf082b283bdd91a7b64fc75d4f65493d2ce8a44)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Upgrade to latest wc-datepicker
  version to fix accessibility issues

### Patch Changes

- [#1371](https://github.com/getflip/swirl/pull/1371)
  [`ac3f07784`](https://github.com/getflip/swirl/commit/ac3f07784b5f046eda86679b2e45391f790ded4f)
  Thanks [@nunofaria11](https://github.com/nunofaria11)! - Fix swirl-button
  ghost variant disabled background-colour

- Updated dependencies
  [[`ac3f07784`](https://github.com/getflip/swirl/commit/ac3f07784b5f046eda86679b2e45391f790ded4f),
  [`1cf082b28`](https://github.com/getflip/swirl/commit/1cf082b283bdd91a7b64fc75d4f65493d2ce8a44)]:
  - @getflip/swirl-components@0.426.0

## 0.425.0

### Minor Changes

- [#1372](https://github.com/getflip/swirl/pull/1372)
  [`b93b279d0`](https://github.com/getflip/swirl/commit/b93b279d03fdac619e44f9c45c361f1d59400441)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "historyBackClick" and
  "historyForwardClick" events to swirl-shell-layout

* [#1369](https://github.com/getflip/swirl/pull/1369)
  [`d72b624ab`](https://github.com/getflip/swirl/commit/d72b624ab7b33bf83f32fe20e3c801f8090a936a)
  Thanks [@nunofaria11](https://github.com/nunofaria11)! - Add table column
  raised variant

### Patch Changes

- Updated dependencies
  [[`b93b279d0`](https://github.com/getflip/swirl/commit/b93b279d03fdac619e44f9c45c361f1d59400441),
  [`d72b624ab`](https://github.com/getflip/swirl/commit/d72b624ab7b33bf83f32fe20e3c801f8090a936a)]:
  - @getflip/swirl-components@0.425.0

## 0.424.0

### Minor Changes

- [#1362](https://github.com/getflip/swirl/pull/1362)
  [`58cdb6d91`](https://github.com/getflip/swirl/commit/58cdb6d910d84a0a2b7ebda04f344ac7fd637745)
  Thanks [@maraikeschneider](https://github.com/maraikeschneider)! - Implement
  new `SwirlDataCellComponent` and `SwirlDataCellStackComponent`

### Patch Changes

- Updated dependencies
  [[`58cdb6d91`](https://github.com/getflip/swirl/commit/58cdb6d910d84a0a2b7ebda04f344ac7fd637745)]:
  - @getflip/swirl-components@0.424.0

## 0.423.1

### Patch Changes

- [#1365](https://github.com/getflip/swirl/pull/1365)
  [`60320a04c`](https://github.com/getflip/swirl/commit/60320a04c4429e215dd1fb4cc5154f51011844c7)
  Thanks [@paulrohrbeck](https://github.com/paulrohrbeck)! - Only add thumbnail
  hover styles for devices that support it

- Updated dependencies
  [[`60320a04c`](https://github.com/getflip/swirl/commit/60320a04c4429e215dd1fb4cc5154f51011844c7)]:
  - @getflip/swirl-components@0.423.1

## 0.423.0

### Minor Changes

- [#1363](https://github.com/getflip/swirl/pull/1363)
  [`42de30cdb`](https://github.com/getflip/swirl/commit/42de30cdb7c6aeaeb8e586cde76d4e297c721987)
  Thanks [@nunofaria11](https://github.com/nunofaria11)! - Add table column
  sunken variant

### Patch Changes

- Updated dependencies
  [[`42de30cdb`](https://github.com/getflip/swirl/commit/42de30cdb7c6aeaeb8e586cde76d4e297c721987)]:
  - @getflip/swirl-components@0.423.0

## 0.422.0

### Minor Changes

- [#1359](https://github.com/getflip/swirl/pull/1359)
  [`a2ea5dc1f`](https://github.com/getflip/swirl/commit/a2ea5dc1f7f6691334a58067bfb000cc4249cb69)
  Thanks [@maraikeschneider](https://github.com/maraikeschneider)! - Add new
  `surface-raised-50` tokens

* [#1361](https://github.com/getflip/swirl/pull/1361)
  [`f0a9b6ec6`](https://github.com/getflip/swirl/commit/f0a9b6ec6146371a70e7016db90b6d61c054b9f3)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add
  customBackdropFilter to swirl-card

### Patch Changes

- [#1361](https://github.com/getflip/swirl/pull/1361)
  [`f0a9b6ec6`](https://github.com/getflip/swirl/commit/f0a9b6ec6146371a70e7016db90b6d61c054b9f3)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Fix swirl-card
  custom background color

- Updated dependencies
  [[`a2ea5dc1f`](https://github.com/getflip/swirl/commit/a2ea5dc1f7f6691334a58067bfb000cc4249cb69),
  [`f0a9b6ec6`](https://github.com/getflip/swirl/commit/f0a9b6ec6146371a70e7016db90b6d61c054b9f3),
  [`f0a9b6ec6`](https://github.com/getflip/swirl/commit/f0a9b6ec6146371a70e7016db90b6d61c054b9f3)]:
  - @getflip/swirl-components@0.422.0

## 0.421.0

### Minor Changes

- [#1355](https://github.com/getflip/swirl/pull/1355)
  [`e6c034143`](https://github.com/getflip/swirl/commit/e6c0341430a2e5fae1d835edd9d0bb947c0e9e8f)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Add language
  icon

### Patch Changes

- Updated dependencies
  [[`e6c034143`](https://github.com/getflip/swirl/commit/e6c0341430a2e5fae1d835edd9d0bb947c0e9e8f)]:
  - @getflip/swirl-components@0.421.0

## 0.420.3

### Patch Changes

- [#1353](https://github.com/getflip/swirl/pull/1353)
  [`7a2bc484d`](https://github.com/getflip/swirl/commit/7a2bc484dd524b5a9a9dc06b466a87ce8594326f)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Fix
  `swirl-radio-group` value accessor flow

- Updated dependencies
  [[`7a2bc484d`](https://github.com/getflip/swirl/commit/7a2bc484dd524b5a9a9dc06b466a87ce8594326f)]:
  - @getflip/swirl-components@0.420.3

## 0.420.2

### Patch Changes

- [#1351](https://github.com/getflip/swirl/pull/1351)
  [`2b845c6f9`](https://github.com/getflip/swirl/commit/2b845c6f9f4dfa2cd0d1f747eb8f3b133580009b)
  Thanks [@v-escobar](https://github.com/v-escobar)! - Bump angular version to
  19.2.17

- Updated dependencies
  [[`2b845c6f9`](https://github.com/getflip/swirl/commit/2b845c6f9f4dfa2cd0d1f747eb8f3b133580009b)]:
  - @getflip/swirl-components@0.420.2

## 0.420.1

### Patch Changes

- [#1349](https://github.com/getflip/swirl/pull/1349)
  [`7a31ab807`](https://github.com/getflip/swirl/commit/7a31ab8078be6c70117a432c683f2e0bd7d55b69)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-resource-list sometimes
  trapping focus when used with "list" semantics

- Updated dependencies
  [[`7a31ab807`](https://github.com/getflip/swirl/commit/7a31ab8078be6c70117a432c683f2e0bd7d55b69)]:
  - @getflip/swirl-components@0.420.1

## 0.420.0

### Minor Changes

- [#1347](https://github.com/getflip/swirl/pull/1347)
  [`c9d7449a3`](https://github.com/getflip/swirl/commit/c9d7449a39b164edb212b6ad37fd074576ce6883)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Add section
  icon

### Patch Changes

- Updated dependencies
  [[`c9d7449a3`](https://github.com/getflip/swirl/commit/c9d7449a39b164edb212b6ad37fd074576ce6883)]:
  - @getflip/swirl-components@0.420.0

## 0.419.0

### Minor Changes

- [#1345](https://github.com/getflip/swirl/pull/1345)
  [`826b61977`](https://github.com/getflip/swirl/commit/826b619773a37a0e95ebdc92f2f5be292b78cfdb)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add swirl-aria-current prop to
  swirl-card and swirl-shell-navigation-item

### Patch Changes

- Updated dependencies
  [[`826b61977`](https://github.com/getflip/swirl/commit/826b619773a37a0e95ebdc92f2f5be292b78cfdb)]:
  - @getflip/swirl-components@0.419.0

## 0.418.0

### Minor Changes

- [#1339](https://github.com/getflip/swirl/pull/1339)
  [`6bd7798c2`](https://github.com/getflip/swirl/commit/6bd7798c2efefc6c49062710f2d65a6cc09f88bf)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - ADd
  additional Accordion functionality

* [#1344](https://github.com/getflip/swirl/pull/1344)
  [`9d113fd65`](https://github.com/getflip/swirl/commit/9d113fd65f88b945126874b0f62a6ccf8e6bd846)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "swirl-aria-current" prop to
  swirl-resource-list-item

- [#1338](https://github.com/getflip/swirl/pull/1338)
  [`3935cdf22`](https://github.com/getflip/swirl/commit/3935cdf22cb6ed871d407117e7f8f2780dc3575c)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Fix am/pm
  Input

### Patch Changes

- Updated dependencies
  [[`6bd7798c2`](https://github.com/getflip/swirl/commit/6bd7798c2efefc6c49062710f2d65a6cc09f88bf),
  [`9d113fd65`](https://github.com/getflip/swirl/commit/9d113fd65f88b945126874b0f62a6ccf8e6bd846),
  [`3935cdf22`](https://github.com/getflip/swirl/commit/3935cdf22cb6ed871d407117e7f8f2780dc3575c)]:
  - @getflip/swirl-components@0.418.0

## 0.417.0

### Minor Changes

- [#1341](https://github.com/getflip/swirl/pull/1341)
  [`597dc3fc4`](https://github.com/getflip/swirl/commit/597dc3fc4ceac8ba81216034afb73ab04ebc300f)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add forward
  icon

### Patch Changes

- Updated dependencies
  [[`597dc3fc4`](https://github.com/getflip/swirl/commit/597dc3fc4ceac8ba81216034afb73ab04ebc300f)]:
  - @getflip/swirl-components@0.417.0

## 0.416.0

### Minor Changes

- [#1337](https://github.com/getflip/swirl/pull/1337)
  [`0b61c48e4`](https://github.com/getflip/swirl/commit/0b61c48e4ce0da661a88e55860e305a080e63414)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Adjust close
  button in swirl-modal-shell

### Patch Changes

- Updated dependencies
  [[`0b61c48e4`](https://github.com/getflip/swirl/commit/0b61c48e4ce0da661a88e55860e305a080e63414)]:
  - @getflip/swirl-components@0.416.0

## 0.415.0

### Minor Changes

- [#1330](https://github.com/getflip/swirl/pull/1330)
  [`dec171a6f`](https://github.com/getflip/swirl/commit/dec171a6f813a0a8906dc32396497f44d2297195)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add translucent
  button variant

### Patch Changes

- Updated dependencies
  [[`dec171a6f`](https://github.com/getflip/swirl/commit/dec171a6f813a0a8906dc32396497f44d2297195)]:
  - @getflip/swirl-components@0.415.0

## 0.414.0

### Minor Changes

- [#1332](https://github.com/getflip/swirl/pull/1332)
  [`07f64d117`](https://github.com/getflip/swirl/commit/07f64d1171e18f2cda01ea2bf75d813ca650c8ae)
  Thanks [@maraikeschneider](https://github.com/maraikeschneider)! - Add
  `hideContentHeader` property to the SwirlConsoleLayout

### Patch Changes

- Updated dependencies
  [[`07f64d117`](https://github.com/getflip/swirl/commit/07f64d1171e18f2cda01ea2bf75d813ca650c8ae)]:
  - @getflip/swirl-components@0.414.0

## 0.413.2

### Patch Changes

- [#1331](https://github.com/getflip/swirl/pull/1331)
  [`e53dfa458`](https://github.com/getflip/swirl/commit/e53dfa458e28b01db2e4f15098545f267600b6bc)
  Thanks [@nunofaria11](https://github.com/nunofaria11)! - Fix swirl-date-input
  missing change-emit when cleared

- Updated dependencies
  [[`e53dfa458`](https://github.com/getflip/swirl/commit/e53dfa458e28b01db2e4f15098545f267600b6bc)]:
  - @getflip/swirl-components@0.413.2

## 0.413.1

### Patch Changes

- [#1328](https://github.com/getflip/swirl/pull/1328)
  [`ffb327aa1`](https://github.com/getflip/swirl/commit/ffb327aa14b066f988aae5a408b60f5b09742c2f)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Remove strange
  surrounding ring in swirl-avatar-group

* [#1328](https://github.com/getflip/swirl/pull/1328)
  [`ffb327aa1`](https://github.com/getflip/swirl/commit/ffb327aa14b066f988aae5a408b60f5b09742c2f)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Update
  checkbox-filled icon

* Updated dependencies
  [[`ffb327aa1`](https://github.com/getflip/swirl/commit/ffb327aa14b066f988aae5a408b60f5b09742c2f),
  [`ffb327aa1`](https://github.com/getflip/swirl/commit/ffb327aa14b066f988aae5a408b60f5b09742c2f)]:
  - @getflip/swirl-components@0.413.1

## 0.413.0

### Minor Changes

- [#1326](https://github.com/getflip/swirl/pull/1326)
  [`351776d0d`](https://github.com/getflip/swirl/commit/351776d0d787b1bc659e45d69631bba7c35e21af)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add
  checkbox-filled icon

### Patch Changes

- Updated dependencies
  [[`351776d0d`](https://github.com/getflip/swirl/commit/351776d0d787b1bc659e45d69631bba7c35e21af)]:
  - @getflip/swirl-components@0.413.0

## 0.412.0

### Minor Changes

- [#1324](https://github.com/getflip/swirl/pull/1324)
  [`77e9ab811`](https://github.com/getflip/swirl/commit/77e9ab811ab7f663830dc3f5576206278cd51943)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Move scroll
  container to parent in swirl-modal-shell

### Patch Changes

- [#1324](https://github.com/getflip/swirl/pull/1324)
  [`77e9ab811`](https://github.com/getflip/swirl/commit/77e9ab811ab7f663830dc3f5576206278cd51943)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Fix control
  button position in swirl-resource-list-item

- Updated dependencies
  [[`77e9ab811`](https://github.com/getflip/swirl/commit/77e9ab811ab7f663830dc3f5576206278cd51943),
  [`77e9ab811`](https://github.com/getflip/swirl/commit/77e9ab811ab7f663830dc3f5576206278cd51943)]:
  - @getflip/swirl-components@0.412.0

## 0.411.2

### Patch Changes

- [#1322](https://github.com/getflip/swirl/pull/1322)
  [`18327acf9`](https://github.com/getflip/swirl/commit/18327acf98e1c8eeed0f9835264a3fe8dbba0102)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Block clicks in
  standalone label of swirl-select

- Updated dependencies
  [[`18327acf9`](https://github.com/getflip/swirl/commit/18327acf98e1c8eeed0f9835264a3fe8dbba0102)]:
  - @getflip/swirl-components@0.411.2

## 0.411.1

### Patch Changes

- [#1320](https://github.com/getflip/swirl/pull/1320)
  [`2fc3f21e2`](https://github.com/getflip/swirl/commit/2fc3f21e28ea835bd92e320eccaf8d2957aedb68)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Adjust
  swirl-badge border color in swirl-shell-navigation-item

- Updated dependencies
  [[`2fc3f21e2`](https://github.com/getflip/swirl/commit/2fc3f21e28ea835bd92e320eccaf8d2957aedb68)]:
  - @getflip/swirl-components@0.411.1

## 0.411.0

### Minor Changes

- [#1318](https://github.com/getflip/swirl/pull/1318)
  [`4c9386b49`](https://github.com/getflip/swirl/commit/4c9386b495a2797973b91f67e54984283d31431e)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Implement
  swirl-modal-shell component

### Patch Changes

- Updated dependencies
  [[`4c9386b49`](https://github.com/getflip/swirl/commit/4c9386b495a2797973b91f67e54984283d31431e)]:
  - @getflip/swirl-components@0.411.0

## 0.410.0

### Minor Changes

- [#1316](https://github.com/getflip/swirl/pull/1316)
  [`1a311ae30`](https://github.com/getflip/swirl/commit/1a311ae30a806d25bd2941e936833c8f980451d5)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Update blur
  tokens to dimension type

### Patch Changes

- Updated dependencies
  [[`1a311ae30`](https://github.com/getflip/swirl/commit/1a311ae30a806d25bd2941e936833c8f980451d5)]:
  - @getflip/swirl-components@0.410.0

## 0.409.0

### Minor Changes

- [#1314](https://github.com/getflip/swirl/pull/1314)
  [`7e1577b5a`](https://github.com/getflip/swirl/commit/7e1577b5a281e20b7a4fe7198ef1d639246b9a46)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add home-filled
  icon

### Patch Changes

- Updated dependencies
  [[`7e1577b5a`](https://github.com/getflip/swirl/commit/7e1577b5a281e20b7a4fe7198ef1d639246b9a46)]:
  - @getflip/swirl-components@0.409.0

## 0.408.0

### Minor Changes

- [#1312](https://github.com/getflip/swirl/pull/1312)
  [`68007d000`](https://github.com/getflip/swirl/commit/68007d0009cad338476eafc57235047f39c565d7)
  Thanks [@lukasballier](https://github.com/lukasballier)! - Add translucent
  tokens and update shadow token

### Patch Changes

- Updated dependencies
  [[`68007d000`](https://github.com/getflip/swirl/commit/68007d0009cad338476eafc57235047f39c565d7)]:
  - @getflip/swirl-components@0.408.0

## 0.407.0

### Minor Changes

- [#1310](https://github.com/getflip/swirl/pull/1310)
  [`1dc0b8789`](https://github.com/getflip/swirl/commit/1dc0b87892e038e55b5058a3f4166e0583e21239)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add max-width prop to
  swirl-tooltip

### Patch Changes

- Updated dependencies
  [[`1dc0b8789`](https://github.com/getflip/swirl/commit/1dc0b87892e038e55b5058a3f4166e0583e21239)]:
  - @getflip/swirl-components@0.407.0

## 0.406.0

### Minor Changes

- [#1307](https://github.com/getflip/swirl/pull/1307)
  [`c23d142b6`](https://github.com/getflip/swirl/commit/c23d142b66f7060adc43148530757604d5888ed7)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Fix popovers
  flickering when closed

### Patch Changes

- Updated dependencies
  [[`c23d142b6`](https://github.com/getflip/swirl/commit/c23d142b66f7060adc43148530757604d5888ed7)]:
  - @getflip/swirl-components@0.406.0

## 0.405.0

### Minor Changes

- [#1303](https://github.com/getflip/swirl/pull/1303)
  [`0ac43717c`](https://github.com/getflip/swirl/commit/0ac43717c4418298a4f818ecb83ac2837292e44c)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Replace isPromo
  prop with intent and trigger in swirl-tooltip

### Patch Changes

- Updated dependencies
  [[`0ac43717c`](https://github.com/getflip/swirl/commit/0ac43717c4418298a4f818ecb83ac2837292e44c)]:
  - @getflip/swirl-components@0.405.0

## 0.404.0

### Minor Changes

- [#1302](https://github.com/getflip/swirl/pull/1302)
  [`cb285a988`](https://github.com/getflip/swirl/commit/cb285a988f75fe777e3646e18f3388af09efe227)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add label
  tooltip to swirl-resource-list-item

### Patch Changes

- Updated dependencies
  [[`cb285a988`](https://github.com/getflip/swirl/commit/cb285a988f75fe777e3646e18f3388af09efe227)]:
  - @getflip/swirl-components@0.404.0

## 0.403.0

### Minor Changes

- [#1304](https://github.com/getflip/swirl/pull/1304)
  [`422e0d83d`](https://github.com/getflip/swirl/commit/422e0d83d28e2bae23d8aa809c12626189d52a2a)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! -
  `swirl-popover-trigger` clicks now toggle the popovers instead of only opening
  them

### Patch Changes

- Updated dependencies
  [[`422e0d83d`](https://github.com/getflip/swirl/commit/422e0d83d28e2bae23d8aa809c12626189d52a2a)]:
  - @getflip/swirl-components@0.403.0

## 0.402.0

### Minor Changes

- [#1296](https://github.com/getflip/swirl/pull/1296)
  [`08be55b55`](https://github.com/getflip/swirl/commit/08be55b55792e9cdb4ea0178a49d372565ecbb9a)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Remove
  sidebar from shell layout

### Patch Changes

- Updated dependencies
  [[`08be55b55`](https://github.com/getflip/swirl/commit/08be55b55792e9cdb4ea0178a49d372565ecbb9a)]:
  - @getflip/swirl-components@0.402.0

## 0.401.0

### Minor Changes

- [#1300](https://github.com/getflip/swirl/pull/1300)
  [`7c7659972`](https://github.com/getflip/swirl/commit/7c76599722e39754bec8e4964cab80c86ff5e9e1)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Add boundary
  padding to swirl-popover's shift

### Patch Changes

- [#1298](https://github.com/getflip/swirl/pull/1298)
  [`a38524a34`](https://github.com/getflip/swirl/commit/a38524a3452de9972994cfa471fc204b670d1ea9)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Autoselect
  readonly swirl-text-input

- Updated dependencies
  [[`7c7659972`](https://github.com/getflip/swirl/commit/7c76599722e39754bec8e4964cab80c86ff5e9e1),
  [`a38524a34`](https://github.com/getflip/swirl/commit/a38524a3452de9972994cfa471fc204b670d1ea9)]:
  - @getflip/swirl-components@0.401.0

## 0.400.0

### Minor Changes

- [#1294](https://github.com/getflip/swirl/pull/1294)
  [`9d5e834ca`](https://github.com/getflip/swirl/commit/9d5e834ca27d9c6ece643c96e5bab17ccab4bf10)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add clear event
  to swirl-search

### Patch Changes

- Updated dependencies
  [[`9d5e834ca`](https://github.com/getflip/swirl/commit/9d5e834ca27d9c6ece643c96e5bab17ccab4bf10)]:
  - @getflip/swirl-components@0.400.0

## 0.399.1

### Patch Changes

- [#1292](https://github.com/getflip/swirl/pull/1292)
  [`7b2c0d1e0`](https://github.com/getflip/swirl/commit/7b2c0d1e05d01e2e576225944be1209927636ee7)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Use a contrasting avatar
  background color when used inside a hovered or pressed card
- Updated dependencies
  [[`7b2c0d1e0`](https://github.com/getflip/swirl/commit/7b2c0d1e05d01e2e576225944be1209927636ee7)]:
  - @getflip/swirl-components@0.399.1

## 0.399.0

### Minor Changes

- [#1290](https://github.com/getflip/swirl/pull/1290)
  [`7018c51d7`](https://github.com/getflip/swirl/commit/7018c51d78a16a4128db53224c5baa15ad6f2933)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Adjust compact
  variant styles in swirl-resource-list-item

### Patch Changes

- Updated dependencies
  [[`7018c51d7`](https://github.com/getflip/swirl/commit/7018c51d78a16a4128db53224c5baa15ad6f2933)]:
  - @getflip/swirl-components@0.399.0

## 0.398.0

### Minor Changes

- [#1288](https://github.com/getflip/swirl/pull/1288)
  [`6c52517ec`](https://github.com/getflip/swirl/commit/6c52517eca1a1d80512e880aa377b04ee3b6e153)
  Thanks [@maraikeschneider](https://github.com/maraikeschneider)! - Add
  `clearable` prop and `ghost` variant to SwirlSearch

### Patch Changes

- Updated dependencies
  [[`6c52517ec`](https://github.com/getflip/swirl/commit/6c52517eca1a1d80512e880aa377b04ee3b6e153)]:
  - @getflip/swirl-components@0.398.0

## 0.397.2

### Patch Changes

- [#1286](https://github.com/getflip/swirl/pull/1286)
  [`640a70ef3`](https://github.com/getflip/swirl/commit/640a70ef318451ca441bfb0eaa2650a4ed6fb302)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Add
  border-color to pressed swirl-chip

- Updated dependencies
  [[`640a70ef3`](https://github.com/getflip/swirl/commit/640a70ef318451ca441bfb0eaa2650a4ed6fb302)]:
  - @getflip/swirl-components@0.397.2

## 0.397.1

### Patch Changes

- [#1282](https://github.com/getflip/swirl/pull/1282)
  [`60466922e`](https://github.com/getflip/swirl/commit/60466922e32000b7e8bf82c7c2bfc26bf53dd7d1)
  Thanks [@v-escobar](https://github.com/v-escobar)! - Add support for day
  period on time-input component

- Updated dependencies
  [[`60466922e`](https://github.com/getflip/swirl/commit/60466922e32000b7e8bf82c7c2bfc26bf53dd7d1)]:
  - @getflip/swirl-components@0.397.1

## 0.397.0

### Minor Changes

- [#1283](https://github.com/getflip/swirl/pull/1283)
  [`dcee7dcbe`](https://github.com/getflip/swirl/commit/dcee7dcbe2a9b3b8f22180ebb761ef19fc7fb867)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "cursor" prop to swirl-button

### Patch Changes

- Updated dependencies
  [[`dcee7dcbe`](https://github.com/getflip/swirl/commit/dcee7dcbe2a9b3b8f22180ebb761ef19fc7fb867)]:
  - @getflip/swirl-components@0.397.0

## 0.396.0

### Minor Changes

- [#1278](https://github.com/getflip/swirl/pull/1278)
  [`fd0bdb1af`](https://github.com/getflip/swirl/commit/fd0bdb1af5838be7997eec6a3278349da0a0edc6)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "hide-label" prop to
  swirl-tag

### Patch Changes

- Updated dependencies
  [[`fd0bdb1af`](https://github.com/getflip/swirl/commit/fd0bdb1af5838be7997eec6a3278349da0a0edc6)]:
  - @getflip/swirl-components@0.396.0

## 0.395.0

### Minor Changes

- [#1276](https://github.com/getflip/swirl/pull/1276)
  [`777ca6239`](https://github.com/getflip/swirl/commit/777ca62390d8c344217d464e83d9b37ed29a2698)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add cleared
  event to swirl-text-input

* [#1276](https://github.com/getflip/swirl/pull/1276)
  [`777ca6239`](https://github.com/getflip/swirl/commit/777ca62390d8c344217d464e83d9b37ed29a2698)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add
  showCharacterCounterNearLimit prop to swirl-text-input

- [#1276](https://github.com/getflip/swirl/pull/1276)
  [`777ca6239`](https://github.com/getflip/swirl/commit/777ca62390d8c344217d464e83d9b37ed29a2698)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Allow clear
  button to be shown together with character count in swirl-text-input

### Patch Changes

- Updated dependencies
  [[`777ca6239`](https://github.com/getflip/swirl/commit/777ca62390d8c344217d464e83d9b37ed29a2698),
  [`777ca6239`](https://github.com/getflip/swirl/commit/777ca62390d8c344217d464e83d9b37ed29a2698),
  [`777ca6239`](https://github.com/getflip/swirl/commit/777ca62390d8c344217d464e83d9b37ed29a2698)]:
  - @getflip/swirl-components@0.395.0

## 0.394.1

### Patch Changes

- [#1274](https://github.com/getflip/swirl/pull/1274)
  [`ebf651743`](https://github.com/getflip/swirl/commit/ebf651743f3a6d6e89d075e0837434f2524fb057)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Prevent primary modal content
  from displacing secondary content

- Updated dependencies
  [[`ebf651743`](https://github.com/getflip/swirl/commit/ebf651743f3a6d6e89d075e0837434f2524fb057)]:
  - @getflip/swirl-components@0.394.1

## 0.394.0

### Minor Changes

- [#1272](https://github.com/getflip/swirl/pull/1272)
  [`2df4752a7`](https://github.com/getflip/swirl/commit/2df4752a7df83abf3351ac96c23004aad6ded1da)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add semantics
  prop to swirl-avatar-group

### Patch Changes

- Updated dependencies
  [[`2df4752a7`](https://github.com/getflip/swirl/commit/2df4752a7df83abf3351ac96c23004aad6ded1da)]:
  - @getflip/swirl-components@0.394.0

## 0.393.0

### Minor Changes

- [#1270](https://github.com/getflip/swirl/pull/1270)
  [`674463b03`](https://github.com/getflip/swirl/commit/674463b032a3bf6058661e9d508a339238d3c705)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add trailing
  slot to swirl-accordion-item

### Patch Changes

- Updated dependencies
  [[`674463b03`](https://github.com/getflip/swirl/commit/674463b032a3bf6058661e9d508a339238d3c705)]:
  - @getflip/swirl-components@0.393.0

## 0.392.0

### Minor Changes

- [#1268](https://github.com/getflip/swirl/pull/1268)
  [`7d47b96ed`](https://github.com/getflip/swirl/commit/7d47b96edca92ce71fb09240599a8e8ae2a6a3f0)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Add isPromo
  prop to swirl-tooltip. Add shift paddings.

### Patch Changes

- Updated dependencies
  [[`7d47b96ed`](https://github.com/getflip/swirl/commit/7d47b96edca92ce71fb09240599a8e8ae2a6a3f0)]:
  - @getflip/swirl-components@0.392.0

## 0.391.0

### Minor Changes

- [#1266](https://github.com/getflip/swirl/pull/1266)
  [`826ddfc6d`](https://github.com/getflip/swirl/commit/826ddfc6d2e1d2c84d8473c42c20d35136ed0cde)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add neutral
  color to swirl-avatar

### Patch Changes

- Updated dependencies
  [[`826ddfc6d`](https://github.com/getflip/swirl/commit/826ddfc6d2e1d2c84d8473c42c20d35136ed0cde)]:
  - @getflip/swirl-components@0.391.0

## 0.390.0

### Minor Changes

- [#1263](https://github.com/getflip/swirl/pull/1263)
  [`dce133942`](https://github.com/getflip/swirl/commit/dce133942f9a62ef17f7482b4d8ccf41906eaae2)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Add readonly
  state to swirl-text-input, swirl-date-input, swirl-time-input,
  swirl-color-input. Adjust disabled and readonly styles of swirl-form-control.

### Patch Changes

- Updated dependencies
  [[`dce133942`](https://github.com/getflip/swirl/commit/dce133942f9a62ef17f7482b4d8ccf41906eaae2)]:
  - @getflip/swirl-components@0.390.0

## 0.389.1

### Patch Changes

- [#1260](https://github.com/getflip/swirl/pull/1260)
  [`231f55085`](https://github.com/getflip/swirl/commit/231f550854f5a418f2fe803f6f1f9120b2e2a82b)
  Thanks [@danizep](https://github.com/danizep)! - Add semantics prop to
  separator and fix a11y issue on SwirlResourceListSection with separator
- Updated dependencies
  [[`231f55085`](https://github.com/getflip/swirl/commit/231f550854f5a418f2fe803f6f1f9120b2e2a82b)]:
  - @getflip/swirl-components@0.389.1

## 0.389.0

### Minor Changes

- [#1259](https://github.com/getflip/swirl/pull/1259)
  [`a1b0e6ee7`](https://github.com/getflip/swirl/commit/a1b0e6ee72fe5bcb71d3ed16a835e06cbca308ed)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Allow custom
  Sizes for Shell Nav Items

### Patch Changes

- Updated dependencies
  [[`a1b0e6ee7`](https://github.com/getflip/swirl/commit/a1b0e6ee72fe5bcb71d3ed16a835e06cbca308ed)]:
  - @getflip/swirl-components@0.389.0

## 0.388.0

### Minor Changes

- [#1258](https://github.com/getflip/swirl/pull/1258)
  [`8ae031c09`](https://github.com/getflip/swirl/commit/8ae031c0989ab20ba657ec1a7327984ca2deda98)
  Thanks [@nunofaria11](https://github.com/nunofaria11)! - All swirl-tag
  variants now have the same size

### Patch Changes

- Updated dependencies
  [[`8ae031c09`](https://github.com/getflip/swirl/commit/8ae031c0989ab20ba657ec1a7327984ca2deda98)]:
  - @getflip/swirl-components@0.388.0

## 0.387.0

### Minor Changes

- [#1252](https://github.com/getflip/swirl/pull/1252)
  [`c033a3022`](https://github.com/getflip/swirl/commit/c033a3022d8a2febbe35e47e21a83a2b7f3edb79)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Use
  focus-visible instead of focus for swirl resource list items

### Patch Changes

- Updated dependencies
  [[`c033a3022`](https://github.com/getflip/swirl/commit/c033a3022d8a2febbe35e47e21a83a2b7f3edb79)]:
  - @getflip/swirl-components@0.387.0

## 0.386.0

### Minor Changes

- [#1253](https://github.com/getflip/swirl/pull/1253)
  [`421cdd122`](https://github.com/getflip/swirl/commit/421cdd1220b7b8e9274b80cdda39910e5cee7bdf)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "openPicker" method to
  swirl-date-input

### Patch Changes

- Updated dependencies
  [[`421cdd122`](https://github.com/getflip/swirl/commit/421cdd1220b7b8e9274b80cdda39910e5cee7bdf)]:
  - @getflip/swirl-components@0.386.0

## 0.385.0

### Minor Changes

- [#1250](https://github.com/getflip/swirl/pull/1250)
  [`c4a08f430`](https://github.com/getflip/swirl/commit/c4a08f4307cc7a8e0d4e438b8f64cd5788c0607e)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Extend Swirl
  Symbols

### Patch Changes

- Updated dependencies
  [[`c4a08f430`](https://github.com/getflip/swirl/commit/c4a08f4307cc7a8e0d4e438b8f64cd5788c0607e)]:
  - @getflip/swirl-components@0.385.0

## 0.384.0

### Minor Changes

- [#1246](https://github.com/getflip/swirl/pull/1246)
  [`1fdc6e6df`](https://github.com/getflip/swirl/commit/1fdc6e6df8679c896ef28096bcf39c7bf2d5af17)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Update
  available swirl symbol sizes

### Patch Changes

- Updated dependencies
  [[`1fdc6e6df`](https://github.com/getflip/swirl/commit/1fdc6e6df8679c896ef28096bcf39c7bf2d5af17)]:
  - @getflip/swirl-components@0.384.0

## 0.383.0

### Minor Changes

- [#1247](https://github.com/getflip/swirl/pull/1247)
  [`3f9fcd342`](https://github.com/getflip/swirl/commit/3f9fcd342b4e9822a982ddbbd195608fc32a05ed)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "hide-description" prop to
  swirl-switch

### Patch Changes

- [#1247](https://github.com/getflip/swirl/pull/1247)
  [`3f9fcd342`](https://github.com/getflip/swirl/commit/3f9fcd342b4e9822a982ddbbd195608fc32a05ed)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-switch width if no
  visual label or description is present

- Updated dependencies
  [[`3f9fcd342`](https://github.com/getflip/swirl/commit/3f9fcd342b4e9822a982ddbbd195608fc32a05ed),
  [`3f9fcd342`](https://github.com/getflip/swirl/commit/3f9fcd342b4e9822a982ddbbd195608fc32a05ed)]:
  - @getflip/swirl-components@0.383.0

## 0.382.0

### Minor Changes

- [#1244](https://github.com/getflip/swirl/pull/1244)
  [`9afd52e95`](https://github.com/getflip/swirl/commit/9afd52e95ec50d26533f9b8d79e7742949b98b75)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add optional suffix to
  swirl-tab-bar tabs

### Patch Changes

- Updated dependencies
  [[`9afd52e95`](https://github.com/getflip/swirl/commit/9afd52e95ec50d26533f9b8d79e7742949b98b75)]:
  - @getflip/swirl-components@0.382.0

## 0.381.1

### Patch Changes

- [#1242](https://github.com/getflip/swirl/pull/1242)
  [`5c4c3ec0e`](https://github.com/getflip/swirl/commit/5c4c3ec0ebf57fecf2812334ebf84d837560f3bf)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Fix background
  color in swirl-resource-list-item

- Updated dependencies
  [[`5c4c3ec0e`](https://github.com/getflip/swirl/commit/5c4c3ec0ebf57fecf2812334ebf84d837560f3bf)]:
  - @getflip/swirl-components@0.381.1

## 0.381.0

### Minor Changes

- [#1239](https://github.com/getflip/swirl/pull/1239)
  [`771770686`](https://github.com/getflip/swirl/commit/771770686dc8aae4eb01f16dd585c206b14bd32e)
  Thanks [@danizep](https://github.com/danizep)! - Add disabled text color to
  SwirlText

### Patch Changes

- Updated dependencies
  [[`771770686`](https://github.com/getflip/swirl/commit/771770686dc8aae4eb01f16dd585c206b14bd32e)]:
  - @getflip/swirl-components@0.381.0

## 0.380.0

### Minor Changes

- [#1237](https://github.com/getflip/swirl/pull/1237)
  [`34c051f03`](https://github.com/getflip/swirl/commit/34c051f031b6e567e548fb48af9d411ed5c0c28c)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add strong
  intent to swirl-badge

### Patch Changes

- Updated dependencies
  [[`34c051f03`](https://github.com/getflip/swirl/commit/34c051f031b6e567e548fb48af9d411ed5c0c28c)]:
  - @getflip/swirl-components@0.380.0

## 0.379.4

### Patch Changes

- [#1234](https://github.com/getflip/swirl/pull/1234)
  [`f4dd56412`](https://github.com/getflip/swirl/commit/f4dd56412d3fe4d4d976297f31c588885d5bb12b)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix jitter issue of hovered
  swirl-resource-list-item

* [#1235](https://github.com/getflip/swirl/pull/1235)
  [`6daf2bf05`](https://github.com/getflip/swirl/commit/6daf2bf05efd08f3a8a6e1feb50f233683c5842a)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Remove
  --swirl-ghost-button-background-default token override in
  swirl-resource-list-item

* Updated dependencies
  [[`f4dd56412`](https://github.com/getflip/swirl/commit/f4dd56412d3fe4d4d976297f31c588885d5bb12b),
  [`6daf2bf05`](https://github.com/getflip/swirl/commit/6daf2bf05efd08f3a8a6e1feb50f233683c5842a)]:
  - @getflip/swirl-components@0.379.4

## 0.379.3

### Patch Changes

- [#1232](https://github.com/getflip/swirl/pull/1232)
  [`9e66219ea`](https://github.com/getflip/swirl/commit/9e66219ea23ed383ca8e4f959509415ed0772caf)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Adjust z-index
  in swirl-app-layout

- Updated dependencies
  [[`9e66219ea`](https://github.com/getflip/swirl/commit/9e66219ea23ed383ca8e4f959509415ed0772caf)]:
  - @getflip/swirl-components@0.379.3

## 0.379.2

### Patch Changes

- [#1230](https://github.com/getflip/swirl/pull/1230)
  [`d07d943e1`](https://github.com/getflip/swirl/commit/d07d943e1c2f8539829411129c14930b7052df48)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Adjust
  swirl-resource-list-item styles

- Updated dependencies
  [[`d07d943e1`](https://github.com/getflip/swirl/commit/d07d943e1c2f8539829411129c14930b7052df48)]:
  - @getflip/swirl-components@0.379.2

## 0.379.1

### Patch Changes

- [#1229](https://github.com/getflip/swirl/pull/1229)
  [`6953bc2bf`](https://github.com/getflip/swirl/commit/6953bc2bf08320dc632a94813fe95d325488e722)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Show control
  button when gif is paused in swirl-image-grid-item

* [#1227](https://github.com/getflip/swirl/pull/1227)
  [`1ff2754e2`](https://github.com/getflip/swirl/commit/1ff2754e2086af65a7f51df1015a8e698e493a6a)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Fix
  swirl-resource-list-item control slot

* Updated dependencies
  [[`6953bc2bf`](https://github.com/getflip/swirl/commit/6953bc2bf08320dc632a94813fe95d325488e722),
  [`1ff2754e2`](https://github.com/getflip/swirl/commit/1ff2754e2086af65a7f51df1015a8e698e493a6a)]:
  - @getflip/swirl-components@0.379.1

## 0.379.0

### Minor Changes

- [#1224](https://github.com/getflip/swirl/pull/1224)
  [`34f9a7ae9`](https://github.com/getflip/swirl/commit/34f9a7ae99a973fc84e9127b13a8a4f08781882f)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Whitelist supported image formats
  in the swirl-file-viewer

### Patch Changes

- Updated dependencies
  [[`34f9a7ae9`](https://github.com/getflip/swirl/commit/34f9a7ae99a973fc84e9127b13a8a4f08781882f)]:
  - @getflip/swirl-components@0.379.0

## 0.378.0

### Minor Changes

- [#1222](https://github.com/getflip/swirl/pull/1222)
  [`3e7868b10`](https://github.com/getflip/swirl/commit/3e7868b101d10d7c895025ded7216830c25eb30f)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Adjust hover
  behavior in swirl-resource-list-item

* [#1223](https://github.com/getflip/swirl/pull/1223)
  [`6249a45a8`](https://github.com/getflip/swirl/commit/6249a45a84cfb570a6bd2c9effcdade7cd460465)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Improve gif
  controls in swirl-image-grid-item

### Patch Changes

- Updated dependencies
  [[`3e7868b10`](https://github.com/getflip/swirl/commit/3e7868b101d10d7c895025ded7216830c25eb30f),
  [`6249a45a8`](https://github.com/getflip/swirl/commit/6249a45a84cfb570a6bd2c9effcdade7cd460465)]:
  - @getflip/swirl-components@0.378.0

## 0.377.0

### Minor Changes

- [#1220](https://github.com/getflip/swirl/pull/1220)
  [`f524690fe`](https://github.com/getflip/swirl/commit/f524690fe4be8491ed402990e6a4440afbd1ba1c)
  Thanks [@nunofaria11](https://github.com/nunofaria11)! - Add person-check icon

### Patch Changes

- Updated dependencies
  [[`f524690fe`](https://github.com/getflip/swirl/commit/f524690fe4be8491ed402990e6a4440afbd1ba1c)]:
  - @getflip/swirl-components@0.377.0

## 0.376.0

### Minor Changes

- [#1218](https://github.com/getflip/swirl/pull/1218)
  [`5962420cb`](https://github.com/getflip/swirl/commit/5962420cb283f5ab1e0c61fb4fc6e9de2a00e3b8)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Add EmojiSymbol
  icon

### Patch Changes

- Updated dependencies
  [[`5962420cb`](https://github.com/getflip/swirl/commit/5962420cb283f5ab1e0c61fb4fc6e9de2a00e3b8)]:
  - @getflip/swirl-components@0.376.0

## 0.375.0

### Minor Changes

- [#1216](https://github.com/getflip/swirl/pull/1216)
  [`de8f31cd8`](https://github.com/getflip/swirl/commit/de8f31cd8f196504321c3b5ffd6642023ea944cd)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add constrained
  prop to constrain size in swirl-date-picker

### Patch Changes

- Updated dependencies
  [[`de8f31cd8`](https://github.com/getflip/swirl/commit/de8f31cd8f196504321c3b5ffd6642023ea944cd)]:
  - @getflip/swirl-components@0.375.0

## 0.374.0

### Minor Changes

- [`b7a52703b`](https://github.com/getflip/swirl/commit/b7a52703be97be981e07812dd91129abf04c6473) -
  Fix Layered Menu Box Shadow

### Patch Changes

- Updated dependencies
  [[`b7a52703b`](https://github.com/getflip/swirl/commit/b7a52703be97be981e07812dd91129abf04c6473)]:
  - @getflip/swirl-components@0.374.0

## 0.373.1

### Patch Changes

- [#1213](https://github.com/getflip/swirl/pull/1213)
  [`e1b66b21a`](https://github.com/getflip/swirl/commit/e1b66b21a203fa74a46488a5826fd6d6d69b6261)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Fix header
  overflow in swirl-pdf-reader

- Updated dependencies
  [[`e1b66b21a`](https://github.com/getflip/swirl/commit/e1b66b21a203fa74a46488a5826fd6d6d69b6261)]:
  - @getflip/swirl-components@0.373.1

## 0.373.0

### Minor Changes

- [#1211](https://github.com/getflip/swirl/pull/1211)
  [`d3ea0998a`](https://github.com/getflip/swirl/commit/d3ea0998ad28542bb6a0bbec76668a8422af8a11)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "critical" color to
  swirl-separator

### Patch Changes

- Updated dependencies
  [[`d3ea0998a`](https://github.com/getflip/swirl/commit/d3ea0998ad28542bb6a0bbec76668a8422af8a11)]:
  - @getflip/swirl-components@0.373.0

## 0.372.0

### Minor Changes

- [#1209](https://github.com/getflip/swirl/pull/1209)
  [`e60527e66`](https://github.com/getflip/swirl/commit/e60527e66967a684ad9b6af8c2ff2cdea9839324)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - BREAKING:
  Change allowHtml default value to false in swirl-resource-list-item

### Patch Changes

- Updated dependencies
  [[`e60527e66`](https://github.com/getflip/swirl/commit/e60527e66967a684ad9b6af8c2ff2cdea9839324)]:
  - @getflip/swirl-components@0.372.0

## 0.371.0

### Minor Changes

- [#1206](https://github.com/getflip/swirl/pull/1206)
  [`726655d03`](https://github.com/getflip/swirl/commit/726655d0330ae3c54a997dbd54467dd41a709de3)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "show-heading" prop to
  swirl-app-bar

### Patch Changes

- Updated dependencies
  [[`726655d03`](https://github.com/getflip/swirl/commit/726655d0330ae3c54a997dbd54467dd41a709de3)]:
  - @getflip/swirl-components@0.371.0

## 0.370.1

### Patch Changes

- [#1205](https://github.com/getflip/swirl/pull/1205)
  [`7f4e72d7f`](https://github.com/getflip/swirl/commit/7f4e72d7f8ff40e22e3b91f14cfee1fcd3df3dde)
  Thanks [@maraikeschneider](https://github.com/maraikeschneider)! - Fix
  content-container height of SwirlConsoleLayout

- Updated dependencies
  [[`7f4e72d7f`](https://github.com/getflip/swirl/commit/7f4e72d7f8ff40e22e3b91f14cfee1fcd3df3dde)]:
  - @getflip/swirl-components@0.370.1

## 0.370.0

### Minor Changes

- [#1203](https://github.com/getflip/swirl/pull/1203)
  [`40260430f`](https://github.com/getflip/swirl/commit/40260430f40a0b03c719221eab3faf2749f41801)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Show right
  controls in small viewports when heading is not present in swirl-app-bar

### Patch Changes

- Updated dependencies
  [[`40260430f`](https://github.com/getflip/swirl/commit/40260430f40a0b03c719221eab3faf2749f41801)]:
  - @getflip/swirl-components@0.370.0

## 0.369.0

### Minor Changes

- [#1201](https://github.com/getflip/swirl/pull/1201)
  [`4f47190c1`](https://github.com/getflip/swirl/commit/4f47190c1a01a44b9ceefbac9e193ead24c4263b)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Change edit
  icon

### Patch Changes

- [#1199](https://github.com/getflip/swirl/pull/1199)
  [`fcd4025f2`](https://github.com/getflip/swirl/commit/fcd4025f2d87a14b2fc08d8c1e6634602ba29a05)
  Thanks [@maraikeschneider](https://github.com/maraikeschneider)! - Adjust
  spacing for SwirlTreeNavigationItem and width of SwirlConsoleLayout

* [#1200](https://github.com/getflip/swirl/pull/1200)
  [`09be1b145`](https://github.com/getflip/swirl/commit/09be1b145f70e82b611ec154adef4348b9c20a87)
  Thanks [@maraikeschneider](https://github.com/maraikeschneider)! - Show
  scrollbar only for content (not appBar) and prevent layout jumps in
  SwirlConsoleLayout
* Updated dependencies
  [[`4f47190c1`](https://github.com/getflip/swirl/commit/4f47190c1a01a44b9ceefbac9e193ead24c4263b),
  [`fcd4025f2`](https://github.com/getflip/swirl/commit/fcd4025f2d87a14b2fc08d8c1e6634602ba29a05),
  [`09be1b145`](https://github.com/getflip/swirl/commit/09be1b145f70e82b611ec154adef4348b9c20a87)]:
  - @getflip/swirl-components@0.369.0

## 0.368.1

### Patch Changes

- [#1198](https://github.com/getflip/swirl/pull/1198)
  [`aa161f898`](https://github.com/getflip/swirl/commit/aa161f89813919db141771df5e89fa2802106fd8)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-avatar-group layouting
  issue

* [#1190](https://github.com/getflip/swirl/pull/1190)
  [`39ce274d7`](https://github.com/getflip/swirl/commit/39ce274d78725161b2c78a629d0849a0bdcd2edf)
  Thanks [@maraikeschneider](https://github.com/maraikeschneider)! - Fix dynamic
  slot detection in SwirlConsoleLayout

* Updated dependencies
  [[`aa161f898`](https://github.com/getflip/swirl/commit/aa161f89813919db141771df5e89fa2802106fd8),
  [`39ce274d7`](https://github.com/getflip/swirl/commit/39ce274d78725161b2c78a629d0849a0bdcd2edf)]:
  - @getflip/swirl-components@0.368.1

## 0.368.0

### Minor Changes

- [#1195](https://github.com/getflip/swirl/pull/1195)
  [`6f2f3af19`](https://github.com/getflip/swirl/commit/6f2f3af1911851df599e69be57fb923bcd5fe7a9)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Allow swirl-avatar-group to be
  used with nested avatars (e.g. nested in a tooltip)

### Patch Changes

- Updated dependencies
  [[`6f2f3af19`](https://github.com/getflip/swirl/commit/6f2f3af1911851df599e69be57fb923bcd5fe7a9)]:
  - @getflip/swirl-components@0.368.0

## 0.367.0

### Minor Changes

- [#1193](https://github.com/getflip/swirl/pull/1193)
  [`51c573cdb`](https://github.com/getflip/swirl/commit/51c573cdb45780619241fc81278e684b8de96484)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add optional "label" prop to
  swirl-avatar-group

### Patch Changes

- Updated dependencies
  [[`51c573cdb`](https://github.com/getflip/swirl/commit/51c573cdb45780619241fc81278e684b8de96484)]:
  - @getflip/swirl-components@0.367.0

## 0.366.0

### Minor Changes

- [#1191](https://github.com/getflip/swirl/pull/1191)
  [`c61136d50`](https://github.com/getflip/swirl/commit/c61136d50cd2da7b2934e55836cdc54d2fc191cf)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "horizontal"
  swirl-avatar-group variant

### Patch Changes

- Updated dependencies
  [[`c61136d50`](https://github.com/getflip/swirl/commit/c61136d50cd2da7b2934e55836cdc54d2fc191cf)]:
  - @getflip/swirl-components@0.366.0

## 0.365.1

### Patch Changes

- [#1188](https://github.com/getflip/swirl/pull/1188)
  [`3e57ec157`](https://github.com/getflip/swirl/commit/3e57ec157ac11c8eb11b91bf84f8797d3f7aff52)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Adjust
  swirl-avatar 2xl sizes

- Updated dependencies
  [[`3e57ec157`](https://github.com/getflip/swirl/commit/3e57ec157ac11c8eb11b91bf84f8797d3f7aff52)]:
  - @getflip/swirl-components@0.365.1

## 0.365.0

### Minor Changes

- [#1184](https://github.com/getflip/swirl/pull/1184)
  [`736d3ef4`](https://github.com/getflip/swirl/commit/736d3ef4ff5b7105b1e57aa9cbba17e00aa48130)
  Thanks [@maraikeschneider](https://github.com/maraikeschneider)! - Add slots
  for custom app-bar and footer in SwirlConsoleLayout

### Patch Changes

- [#1186](https://github.com/getflip/swirl/pull/1186)
  [`bfce6e07`](https://github.com/getflip/swirl/commit/bfce6e076550738a1739d5daa6af3e2f8941fd4b)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Fix focus in
  swirl-option-list

- Updated dependencies
  [[`736d3ef4`](https://github.com/getflip/swirl/commit/736d3ef4ff5b7105b1e57aa9cbba17e00aa48130),
  [`bfce6e07`](https://github.com/getflip/swirl/commit/bfce6e076550738a1739d5daa6af3e2f8941fd4b)]:
  - @getflip/swirl-components@0.365.0

## 0.364.0

### Minor Changes

- [#1183](https://github.com/getflip/swirl/pull/1183)
  [`617f4f7c`](https://github.com/getflip/swirl/commit/617f4f7cf42f32176ff4597fea021527db535599)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Improve
  keyboard navigation in swirl-option-list

* [#1183](https://github.com/getflip/swirl/pull/1183)
  [`617f4f7c`](https://github.com/getflip/swirl/commit/617f4f7cf42f32176ff4597fea021527db535599)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add select all
  option to swirl-option-list

### Patch Changes

- Updated dependencies
  [[`617f4f7c`](https://github.com/getflip/swirl/commit/617f4f7cf42f32176ff4597fea021527db535599),
  [`617f4f7c`](https://github.com/getflip/swirl/commit/617f4f7cf42f32176ff4597fea021527db535599)]:
  - @getflip/swirl-components@0.364.0

## 0.363.6

### Patch Changes

- [#1181](https://github.com/getflip/swirl/pull/1181)
  [`5d287ef3`](https://github.com/getflip/swirl/commit/5d287ef385ef7f893241fed74c54cecce350ab1c)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Adjust
  swirl-option-list-item avatar slot

- Updated dependencies
  [[`5d287ef3`](https://github.com/getflip/swirl/commit/5d287ef385ef7f893241fed74c54cecce350ab1c)]:
  - @getflip/swirl-components@0.363.6

## 0.363.5

### Patch Changes

- [#1179](https://github.com/getflip/swirl/pull/1179)
  [`e5114daa`](https://github.com/getflip/swirl/commit/e5114daa91ec693533beb512bfe0057f74d1b5c1)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add title
  attribute to swirl-shell-navigation-item

- Updated dependencies
  [[`e5114daa`](https://github.com/getflip/swirl/commit/e5114daa91ec693533beb512bfe0057f74d1b5c1)]:
  - @getflip/swirl-components@0.363.5

## 0.363.4

### Patch Changes

- [#1177](https://github.com/getflip/swirl/pull/1177)
  [`5fdf1bf5`](https://github.com/getflip/swirl/commit/5fdf1bf54aa7f19866b1fcf8bca1fdcde30809a2)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix runtime error when trying to
  close a modal that has already been detached from DOM
- Updated dependencies
  [[`5fdf1bf5`](https://github.com/getflip/swirl/commit/5fdf1bf54aa7f19866b1fcf8bca1fdcde30809a2)]:
  - @getflip/swirl-components@0.363.4

## 0.363.3

### Patch Changes

- [#1175](https://github.com/getflip/swirl/pull/1175)
  [`29a5f29b`](https://github.com/getflip/swirl/commit/29a5f29bb6fc91a8031958fa2f2608408b4f5e0a)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Correctly update the masked value
  of the swirl-time-input

- Updated dependencies
  [[`29a5f29b`](https://github.com/getflip/swirl/commit/29a5f29bb6fc91a8031958fa2f2608408b4f5e0a)]:
  - @getflip/swirl-components@0.363.3

## 0.363.2

### Patch Changes

- [#1173](https://github.com/getflip/swirl/pull/1173)
  [`c5bb1d8c`](https://github.com/getflip/swirl/commit/c5bb1d8c6046be1749645bb179c279a4ae07ea55)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Fix drag and
  drop in swirl-table

- Updated dependencies
  [[`c5bb1d8c`](https://github.com/getflip/swirl/commit/c5bb1d8c6046be1749645bb179c279a4ae07ea55)]:
  - @getflip/swirl-components@0.363.2

## 0.363.1

### Patch Changes

- [#1171](https://github.com/getflip/swirl/pull/1171)
  [`7883739e`](https://github.com/getflip/swirl/commit/7883739e879fc52e379cdbc4d900f93025771468)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Adjust styles
  and reduce navigation flicking in swirl-shell-layout

- Updated dependencies
  [[`7883739e`](https://github.com/getflip/swirl/commit/7883739e879fc52e379cdbc4d900f93025771468)]:
  - @getflip/swirl-components@0.363.1

## 0.363.0

### Minor Changes

- [#1166](https://github.com/getflip/swirl/pull/1166)
  [`e42c6791`](https://github.com/getflip/swirl/commit/e42c679100a0e6744cf9612ea2e1a4761d4d7e3d)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "info" intent to swirl-badge

* [#1166](https://github.com/getflip/swirl/pull/1166)
  [`e42c6791`](https://github.com/getflip/swirl/commit/e42c679100a0e6744cf9612ea2e1a4761d4d7e3d)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "mark-as-new" prop to
  swirl-shell-navigation-item

### Patch Changes

- Updated dependencies
  [[`e42c6791`](https://github.com/getflip/swirl/commit/e42c679100a0e6744cf9612ea2e1a4761d4d7e3d),
  [`e42c6791`](https://github.com/getflip/swirl/commit/e42c679100a0e6744cf9612ea2e1a4761d4d7e3d)]:
  - @getflip/swirl-components@0.363.0

## 0.362.1

### Patch Changes

- [#1168](https://github.com/getflip/swirl/pull/1168)
  [`7ccc6c19`](https://github.com/getflip/swirl/commit/7ccc6c193a5bc35af2f66d61d334067e9305506d)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Fix
  shell-layout navigation spacing for tiled variant

- Updated dependencies
  [[`7ccc6c19`](https://github.com/getflip/swirl/commit/7ccc6c193a5bc35af2f66d61d334067e9305506d)]:
  - @getflip/swirl-components@0.362.1

## 0.362.0

### Minor Changes

- [#1164](https://github.com/getflip/swirl/pull/1164)
  [`8353177d`](https://github.com/getflip/swirl/commit/8353177d50ce656a209fbf7193ed20a24edf3e26)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add new
  'app-icon' variant to swirl-shell-layout navigation

### Patch Changes

- Updated dependencies
  [[`8353177d`](https://github.com/getflip/swirl/commit/8353177d50ce656a209fbf7193ed20a24edf3e26)]:
  - @getflip/swirl-components@0.362.0

## 0.361.0

### Minor Changes

- [#1163](https://github.com/getflip/swirl/pull/1163)
  [`55748fe9`](https://github.com/getflip/swirl/commit/55748fe91cb97c009c8846ee1fa8ed470226e012)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Fix focus
  return after swirl-modal close

### Patch Changes

- Updated dependencies
  [[`55748fe9`](https://github.com/getflip/swirl/commit/55748fe91cb97c009c8846ee1fa8ed470226e012)]:
  - @getflip/swirl-components@0.361.0

## 0.360.0

### Minor Changes

- [`f5f8353b`](https://github.com/getflip/swirl/commit/f5f8353b5c33b09216de7fc1bd6050813c019dac)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - New icon

### Patch Changes

- Updated dependencies
  [[`f5f8353b`](https://github.com/getflip/swirl/commit/f5f8353b5c33b09216de7fc1bd6050813c019dac)]:
  - @getflip/swirl-components@0.360.0

## 0.359.0

### Minor Changes

- [#1160](https://github.com/getflip/swirl/pull/1160)
  [`34d30445`](https://github.com/getflip/swirl/commit/34d30445e27c38dd99ac53cfd3ca757a5c277e03)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add icons

### Patch Changes

- Updated dependencies
  [[`34d30445`](https://github.com/getflip/swirl/commit/34d30445e27c38dd99ac53cfd3ca757a5c277e03)]:
  - @getflip/swirl-components@0.359.0

## 0.358.1

### Patch Changes

- [#1158](https://github.com/getflip/swirl/pull/1158)
  [`abf93339`](https://github.com/getflip/swirl/commit/abf9333999aca6e7e4bb82d944563ac6cd839962)
  Thanks [@danizep](https://github.com/danizep)! - Fix popover no closing when
  clicking on iframe

- Updated dependencies
  [[`abf93339`](https://github.com/getflip/swirl/commit/abf9333999aca6e7e4bb82d944563ac6cd839962)]:
  - @getflip/swirl-components@0.358.1

## 0.358.0

### Minor Changes

- [#1156](https://github.com/getflip/swirl/pull/1156)
  [`f39004dc`](https://github.com/getflip/swirl/commit/f39004dc3176f95244d601b2f15eca3deb7e2858)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Add
  PatientList icon

### Patch Changes

- Updated dependencies
  [[`f39004dc`](https://github.com/getflip/swirl/commit/f39004dc3176f95244d601b2f15eca3deb7e2858)]:
  - @getflip/swirl-components@0.358.0

## 0.357.0

### Minor Changes

- [#1150](https://github.com/getflip/swirl/pull/1150)
  [`8d12f1df`](https://github.com/getflip/swirl/commit/8d12f1df9db598d44c8652509986a141d1d3dd55)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Add a
  description to swirl-shell-navigation-item

### Patch Changes

- Updated dependencies
  [[`8d12f1df`](https://github.com/getflip/swirl/commit/8d12f1df9db598d44c8652509986a141d1d3dd55)]:
  - @getflip/swirl-components@0.357.0

## 0.356.0

### Minor Changes

- [#1153](https://github.com/getflip/swirl/pull/1153)
  [`ec11e680`](https://github.com/getflip/swirl/commit/ec11e6802b94c30f07897ce698ec3b50377be3fa)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add swirl-table "loading" prop

### Patch Changes

- [#1153](https://github.com/getflip/swirl/pull/1153)
  [`ec11e680`](https://github.com/getflip/swirl/commit/ec11e6802b94c30f07897ce698ec3b50377be3fa)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Make sure swirl-table "empty"
  slot is always available

- Updated dependencies
  [[`ec11e680`](https://github.com/getflip/swirl/commit/ec11e6802b94c30f07897ce698ec3b50377be3fa),
  [`ec11e680`](https://github.com/getflip/swirl/commit/ec11e6802b94c30f07897ce698ec3b50377be3fa)]:
  - @getflip/swirl-components@0.356.0

## 0.355.1

### Patch Changes

- [#1151](https://github.com/getflip/swirl/pull/1151)
  [`85d177d2`](https://github.com/getflip/swirl/commit/85d177d21193b7836505aa424452c8a36b82c5b0)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix issue of swirl-table empty
  state detection

- Updated dependencies
  [[`85d177d2`](https://github.com/getflip/swirl/commit/85d177d21193b7836505aa424452c8a36b82c5b0)]:
  - @getflip/swirl-components@0.355.1

## 0.355.0

### Minor Changes

- [#1148](https://github.com/getflip/swirl/pull/1148)
  [`96cd21e4`](https://github.com/getflip/swirl/commit/96cd21e45a0afc0e9abc1a498c430dd50517cb65)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "empty" slot to swirl-table
  used to override the default "emptyStateLabel"

### Patch Changes

- [#1148](https://github.com/getflip/swirl/pull/1148)
  [`96cd21e4`](https://github.com/getflip/swirl/commit/96cd21e45a0afc0e9abc1a498c430dd50517cb65)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix detection of empty
  swirl-tables

- Updated dependencies
  [[`96cd21e4`](https://github.com/getflip/swirl/commit/96cd21e45a0afc0e9abc1a498c430dd50517cb65),
  [`96cd21e4`](https://github.com/getflip/swirl/commit/96cd21e45a0afc0e9abc1a498c430dd50517cb65)]:
  - @getflip/swirl-components@0.355.0

## 0.354.0

### Minor Changes

- [#1146](https://github.com/getflip/swirl/pull/1146)
  [`4441d50f`](https://github.com/getflip/swirl/commit/4441d50f3798985f9f24591faf6137ba08202749)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Add
  description field to switchwq

### Patch Changes

- Updated dependencies
  [[`4441d50f`](https://github.com/getflip/swirl/commit/4441d50f3798985f9f24591faf6137ba08202749)]:
  - @getflip/swirl-components@0.354.0

## 0.353.1

### Patch Changes

- [#1144](https://github.com/getflip/swirl/pull/1144)
  [`b3d1c371`](https://github.com/getflip/swirl/commit/b3d1c3713e4462241825d9670ba70bf4927bc507)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix placeholder detection of
  swirl-form-control

- Updated dependencies
  [[`b3d1c371`](https://github.com/getflip/swirl/commit/b3d1c3713e4462241825d9670ba70bf4927bc507)]:
  - @getflip/swirl-components@0.353.1

## 0.353.0

### Minor Changes

- [#1142](https://github.com/getflip/swirl/pull/1142)
  [`d05c5ce7`](https://github.com/getflip/swirl/commit/d05c5ce71e35bafcd97795f9083d5c9dadf9bba7)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Adjust "line-height-base" design
  token

### Patch Changes

- Updated dependencies
  [[`d05c5ce7`](https://github.com/getflip/swirl/commit/d05c5ce71e35bafcd97795f9083d5c9dadf9bba7)]:
  - @getflip/swirl-components@0.353.0

## 0.352.0

### Minor Changes

- [#1137](https://github.com/getflip/swirl/pull/1137)
  [`c087e95d`](https://github.com/getflip/swirl/commit/c087e95d078ffefca1984c2a4e6c25b51369dc1d)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Use Infinity
  duration to show persistent swirl-toast

### Patch Changes

- Updated dependencies
  [[`c087e95d`](https://github.com/getflip/swirl/commit/c087e95d078ffefca1984c2a4e6c25b51369dc1d)]:
  - @getflip/swirl-components@0.352.0

## 0.351.0

### Minor Changes

- [#1138](https://github.com/getflip/swirl/pull/1138)
  [`5688039c`](https://github.com/getflip/swirl/commit/5688039c1a843eebdc366987bd87ae9d501b65f6)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add refresh
  icon

* [#1140](https://github.com/getflip/swirl/pull/1140)
  [`b88a6595`](https://github.com/getflip/swirl/commit/b88a6595593f65a322779634a970025dda4e2f87)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Allow to pass SwirlPopover
  component instances as the "swirlPopover" prop of the swirl-popover-trigger

### Patch Changes

- Updated dependencies
  [[`5688039c`](https://github.com/getflip/swirl/commit/5688039c1a843eebdc366987bd87ae9d501b65f6),
  [`b88a6595`](https://github.com/getflip/swirl/commit/b88a6595593f65a322779634a970025dda4e2f87)]:
  - @getflip/swirl-components@0.351.0

## 0.350.0

### Minor Changes

- [#1135](https://github.com/getflip/swirl/pull/1135)
  [`b426c2cc`](https://github.com/getflip/swirl/commit/b426c2ccec1d9909f69de6f83d5ea50a181aa7c8)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Add option to
  align swirl-resource-list-item content and hide modal header border when
  scrolled

### Patch Changes

- Updated dependencies
  [[`b426c2cc`](https://github.com/getflip/swirl/commit/b426c2ccec1d9909f69de6f83d5ea50a181aa7c8)]:
  - @getflip/swirl-components@0.350.0

## 0.349.2

### Patch Changes

- [#1133](https://github.com/getflip/swirl/pull/1133)
  [`176df111`](https://github.com/getflip/swirl/commit/176df111065b032f1138ba522fce252df6caa3a8)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Pin pdfjs-dist
  version to avoid worker version mismatch

- Updated dependencies
  [[`176df111`](https://github.com/getflip/swirl/commit/176df111065b032f1138ba522fce252df6caa3a8)]:
  - @getflip/swirl-components@0.349.2

## 0.349.1

### Patch Changes

- [#1131](https://github.com/getflip/swirl/pull/1131)
  [`cf660037`](https://github.com/getflip/swirl/commit/cf660037f07fed2ad5ec44c4e63de28506670670)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Use correct design token for
  swirl-tag labels and icons when used with variant "strong"
- Updated dependencies
  [[`cf660037`](https://github.com/getflip/swirl/commit/cf660037f07fed2ad5ec44c4e63de28506670670)]:
  - @getflip/swirl-components@0.349.1

## 0.349.0

### Minor Changes

- [#1128](https://github.com/getflip/swirl/pull/1128)
  [`9b9aa87c`](https://github.com/getflip/swirl/commit/9b9aa87ca8bc3e0ac917d8038690205728795ab9)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add colors to
  swirl-file-chip icons

### Patch Changes

- Updated dependencies
  [[`9b9aa87c`](https://github.com/getflip/swirl/commit/9b9aa87ca8bc3e0ac917d8038690205728795ab9)]:
  - @getflip/swirl-components@0.349.0

## 0.348.0

### Minor Changes

- [#1127](https://github.com/getflip/swirl/pull/1127)
  [`262f179e`](https://github.com/getflip/swirl/commit/262f179e08a02ae9cf51bd9011e51ccb3ee1aefa)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Upgrade to Angular 19

### Patch Changes

- Updated dependencies
  [[`262f179e`](https://github.com/getflip/swirl/commit/262f179e08a02ae9cf51bd9011e51ccb3ee1aefa)]:
  - @getflip/swirl-components@0.348.0

## 0.347.0

### Minor Changes

- [#1125](https://github.com/getflip/swirl/pull/1125)
  [`379c0733`](https://github.com/getflip/swirl/commit/379c07332f03c9d2ba27176f253467368e7ed0c8)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Revert Angular 19 update

### Patch Changes

- Updated dependencies
  [[`379c0733`](https://github.com/getflip/swirl/commit/379c07332f03c9d2ba27176f253467368e7ed0c8)]:
  - @getflip/swirl-components@0.347.0

## 0.346.0

### Minor Changes

- [`31aeae3c`](https://github.com/getflip/swirl/commit/31aeae3c9cb35de11d8d159026c14ca9f9692c32)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Upgrade to Angular 19

### Patch Changes

- [#1123](https://github.com/getflip/swirl/pull/1123)
  [`a5b1db58`](https://github.com/getflip/swirl/commit/a5b1db58268218776857fb900e0994cd395b535f)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Fix Swirl
  components import in storybook

- Updated dependencies
  [[`a5b1db58`](https://github.com/getflip/swirl/commit/a5b1db58268218776857fb900e0994cd395b535f),
  [`31aeae3c`](https://github.com/getflip/swirl/commit/31aeae3c9cb35de11d8d159026c14ca9f9692c32)]:
  - @getflip/swirl-components@0.346.0

## 0.345.0

### Minor Changes

- [#1120](https://github.com/getflip/swirl/pull/1120)
  [`41a8837f`](https://github.com/getflip/swirl/commit/41a8837f327f189e3b38fcd243e4cb0d011afe89)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Use global
  duration as a fallback in swirl-toast-provider

### Patch Changes

- [#1121](https://github.com/getflip/swirl/pull/1121)
  [`56eb1389`](https://github.com/getflip/swirl/commit/56eb1389b63dad7b1cd449bf4929cf9b78ad09bd)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Fix
  swirl-button outline issue

- Updated dependencies
  [[`56eb1389`](https://github.com/getflip/swirl/commit/56eb1389b63dad7b1cd449bf4929cf9b78ad09bd),
  [`41a8837f`](https://github.com/getflip/swirl/commit/41a8837f327f189e3b38fcd243e4cb0d011afe89)]:
  - @getflip/swirl-components@0.345.0

## 0.344.0

### Minor Changes

- [#1116](https://github.com/getflip/swirl/pull/1116)
  [`263861b6`](https://github.com/getflip/swirl/commit/263861b65c68892ff7bc41012aefea2ba96ec5b0)
  Thanks [@maraikeschneider](https://github.com/maraikeschneider)! - Add
  autorenew icon

* [#1118](https://github.com/getflip/swirl/pull/1118)
  [`94392f48`](https://github.com/getflip/swirl/commit/94392f487aa2b5a751826d27694090d9809b2a78)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "disable-print" prop to
  swirl-file-viewer

### Patch Changes

- Updated dependencies
  [[`263861b6`](https://github.com/getflip/swirl/commit/263861b65c68892ff7bc41012aefea2ba96ec5b0),
  [`94392f48`](https://github.com/getflip/swirl/commit/94392f487aa2b5a751826d27694090d9809b2a78)]:
  - @getflip/swirl-components@0.344.0

## 0.343.1

### Patch Changes

- [#1114](https://github.com/getflip/swirl/pull/1114)
  [`0a3ed897`](https://github.com/getflip/swirl/commit/0a3ed8977348c26e6ab96703c5ad64db6e015f39)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix list markup issue of the
  swirl-tree-view"

- Updated dependencies
  [[`0a3ed897`](https://github.com/getflip/swirl/commit/0a3ed8977348c26e6ab96703c5ad64db6e015f39)]:
  - @getflip/swirl-components@0.343.1

## 0.343.0

### Minor Changes

- [#1107](https://github.com/getflip/swirl/pull/1107)
  [`6c7393dd`](https://github.com/getflip/swirl/commit/6c7393dd6727c17f6e8b19433a8ec3f38158d93f)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Allow swirl-resource-list and
  swirl-tree-view to use "list" semantics (instead of "grid"/"tree")

### Patch Changes

- Updated dependencies
  [[`6c7393dd`](https://github.com/getflip/swirl/commit/6c7393dd6727c17f6e8b19433a8ec3f38158d93f)]:
  - @getflip/swirl-components@0.343.0

## 0.342.1

### Patch Changes

- [#1111](https://github.com/getflip/swirl/pull/1111)
  [`18766aa0`](https://github.com/getflip/swirl/commit/18766aa052d3a06262e33da56e080cfbeb3795ad)
  Thanks [@nunofaria11](https://github.com/nunofaria11)! - Fix SwirlEmptyState
  accessibility issue

- Updated dependencies
  [[`18766aa0`](https://github.com/getflip/swirl/commit/18766aa052d3a06262e33da56e080cfbeb3795ad)]:
  - @getflip/swirl-components@0.342.1

## 0.342.0

### Minor Changes

- [#1110](https://github.com/getflip/swirl/pull/1110)
  [`d3d1aace`](https://github.com/getflip/swirl/commit/d3d1aace55072175c15fd499677370154df3a54b)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Add trailing
  slot to swirl-button

* [#1108](https://github.com/getflip/swirl/pull/1108)
  [`64e6c227`](https://github.com/getflip/swirl/commit/64e6c2279dcfebc36474ded2eeab42a16fc7e5a7)
  Thanks [@danizep](https://github.com/danizep)! - Add iPhone icon

### Patch Changes

- Updated dependencies
  [[`d3d1aace`](https://github.com/getflip/swirl/commit/d3d1aace55072175c15fd499677370154df3a54b),
  [`64e6c227`](https://github.com/getflip/swirl/commit/64e6c2279dcfebc36474ded2eeab42a16fc7e5a7)]:
  - @getflip/swirl-components@0.342.0

## 0.341.2

### Patch Changes

- [#1105](https://github.com/getflip/swirl/pull/1105)
  [`101232aa`](https://github.com/getflip/swirl/commit/101232aa6c8e12a4c49b43d7000636a745d19e6b)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Make swirl-menu-items keyboard
  accessible when added after the first render

- Updated dependencies
  [[`101232aa`](https://github.com/getflip/swirl/commit/101232aa6c8e12a4c49b43d7000636a745d19e6b)]:
  - @getflip/swirl-components@0.341.2

## 0.341.1

### Patch Changes

- [#1103](https://github.com/getflip/swirl/pull/1103)
  [`7624c8f0`](https://github.com/getflip/swirl/commit/7624c8f0d14991967465e4d76d180792507f6dc0)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Prevent PDF printing of high-res
  files to crash the browser

- Updated dependencies
  [[`7624c8f0`](https://github.com/getflip/swirl/commit/7624c8f0d14991967465e4d76d180792507f6dc0)]:
  - @getflip/swirl-components@0.341.1

## 0.341.0

### Minor Changes

- [#1097](https://github.com/getflip/swirl/pull/1097)
  [`5be08fbb`](https://github.com/getflip/swirl/commit/5be08fbb02db31da58d00e224041f675f8b4cd18)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Update date
  and time input mask

### Patch Changes

- Updated dependencies
  [[`5be08fbb`](https://github.com/getflip/swirl/commit/5be08fbb02db31da58d00e224041f675f8b4cd18)]:
  - @getflip/swirl-components@0.341.0

## 0.340.1

### Patch Changes

- [#1100](https://github.com/getflip/swirl/pull/1100)
  [`288d3d71`](https://github.com/getflip/swirl/commit/288d3d71c6a2f94e015123f3ff371d65b936cdca)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-modal max width when
  used with sidebar or secondary content

- Updated dependencies
  [[`288d3d71`](https://github.com/getflip/swirl/commit/288d3d71c6a2f94e015123f3ff371d65b936cdca)]:
  - @getflip/swirl-components@0.340.1

## 0.340.0

### Minor Changes

- [`1ca1ddbf`](https://github.com/getflip/swirl/commit/1ca1ddbf1681257d7122eda3755b593acc107f6a) -
  Update StencilJS to 4.25.0

### Patch Changes

- Updated dependencies
  [[`1ca1ddbf`](https://github.com/getflip/swirl/commit/1ca1ddbf1681257d7122eda3755b593acc107f6a)]:
  - @getflip/swirl-components@0.340.0

## 0.339.0

### Minor Changes

- [#1096](https://github.com/getflip/swirl/pull/1096)
  [`366cffd4`](https://github.com/getflip/swirl/commit/366cffd40d2f5c0b9567eb6e0dc6e1d6d2bacf1a)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Ensure audio
  and video sources are reloaded when file change in swirl-file-viewer

### Patch Changes

- Updated dependencies
  [[`366cffd4`](https://github.com/getflip/swirl/commit/366cffd40d2f5c0b9567eb6e0dc6e1d6d2bacf1a)]:
  - @getflip/swirl-components@0.339.0

## 0.338.2

### Patch Changes

- [#1094](https://github.com/getflip/swirl/pull/1094)
  [`12ca690d`](https://github.com/getflip/swirl/commit/12ca690db4e2edf06129ac7d6ff881648adfce14)
  Thanks [@nunofaria11](https://github.com/nunofaria11)! - Fix
  swirl-form-control error aria-live positioning

- Updated dependencies
  [[`12ca690d`](https://github.com/getflip/swirl/commit/12ca690db4e2edf06129ac7d6ff881648adfce14)]:
  - @getflip/swirl-components@0.338.2

## 0.338.1

### Patch Changes

- [#1092](https://github.com/getflip/swirl/pull/1092)
  [`ac161a84`](https://github.com/getflip/swirl/commit/ac161a845bb0fad0d73d70e2bf2458c38987f96b)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Fix swirl-modal
  styles in drawer variant

- Updated dependencies
  [[`ac161a84`](https://github.com/getflip/swirl/commit/ac161a845bb0fad0d73d70e2bf2458c38987f96b)]:
  - @getflip/swirl-components@0.338.1

## 0.338.0

### Minor Changes

- [#1090](https://github.com/getflip/swirl/pull/1090)
  [`b85ad64a`](https://github.com/getflip/swirl/commit/b85ad64a2f80b78cddeca065712341aef9ffc6a1)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Fix
  swirl-table-row-group collapse

### Patch Changes

- Updated dependencies
  [[`b85ad64a`](https://github.com/getflip/swirl/commit/b85ad64a2f80b78cddeca065712341aef9ffc6a1)]:
  - @getflip/swirl-components@0.338.0

## 0.337.0

### Minor Changes

- [#1088](https://github.com/getflip/swirl/pull/1088)
  [`24389875`](https://github.com/getflip/swirl/commit/2438987570fc779df33c3d12cf39f442345b5eb9)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Add RSVP icons

### Patch Changes

- Updated dependencies
  [[`24389875`](https://github.com/getflip/swirl/commit/2438987570fc779df33c3d12cf39f442345b5eb9)]:
  - @getflip/swirl-components@0.337.0

## 0.336.0

### Minor Changes

- [`02b798b7`](https://github.com/getflip/swirl/commit/02b798b7d289b4187997d09d77389c0f8ca46a36) -
  Don't hide shell nav item labels from screen readers

* [#1087](https://github.com/getflip/swirl/pull/1087)
  [`b9a306b3`](https://github.com/getflip/swirl/commit/b9a306b397beb240fb1afe8c488005bedc0e82a3)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add fullscreen
  support to swirl-modal

### Patch Changes

- Updated dependencies
  [[`02b798b7`](https://github.com/getflip/swirl/commit/02b798b7d289b4187997d09d77389c0f8ca46a36),
  [`b9a306b3`](https://github.com/getflip/swirl/commit/b9a306b397beb240fb1afe8c488005bedc0e82a3)]:
  - @getflip/swirl-components@0.336.0

## 0.335.0

### Minor Changes

- [#1084](https://github.com/getflip/swirl/pull/1084)
  [`9965846d`](https://github.com/getflip/swirl/commit/9965846d98d48cdd21b2e552e5fb42e0735fe757)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "xs" font size (tokens +
  swirl-text)

### Patch Changes

- Updated dependencies
  [[`9965846d`](https://github.com/getflip/swirl/commit/9965846d98d48cdd21b2e552e5fb42e0735fe757)]:
  - @getflip/swirl-components@0.335.0

## 0.334.0

### Minor Changes

- [#1082](https://github.com/getflip/swirl/pull/1082)
  [`3c075d2b`](https://github.com/getflip/swirl/commit/3c075d2ba5fb111ca0b98182b4c964d19b95e72e)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Fix
  swirl-lightbox closing with backdrop click and Escape key

### Patch Changes

- Updated dependencies
  [[`3c075d2b`](https://github.com/getflip/swirl/commit/3c075d2ba5fb111ca0b98182b4c964d19b95e72e)]:
  - @getflip/swirl-components@0.334.0

## 0.333.0

### Minor Changes

- [#1081](https://github.com/getflip/swirl/pull/1081)
  [`708001f2`](https://github.com/getflip/swirl/commit/708001f28f4cf3fab13cbb0de3a51f916ed4bead)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Make
  swirl-file-chip buttons visible on focus

* [#1078](https://github.com/getflip/swirl/pull/1078)
  [`1fdb5124`](https://github.com/getflip/swirl/commit/1fdb51240d0dd44f00df10ed2b2eb584dd85bfb1)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Set
  aria-describedby attribute for error messages in swirl-form-control

- [#1079](https://github.com/getflip/swirl/pull/1079)
  [`53b77d90`](https://github.com/getflip/swirl/commit/53b77d90355538b77fae00e9d95ede7d1aa30887)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Improve the
  performance of desktop media queries

### Patch Changes

- Updated dependencies
  [[`708001f2`](https://github.com/getflip/swirl/commit/708001f28f4cf3fab13cbb0de3a51f916ed4bead),
  [`1fdb5124`](https://github.com/getflip/swirl/commit/1fdb51240d0dd44f00df10ed2b2eb584dd85bfb1),
  [`53b77d90`](https://github.com/getflip/swirl/commit/53b77d90355538b77fae00e9d95ede7d1aa30887)]:
  - @getflip/swirl-components@0.333.0

## 0.332.0

### Minor Changes

- [#1076](https://github.com/getflip/swirl/pull/1076)
  [`cacc9871`](https://github.com/getflip/swirl/commit/cacc987142c0e8c22cefd91782e8f1dc4d8afaf8)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Support
  document mime types in swirl-file-chip

* [`796a7f46`](https://github.com/getflip/swirl/commit/796a7f46ca92e27e6ab1324fe913b3cc1a9f21ab) -
  Fix resource list item focus

### Patch Changes

- Updated dependencies
  [[`cacc9871`](https://github.com/getflip/swirl/commit/cacc987142c0e8c22cefd91782e8f1dc4d8afaf8),
  [`796a7f46`](https://github.com/getflip/swirl/commit/796a7f46ca92e27e6ab1324fe913b3cc1a9f21ab)]:
  - @getflip/swirl-components@0.332.0

## 0.331.0

### Minor Changes

- [#1074](https://github.com/getflip/swirl/pull/1074)
  [`197c77ab`](https://github.com/getflip/swirl/commit/197c77abb041a1894c6722cb1c4380bc322cea8e)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Add focus
  outline to list items

### Patch Changes

- Updated dependencies
  [[`197c77ab`](https://github.com/getflip/swirl/commit/197c77abb041a1894c6722cb1c4380bc322cea8e)]:
  - @getflip/swirl-components@0.331.0

## 0.330.0

### Minor Changes

- [#1072](https://github.com/getflip/swirl/pull/1072)
  [`b9f73730`](https://github.com/getflip/swirl/commit/b9f73730905a18d1b3030785aa63705003376d43)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add preview and
  download part attributes to swirl-file-chip

### Patch Changes

- Updated dependencies
  [[`b9f73730`](https://github.com/getflip/swirl/commit/b9f73730905a18d1b3030785aa63705003376d43)]:
  - @getflip/swirl-components@0.330.0

## 0.329.0

### Minor Changes

- [#1069](https://github.com/getflip/swirl/pull/1069)
  [`7ad58f0f`](https://github.com/getflip/swirl/commit/7ad58f0f0c2199bf357807d976bd0fe56339a298)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Create
  swirl-file-chip

* [#1070](https://github.com/getflip/swirl/pull/1070)
  [`4b4ce893`](https://github.com/getflip/swirl/commit/4b4ce893e9ca3ab82592ff654afc60756dc44e93)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Add change
  detection for modal footer

### Patch Changes

- Updated dependencies
  [[`7ad58f0f`](https://github.com/getflip/swirl/commit/7ad58f0f0c2199bf357807d976bd0fe56339a298),
  [`4b4ce893`](https://github.com/getflip/swirl/commit/4b4ce893e9ca3ab82592ff654afc60756dc44e93)]:
  - @getflip/swirl-components@0.329.0

## 0.328.0

### Minor Changes

- [#1061](https://github.com/getflip/swirl/pull/1061)
  [`da2dbf21`](https://github.com/getflip/swirl/commit/da2dbf21281825440365f8749ba313fb34fec6fb)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add Preview,
  PictureAsPdf and AudioFile icons

### Patch Changes

- [#1064](https://github.com/getflip/swirl/pull/1064)
  [`25bb98e0`](https://github.com/getflip/swirl/commit/25bb98e0e0cd011ad68dde042bbc5318b1bac168)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Fix
  @stencil/core regex issue in iOS 16

- Updated dependencies
  [[`25bb98e0`](https://github.com/getflip/swirl/commit/25bb98e0e0cd011ad68dde042bbc5318b1bac168),
  [`da2dbf21`](https://github.com/getflip/swirl/commit/da2dbf21281825440365f8749ba313fb34fec6fb)]:
  - @getflip/swirl-components@0.328.0

## 0.327.0

### Minor Changes

- [#1059](https://github.com/getflip/swirl/pull/1059)
  [`e843ae1c`](https://github.com/getflip/swirl/commit/e843ae1c98ed9af1274bf61126bc8820b32d9ea0)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Add aria-live
  to character counter

* [#1062](https://github.com/getflip/swirl/pull/1062)
  [`2616a667`](https://github.com/getflip/swirl/commit/2616a667ba630215969b0dff9f56964d03a6070b)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Replace close icon with delete
  icon for the swirl-thumbnail removal button

### Patch Changes

- Updated dependencies
  [[`e843ae1c`](https://github.com/getflip/swirl/commit/e843ae1c98ed9af1274bf61126bc8820b32d9ea0),
  [`2616a667`](https://github.com/getflip/swirl/commit/2616a667ba630215969b0dff9f56964d03a6070b)]:
  - @getflip/swirl-components@0.327.0

## 0.326.0

### Minor Changes

- [#1055](https://github.com/getflip/swirl/pull/1055)
  [`5c67650d`](https://github.com/getflip/swirl/commit/5c67650d42e9a0dcbbf6308038d11609400b8201)
  Thanks [@danizep](https://github.com/danizep)! - Add icons: BeachAccess,
  BeachAccessFilled, CalebdarAddOnFilled, CalendarToday, FormatListBulleted,
  HealthAndSafety, InsertChart, NextPlan, PublishedWithChanges, Sunny

### Patch Changes

- Updated dependencies
  [[`5c67650d`](https://github.com/getflip/swirl/commit/5c67650d42e9a0dcbbf6308038d11609400b8201)]:
  - @getflip/swirl-components@0.326.0

## 0.325.1

### Patch Changes

- [#1054](https://github.com/getflip/swirl/pull/1054)
  [`2821a010`](https://github.com/getflip/swirl/commit/2821a010014128b483a70f8e2490397dc937cfb9)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Completely hide closed
  swirl-popovers to prevent them from messing with the layout flow"
- Updated dependencies
  [[`2821a010`](https://github.com/getflip/swirl/commit/2821a010014128b483a70f8e2490397dc937cfb9)]:
  - @getflip/swirl-components@0.325.1

## 0.325.0

### Minor Changes

- [#1052](https://github.com/getflip/swirl/pull/1052)
  [`5b41363f`](https://github.com/getflip/swirl/commit/5b41363f3d1f76be2c7baafa68c2d6fe7d6d9315)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Add EditNote,
  HrResting and StickyNote icons

### Patch Changes

- Updated dependencies
  [[`5b41363f`](https://github.com/getflip/swirl/commit/5b41363f3d1f76be2c7baafa68c2d6fe7d6d9315)]:
  - @getflip/swirl-components@0.325.0

## 0.324.0

### Minor Changes

- [#1050](https://github.com/getflip/swirl/pull/1050)
  [`bad8c269`](https://github.com/getflip/swirl/commit/bad8c269434597598a42206a34f4c819b484cb9c)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Improve image
  grid background loading

### Patch Changes

- Updated dependencies
  [[`bad8c269`](https://github.com/getflip/swirl/commit/bad8c269434597598a42206a34f4c819b484cb9c)]:
  - @getflip/swirl-components@0.324.0

## 0.323.0

### Minor Changes

- [#1041](https://github.com/getflip/swirl/pull/1041)
  [`2d2b0db3`](https://github.com/getflip/swirl/commit/2d2b0db38ba55923a37e495281aa065345799331)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Fix redundant
  image loads in swirl-image-grid

### Patch Changes

- Updated dependencies
  [[`2d2b0db3`](https://github.com/getflip/swirl/commit/2d2b0db38ba55923a37e495281aa065345799331)]:
  - @getflip/swirl-components@0.323.0

## 0.322.0

### Minor Changes

- [#1046](https://github.com/getflip/swirl/pull/1046)
  [`2dbb1c42`](https://github.com/getflip/swirl/commit/2dbb1c42121064e2aa9d83e8f1283f5b39b217c0)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Add a close
  button to the swirl-modal sidebar

### Patch Changes

- Updated dependencies
  [[`2dbb1c42`](https://github.com/getflip/swirl/commit/2dbb1c42121064e2aa9d83e8f1283f5b39b217c0)]:
  - @getflip/swirl-components@0.322.0

## 0.321.0

### Minor Changes

- [#1044](https://github.com/getflip/swirl/pull/1044)
  [`9818d0f0`](https://github.com/getflip/swirl/commit/9818d0f0d596be5993d0b03c9433a689a32c3035)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "upload" icon

### Patch Changes

- Updated dependencies
  [[`9818d0f0`](https://github.com/getflip/swirl/commit/9818d0f0d596be5993d0b03c9433a689a32c3035)]:
  - @getflip/swirl-components@0.321.0

## 0.320.1

### Patch Changes

- [#1042](https://github.com/getflip/swirl/pull/1042)
  [`3126f77f`](https://github.com/getflip/swirl/commit/3126f77f837dff2947a8d253e241616a005e9493)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix exception caused by unlocking
  the swirl-modal body scroll

- Updated dependencies
  [[`3126f77f`](https://github.com/getflip/swirl/commit/3126f77f837dff2947a8d253e241616a005e9493)]:
  - @getflip/swirl-components@0.320.1

## 0.320.0

### Minor Changes

- [#1035](https://github.com/getflip/swirl/pull/1035)
  [`847f88b9`](https://github.com/getflip/swirl/commit/847f88b9f870a9e4ebe026bd44af53db967f5053)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add elevated
  prop to swirl-button

### Patch Changes

- [#1040](https://github.com/getflip/swirl/pull/1040)
  [`be7cc8e5`](https://github.com/getflip/swirl/commit/be7cc8e59336f67bb9f8ec7b9414f8f955a880d0)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Use swirl token
  for elevated shadow in swirl-button and swirl-toggle-group

- Updated dependencies
  [[`847f88b9`](https://github.com/getflip/swirl/commit/847f88b9f870a9e4ebe026bd44af53db967f5053),
  [`be7cc8e5`](https://github.com/getflip/swirl/commit/be7cc8e59336f67bb9f8ec7b9414f8f955a880d0)]:
  - @getflip/swirl-components@0.320.0

## 0.319.2

### Patch Changes

- [#1037](https://github.com/getflip/swirl/pull/1037)
  [`8aa90a6a`](https://github.com/getflip/swirl/commit/8aa90a6a2fe4358ba608a6e6026de28d95c44385)
  Thanks [@th1nkful](https://github.com/th1nkful)! - Move react + react-dom to
  peerDependencies

- Updated dependencies
  [[`8aa90a6a`](https://github.com/getflip/swirl/commit/8aa90a6a2fe4358ba608a6e6026de28d95c44385)]:
  - @getflip/swirl-components@0.319.2

## 0.319.1

### Patch Changes

- [#1034](https://github.com/getflip/swirl/pull/1034)
  [`4082f2c4`](https://github.com/getflip/swirl/commit/4082f2c4432c5991cf073d951f72bf1fe36ba7cb)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix an issue resulting in the
  deactivation of the swirl-modal focus trap even when the modal is still open
- Updated dependencies
  [[`4082f2c4`](https://github.com/getflip/swirl/commit/4082f2c4432c5991cf073d951f72bf1fe36ba7cb)]:
  - @getflip/swirl-components@0.319.1

## 0.319.0

### Minor Changes

- [#1032](https://github.com/getflip/swirl/pull/1032)
  [`9118942a`](https://github.com/getflip/swirl/commit/9118942a2b4192e28c60fa3c81742ca4a504aeb5)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Add location
  icon and new icon slot to form control

### Patch Changes

- Updated dependencies
  [[`9118942a`](https://github.com/getflip/swirl/commit/9118942a2b4192e28c60fa3c81742ca4a504aeb5)]:
  - @getflip/swirl-components@0.319.0

## 0.318.0

### Minor Changes

- [#1030](https://github.com/getflip/swirl/pull/1030)
  [`55179465`](https://github.com/getflip/swirl/commit/55179465c3ba9c8b7b42dcf7f967aeb44e415dc8)
  Thanks [@danizep](https://github.com/danizep)! - Allow different fade colors
  on SwirlCarousel

### Patch Changes

- Updated dependencies
  [[`55179465`](https://github.com/getflip/swirl/commit/55179465c3ba9c8b7b42dcf7f967aeb44e415dc8)]:
  - @getflip/swirl-components@0.318.0

## 0.317.2

### Patch Changes

- [#1028](https://github.com/getflip/swirl/pull/1028)
  [`aad3f757`](https://github.com/getflip/swirl/commit/aad3f75716d309d8d36ec4a2523fd0206dc02050)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Trigger valueChange event of
  swirl-select when value was updated externally via the "value" property
- Updated dependencies
  [[`aad3f757`](https://github.com/getflip/swirl/commit/aad3f75716d309d8d36ec4a2523fd0206dc02050)]:
  - @getflip/swirl-components@0.317.2

## 0.317.1

### Patch Changes

- [#1026](https://github.com/getflip/swirl/pull/1026)
  [`62bb7287`](https://github.com/getflip/swirl/commit/62bb72876ece6fbbbfa8dcfea2747f3d5949fd96)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix carousel control visibility
  issue when browser is resized"

- Updated dependencies
  [[`62bb7287`](https://github.com/getflip/swirl/commit/62bb72876ece6fbbbfa8dcfea2747f3d5949fd96)]:
  - @getflip/swirl-components@0.317.1

## 0.317.0

### Minor Changes

- [#1024](https://github.com/getflip/swirl/pull/1024)
  [`f87e519b`](https://github.com/getflip/swirl/commit/f87e519baadca197bd734f4fa49e7bd3af18a9bc)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add icons

### Patch Changes

- Updated dependencies
  [[`f87e519b`](https://github.com/getflip/swirl/commit/f87e519baadca197bd734f4fa49e7bd3af18a9bc)]:
  - @getflip/swirl-components@0.317.0

## 0.316.0

### Minor Changes

- [#1022](https://github.com/getflip/swirl/pull/1022)
  [`22a3995a`](https://github.com/getflip/swirl/commit/22a3995a9c21f6e747bd55e52866e2bfa91fa0df)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Add
  Additional Props to swirl modal sidebar

### Patch Changes

- Updated dependencies
  [[`22a3995a`](https://github.com/getflip/swirl/commit/22a3995a9c21f6e747bd55e52866e2bfa91fa0df)]:
  - @getflip/swirl-components@0.316.0

## 0.315.1

### Patch Changes

- [#1018](https://github.com/getflip/swirl/pull/1018)
  [`8f04a228`](https://github.com/getflip/swirl/commit/8f04a228bc00ccf6427ee6b7d548a11a6e69bcb0)
  Thanks [@maraikeschneider](https://github.com/maraikeschneider)! - Make sure
  that content uses full width of the SwirlModal

- Updated dependencies
  [[`8f04a228`](https://github.com/getflip/swirl/commit/8f04a228bc00ccf6427ee6b7d548a11a6e69bcb0)]:
  - @getflip/swirl-components@0.315.1

## 0.315.0

### Minor Changes

- [#1012](https://github.com/getflip/swirl/pull/1012)
  [`ba86fb1f`](https://github.com/getflip/swirl/commit/ba86fb1fd0b6cc4fe43be8b0fe6ff2e72c4ee708)
  Thanks [@maraikeschneider](https://github.com/maraikeschneider)! - Add sidebar
  slot to the left of the SwirlModal

* [#1016](https://github.com/getflip/swirl/pull/1016)
  [`9511d006`](https://github.com/getflip/swirl/commit/9511d00638f1505a0f411ff17d898ec399a3dfd8)
  Thanks [@konnic](https://github.com/konnic)! - Add manual file download
  support to swirl-pdf-reader and swirl-file-viewer-fallback

### Patch Changes

- Updated dependencies
  [[`ba86fb1f`](https://github.com/getflip/swirl/commit/ba86fb1fd0b6cc4fe43be8b0fe6ff2e72c4ee708),
  [`9511d006`](https://github.com/getflip/swirl/commit/9511d00638f1505a0f411ff17d898ec399a3dfd8)]:
  - @getflip/swirl-components@0.315.0

## 0.314.0

### Minor Changes

- [`e7c5c9b7`](https://github.com/getflip/swirl/commit/e7c5c9b705358a3ce74d25eef0921d08f6f492ed) -
  Support manual file download for files in swirl-file-viewer

## 0.313.2

### Patch Changes

- Updated dependencies
  [[`d044dc56`](https://github.com/getflip/swirl/commit/d044dc56027b7432fea4a762134f5520e4c1a303)]:
  - @getflip/swirl-components@0.314.0

## 0.313.1

### Patch Changes

- [#1010](https://github.com/getflip/swirl/pull/1010)
  [`3c6e2647`](https://github.com/getflip/swirl/commit/3c6e2647ad83eeb22333cc772b30c0100b6adae3)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Prevent swirl-tree-view-item drag
  handle from shrinking

- Updated dependencies
  [[`3c6e2647`](https://github.com/getflip/swirl/commit/3c6e2647ad83eeb22333cc772b30c0100b6adae3)]:
  - @getflip/swirl-components@0.313.1

## 0.313.0

### Minor Changes

- [#1008](https://github.com/getflip/swirl/pull/1008)
  [`74b9c76a`](https://github.com/getflip/swirl/commit/74b9c76ac340ef1f22e0a5983024c931648037c9)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add min-height prop to swirl-card

### Patch Changes

- Updated dependencies
  [[`74b9c76a`](https://github.com/getflip/swirl/commit/74b9c76ac340ef1f22e0a5983024c931648037c9)]:
  - @getflip/swirl-components@0.313.0

## 0.312.0

### Minor Changes

- [#1006](https://github.com/getflip/swirl/pull/1006)
  [`aee3a076`](https://github.com/getflip/swirl/commit/aee3a076261bc1519a4d508ec12ade6ecea54d5f)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "floating-controls" slot to
  swirl-card

### Patch Changes

- Updated dependencies
  [[`aee3a076`](https://github.com/getflip/swirl/commit/aee3a076261bc1519a4d508ec12ade6ecea54d5f)]:
  - @getflip/swirl-components@0.312.0

## 0.311.0

### Minor Changes

- [#1004](https://github.com/getflip/swirl/pull/1004)
  [`f91c1676`](https://github.com/getflip/swirl/commit/f91c1676b05e561e7c191d8ed921de573a43fc20)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Add aria-label
  prop to swirl-toggle-group

### Patch Changes

- [#1002](https://github.com/getflip/swirl/pull/1002)
  [`580e4fdb`](https://github.com/getflip/swirl/commit/580e4fdbada50a2472b56752309e6e3aad1795ba)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix component clean up of
  disconnected swirl-lightbox

- Updated dependencies
  [[`f91c1676`](https://github.com/getflip/swirl/commit/f91c1676b05e561e7c191d8ed921de573a43fc20),
  [`580e4fdb`](https://github.com/getflip/swirl/commit/580e4fdbada50a2472b56752309e6e3aad1795ba)]:
  - @getflip/swirl-components@0.311.0

## 0.310.0

### Minor Changes

- [#1000](https://github.com/getflip/swirl/pull/1000)
  [`101322e2`](https://github.com/getflip/swirl/commit/101322e20b3456013bcbe64198b96e5ecb5412ae)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Improve the
  swirl-toggle-group and swirl-toggle-button components

* [#1000](https://github.com/getflip/swirl/pull/1000)
  [`101322e2`](https://github.com/getflip/swirl/commit/101322e20b3456013bcbe64198b96e5ecb5412ae)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Add ViewAgenda
  icon

### Patch Changes

- Updated dependencies
  [[`101322e2`](https://github.com/getflip/swirl/commit/101322e20b3456013bcbe64198b96e5ecb5412ae),
  [`101322e2`](https://github.com/getflip/swirl/commit/101322e20b3456013bcbe64198b96e5ecb5412ae)]:
  - @getflip/swirl-components@0.310.0

## 0.309.1

### Patch Changes

- [#998](https://github.com/getflip/swirl/pull/998)
  [`61c702d0`](https://github.com/getflip/swirl/commit/61c702d033062c1df03fd6567736b5c3824132de)
  Thanks [@th1nkful](https://github.com/th1nkful)! - Add missing `types`
  property in package.json exports

- Updated dependencies
  [[`61c702d0`](https://github.com/getflip/swirl/commit/61c702d033062c1df03fd6567736b5c3824132de)]:
  - @getflip/swirl-components@0.309.1

## 0.309.0

### Minor Changes

- [#996](https://github.com/getflip/swirl/pull/996)
  [`f4dba8ca`](https://github.com/getflip/swirl/commit/f4dba8ca8b858e962a1f46d5a414c5297ed13fe5)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add border-radius prop to
  swirl-image-grid

### Patch Changes

- Updated dependencies
  [[`f4dba8ca`](https://github.com/getflip/swirl/commit/f4dba8ca8b858e962a1f46d5a414c5297ed13fe5)]:
  - @getflip/swirl-components@0.309.0

## 0.308.0

### Minor Changes

- [`5b95338f`](https://github.com/getflip/swirl/commit/5b95338fcd1fd466f9d5f360c9e5d4ba60db7733) -
  Fix swirl-carousel undefined check

### Patch Changes

- Updated dependencies
  [[`5b95338f`](https://github.com/getflip/swirl/commit/5b95338fcd1fd466f9d5f360c9e5d4ba60db7733)]:
  - @getflip/swirl-components@0.308.0

## 0.307.0

### Minor Changes

- [#993](https://github.com/getflip/swirl/pull/993)
  [`ec68c1f7`](https://github.com/getflip/swirl/commit/ec68c1f7dedb6deb12c72248e5b6fba30c82e29e)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add
  columnSpacing and rowSpacing props to swirl-stack

* [#992](https://github.com/getflip/swirl/pull/992)
  [`c2093f6a`](https://github.com/getflip/swirl/commit/c2093f6a36716dd7760e8f34ee929ee9fc2e11df)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Add hidelabel
  and allowhtml props to file uploader

### Patch Changes

- Updated dependencies
  [[`ec68c1f7`](https://github.com/getflip/swirl/commit/ec68c1f7dedb6deb12c72248e5b6fba30c82e29e),
  [`c2093f6a`](https://github.com/getflip/swirl/commit/c2093f6a36716dd7760e8f34ee929ee9fc2e11df)]:
  - @getflip/swirl-components@0.307.0

## 0.306.0

### Minor Changes

- [#990](https://github.com/getflip/swirl/pull/990)
  [`58c4a94f`](https://github.com/getflip/swirl/commit/58c4a94fcd2e33f5d56651255463b1b2364dc4c1)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Fix carousel
  slide scrolling

### Patch Changes

- [#988](https://github.com/getflip/swirl/pull/988)
  [`4b3236a0`](https://github.com/getflip/swirl/commit/4b3236a03a248f5bcbf7b76229bf87847e84c58d)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Make sure interactive
  swirl-image-grid-item has a label while loading

- Updated dependencies
  [[`58c4a94f`](https://github.com/getflip/swirl/commit/58c4a94fcd2e33f5d56651255463b1b2364dc4c1),
  [`4b3236a0`](https://github.com/getflip/swirl/commit/4b3236a03a248f5bcbf7b76229bf87847e84c58d)]:
  - @getflip/swirl-components@0.306.0

## 0.305.0

### Minor Changes

- [#986](https://github.com/getflip/swirl/pull/986)
  [`b88f941f`](https://github.com/getflip/swirl/commit/b88f941f74fe95367c68d5a2cca5e8726f26545c)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add
  picture-in-picture icon

### Patch Changes

- Updated dependencies
  [[`b88f941f`](https://github.com/getflip/swirl/commit/b88f941f74fe95367c68d5a2cca5e8726f26545c)]:
  - @getflip/swirl-components@0.305.0

## 0.304.0

### Minor Changes

- [#984](https://github.com/getflip/swirl/pull/984)
  [`c0565ff5`](https://github.com/getflip/swirl/commit/c0565ff54deddc5fcb81a4851361ce3e224a840e)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Integrate experimental slot fixes
  (https://stenciljs.com/docs/config-extras#experimentalslotfixes)

### Patch Changes

- Updated dependencies
  [[`c0565ff5`](https://github.com/getflip/swirl/commit/c0565ff54deddc5fcb81a4851361ce3e224a840e)]:
  - @getflip/swirl-components@0.304.0

## 0.303.0

### Minor Changes

- [#982](https://github.com/getflip/swirl/pull/982)
  [`684646c5`](https://github.com/getflip/swirl/commit/684646c5fecd804b513eb9a0ca9b01f4caf3b2af)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add aspect-ratio prop to
  swirl-carousel-slide

### Patch Changes

- Updated dependencies
  [[`684646c5`](https://github.com/getflip/swirl/commit/684646c5fecd804b513eb9a0ca9b01f4caf3b2af)]:
  - @getflip/swirl-components@0.303.0

## 0.302.0

### Minor Changes

- [#980](https://github.com/getflip/swirl/pull/980)
  [`9b9fa1f4`](https://github.com/getflip/swirl/commit/9b9fa1f41b268874bcf0f4ac335ed085f3eee738)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Add option to
  set swirl-resource-list-item label min-height

### Patch Changes

- Updated dependencies
  [[`1250d328`](https://github.com/getflip/swirl/commit/1250d328e4ffe2a3b4363f8f0fa29f55adcde3be),
  [`9b9fa1f4`](https://github.com/getflip/swirl/commit/9b9fa1f41b268874bcf0f4ac335ed085f3eee738)]:
  - @getflip/swirl-components@0.302.0

## 0.301.0

### Minor Changes

- [#978](https://github.com/getflip/swirl/pull/978)
  [`347ebb8f`](https://github.com/getflip/swirl/commit/347ebb8f7b67ae31e2c1b3e6d0bb3b3a273b941c)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add padding props to
  swirl-resource-list

### Patch Changes

- Updated dependencies
  [[`347ebb8f`](https://github.com/getflip/swirl/commit/347ebb8f7b67ae31e2c1b3e6d0bb3b3a273b941c)]:
  - @getflip/swirl-components@0.301.0

## 0.300.5

### Patch Changes

- [#976](https://github.com/getflip/swirl/pull/976)
  [`d1a46fad`](https://github.com/getflip/swirl/commit/d1a46fadc0e65d6db065b4f96804f40bedf66385)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Update swirl-carousel scroll
  status when slot changes

- Updated dependencies
  [[`d1a46fad`](https://github.com/getflip/swirl/commit/d1a46fadc0e65d6db065b4f96804f40bedf66385)]:
  - @getflip/swirl-components@0.300.5

## 0.300.4

### Patch Changes

- [#974](https://github.com/getflip/swirl/pull/974)
  [`698958b0`](https://github.com/getflip/swirl/commit/698958b0dedaf8dfd6973a10d3c34a9904e8a88e)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add some minor style adjustments
  for the swirl-carousel

- Updated dependencies
  [[`698958b0`](https://github.com/getflip/swirl/commit/698958b0dedaf8dfd6973a10d3c34a9904e8a88e)]:
  - @getflip/swirl-components@0.300.4

## 0.300.3

### Patch Changes

- [#972](https://github.com/getflip/swirl/pull/972)
  [`a4bdc9dc`](https://github.com/getflip/swirl/commit/a4bdc9dcad1bb160640ab020397795ff35115c9e)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix a swirl-box issue causing
  state updates after the component was disconnected from the DOM"

* [#972](https://github.com/getflip/swirl/pull/972)
  [`a4bdc9dc`](https://github.com/getflip/swirl/commit/a4bdc9dcad1bb160640ab020397795ff35115c9e)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Correctly unsubscribe from img
  onLoad and onError events when unmounted

* Updated dependencies
  [[`a4bdc9dc`](https://github.com/getflip/swirl/commit/a4bdc9dcad1bb160640ab020397795ff35115c9e),
  [`a4bdc9dc`](https://github.com/getflip/swirl/commit/a4bdc9dcad1bb160640ab020397795ff35115c9e)]:
  - @getflip/swirl-components@0.300.3

## 0.300.2

### Patch Changes

- [#970](https://github.com/getflip/swirl/pull/970)
  [`4698229a`](https://github.com/getflip/swirl/commit/4698229a7de8e582b1860f6877d34808d539ef3c)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Correctly unsubscribe from img
  onLoad and onError events when unmounted

- Updated dependencies
  [[`4698229a`](https://github.com/getflip/swirl/commit/4698229a7de8e582b1860f6877d34808d539ef3c)]:
  - @getflip/swirl-components@0.300.2

## 0.300.1

### Patch Changes

- [#968](https://github.com/getflip/swirl/pull/968)
  [`00445145`](https://github.com/getflip/swirl/commit/0044514588c3ca33149dec8f53415cd18b2daf87)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-file-viewer-pdf page
  rendering

- Updated dependencies
  [[`00445145`](https://github.com/getflip/swirl/commit/0044514588c3ca33149dec8f53415cd18b2daf87)]:
  - @getflip/swirl-components@0.300.1

## 0.300.0

### Minor Changes

- [#965](https://github.com/getflip/swirl/pull/965)
  [`c38f59cb`](https://github.com/getflip/swirl/commit/c38f59cb6be085e5f107cadb28977dc7d1b9ea84)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add drag & drop to swirl-table

### Patch Changes

- Updated dependencies
  [[`c38f59cb`](https://github.com/getflip/swirl/commit/c38f59cb6be085e5f107cadb28977dc7d1b9ea84)]:
  - @getflip/swirl-components@0.300.0

## 0.299.0

### Minor Changes

- [#964](https://github.com/getflip/swirl/pull/964)
  [`db3978d6`](https://github.com/getflip/swirl/commit/db3978d6b20abee1529470656284e14b0b60fba0)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Add null option
  to skeleton box border radius

### Patch Changes

- [#962](https://github.com/getflip/swirl/pull/962)
  [`e83a78a4`](https://github.com/getflip/swirl/commit/e83a78a436606b9fe3f6d89a813614d56999ae54)
  Thanks [@danizep](https://github.com/danizep)! - Display correct file name on
  SwirlLightbox

- Updated dependencies
  [[`db3978d6`](https://github.com/getflip/swirl/commit/db3978d6b20abee1529470656284e14b0b60fba0),
  [`e83a78a4`](https://github.com/getflip/swirl/commit/e83a78a436606b9fe3f6d89a813614d56999ae54)]:
  - @getflip/swirl-components@0.299.0

## 0.298.0

### Minor Changes

- [#959](https://github.com/getflip/swirl/pull/959)
  [`ca2694b3`](https://github.com/getflip/swirl/commit/ca2694b3d70ef0050f9f3ea28e08220878b2f35c)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Fix media query
  listeners

### Patch Changes

- Updated dependencies
  [[`ca2694b3`](https://github.com/getflip/swirl/commit/ca2694b3d70ef0050f9f3ea28e08220878b2f35c)]:
  - @getflip/swirl-components@0.298.0

## 0.297.0

### Minor Changes

- [#954](https://github.com/getflip/swirl/pull/954)
  [`27cab029`](https://github.com/getflip/swirl/commit/27cab02933936921886587349303a8305e357ac5)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add
  left-controls slot to swirl-dialog

### Patch Changes

- Updated dependencies
  [[`27cab029`](https://github.com/getflip/swirl/commit/27cab02933936921886587349303a8305e357ac5)]:
  - @getflip/swirl-components@0.297.0

## 0.296.2

### Patch Changes

- [`fca7ce87`](https://github.com/getflip/swirl/commit/fca7ce8707f6e23eafc29bcc7a04ad14dec85b2c)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix a swirl-theme-provider
  styling issue

- Updated dependencies
  [[`fca7ce87`](https://github.com/getflip/swirl/commit/fca7ce8707f6e23eafc29bcc7a04ad14dec85b2c)]:
  - @getflip/swirl-components@0.296.2

## 0.296.1

### Patch Changes

- [`9faf344b`](https://github.com/getflip/swirl/commit/9faf344b30743adf05ba511c682d41ec82bc5381)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix a CSS scoping issue caused by
  swirl-tree-view styles

- Updated dependencies
  [[`9faf344b`](https://github.com/getflip/swirl/commit/9faf344b30743adf05ba511c682d41ec82bc5381)]:
  - @getflip/swirl-components@0.296.1

## 0.296.0

### Minor Changes

- [#936](https://github.com/getflip/swirl/pull/936)
  [`c74b22a3`](https://github.com/getflip/swirl/commit/c74b22a3504a188dc11a65c01600054256b6f255)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add drag & drop support to
  swirl-tree-view

### Patch Changes

- Updated dependencies
  [[`c74b22a3`](https://github.com/getflip/swirl/commit/c74b22a3504a188dc11a65c01600054256b6f255)]:
  - @getflip/swirl-components@0.296.0

## 0.295.0

### Minor Changes

- [#952](https://github.com/getflip/swirl/pull/952)
  [`8114d355`](https://github.com/getflip/swirl/commit/8114d3559c574c4df9e682e3f69d233e60512cb0)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Add hide
  heading prop to inline notificiation

* [#948](https://github.com/getflip/swirl/pull/948)
  [`8dbd1f26`](https://github.com/getflip/swirl/commit/8dbd1f2642e1264b62a12f4c59e85ae599c60604)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Fix sidebar
  opening animation in swirl-app-layout

### Patch Changes

- [#947](https://github.com/getflip/swirl/pull/947)
  [`c89e6c1f`](https://github.com/getflip/swirl/commit/c89e6c1fdbe1ea9fc2cc39332e201fdecb0864a6)
  Thanks [@maraikeschneider](https://github.com/maraikeschneider)! - Truncate
  title and description of swirl option list item

- Updated dependencies
  [[`8114d355`](https://github.com/getflip/swirl/commit/8114d3559c574c4df9e682e3f69d233e60512cb0),
  [`c89e6c1f`](https://github.com/getflip/swirl/commit/c89e6c1fdbe1ea9fc2cc39332e201fdecb0864a6),
  [`8dbd1f26`](https://github.com/getflip/swirl/commit/8dbd1f2642e1264b62a12f4c59e85ae599c60604)]:
  - @getflip/swirl-components@0.295.0

## 0.294.0

### Minor Changes

- [#949](https://github.com/getflip/swirl/pull/949)
  [`838516d1`](https://github.com/getflip/swirl/commit/838516d154c9f3b91d87dc3578f0971516026266)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Fix
  swirl-avatar intersection observer

### Patch Changes

- Updated dependencies
  [[`838516d1`](https://github.com/getflip/swirl/commit/838516d154c9f3b91d87dc3578f0971516026266)]:
  - @getflip/swirl-components@0.294.0

## 0.293.0

### Minor Changes

- [#943](https://github.com/getflip/swirl/pull/943)
  [`28d4e1a5`](https://github.com/getflip/swirl/commit/28d4e1a560768af032d6f792c9fc45c6cd859453)
  Thanks [@danizep](https://github.com/danizep)! - Add open-door and stop-circle
  icons

### Patch Changes

- Updated dependencies
  [[`28d4e1a5`](https://github.com/getflip/swirl/commit/28d4e1a560768af032d6f792c9fc45c6cd859453)]:
  - @getflip/swirl-components@0.293.0

## 0.292.0

### Minor Changes

- [`d5000a48`](https://github.com/getflip/swirl/commit/d5000a482b78bf9e8fd4b59f204c221ab46bf4f5) -
  Fix undefined element error

### Patch Changes

- Updated dependencies
  [[`d5000a48`](https://github.com/getflip/swirl/commit/d5000a482b78bf9e8fd4b59f204c221ab46bf4f5)]:
  - @getflip/swirl-components@0.292.0

## 0.291.0

### Minor Changes

- [#937](https://github.com/getflip/swirl/pull/937)
  [`8ec6f10c`](https://github.com/getflip/swirl/commit/8ec6f10c1cba69f1cb45c87d6a26c281498e7748)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Update menus
  and list stylings

### Patch Changes

- Updated dependencies
  [[`8ec6f10c`](https://github.com/getflip/swirl/commit/8ec6f10c1cba69f1cb45c87d6a26c281498e7748)]:
  - @getflip/swirl-components@0.291.0

## 0.290.0

### Minor Changes

- [#938](https://github.com/getflip/swirl/pull/938)
  [`fd04bac4`](https://github.com/getflip/swirl/commit/fd04bac4398bdf884a068e9bede9917a672aa99d)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Scroll into
  swirl-tab-bar tabs when focused

### Patch Changes

- Updated dependencies
  [[`fd04bac4`](https://github.com/getflip/swirl/commit/fd04bac4398bdf884a068e9bede9917a672aa99d)]:
  - @getflip/swirl-components@0.290.0

## 0.289.0

### Minor Changes

- [#934](https://github.com/getflip/swirl/pull/934)
  [`4d629ead`](https://github.com/getflip/swirl/commit/4d629ead6891b59cdecee7dbe51a4bb73b5ede1d)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Display a modal
  custom header border only if it's scrolled

* [#930](https://github.com/getflip/swirl/pull/930)
  [`6f1c2f8a`](https://github.com/getflip/swirl/commit/6f1c2f8aa83d560c22fd5f30d4417e8bdd815bb0)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Add a pill
  variant to swirl-tab-bar

### Patch Changes

- Updated dependencies
  [[`4d629ead`](https://github.com/getflip/swirl/commit/4d629ead6891b59cdecee7dbe51a4bb73b5ede1d),
  [`6f1c2f8a`](https://github.com/getflip/swirl/commit/6f1c2f8aa83d560c22fd5f30d4417e8bdd815bb0)]:
  - @getflip/swirl-components@0.289.0

## 0.288.0

### Minor Changes

- [`df507fb0`](https://github.com/getflip/swirl/commit/df507fb01042282d01ec59d7036a64269457bf55) -
  Fix spacing of option list items

### Patch Changes

- Updated dependencies
  [[`df507fb0`](https://github.com/getflip/swirl/commit/df507fb01042282d01ec59d7036a64269457bf55)]:
  - @getflip/swirl-components@0.288.0

## 0.287.0

### Minor Changes

- [#931](https://github.com/getflip/swirl/pull/931)
  [`3494448f`](https://github.com/getflip/swirl/commit/3494448fd1cd871f80fd75e68300cde1d89fb101)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Add avatar
  slot for menu items

### Patch Changes

- Updated dependencies
  [[`3494448f`](https://github.com/getflip/swirl/commit/3494448fd1cd871f80fd75e68300cde1d89fb101)]:
  - @getflip/swirl-components@0.287.0

## 0.286.0

### Minor Changes

- [#929](https://github.com/getflip/swirl/pull/929)
  [`2d1cab48`](https://github.com/getflip/swirl/commit/2d1cab480796727ae447f4c31d7e7457cbe5ab21)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Add contrast
  icon and Improve menu option functionality

### Patch Changes

- [#927](https://github.com/getflip/swirl/pull/927)
  [`b1af2e0c`](https://github.com/getflip/swirl/commit/b1af2e0c863e6725ea6d4be248c59edfe9560130)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Update the swirl-action-list-item
  suffix icon color

- Updated dependencies
  [[`b1af2e0c`](https://github.com/getflip/swirl/commit/b1af2e0c863e6725ea6d4be248c59edfe9560130),
  [`2d1cab48`](https://github.com/getflip/swirl/commit/2d1cab480796727ae447f4c31d7e7457cbe5ab21)]:
  - @getflip/swirl-components@0.286.0

## 0.285.0

### Minor Changes

- [#925](https://github.com/getflip/swirl/pull/925)
  [`0086a777`](https://github.com/getflip/swirl/commit/0086a777acef1270846e55f1ba8fc540c3e6490d)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Only activate items of
  swirl-resource-list via Enter when having a controlling element

### Patch Changes

- Updated dependencies
  [[`0086a777`](https://github.com/getflip/swirl/commit/0086a777acef1270846e55f1ba8fc540c3e6490d)]:
  - @getflip/swirl-components@0.285.0

## 0.284.0

### Minor Changes

- [`38ad9d21`](https://github.com/getflip/swirl/commit/38ad9d21c06021f045a8cf214c4bcaf6163aeb23)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "componentLoad" event to
  swirl-box

### Patch Changes

- Updated dependencies
  [[`38ad9d21`](https://github.com/getflip/swirl/commit/38ad9d21c06021f045a8cf214c4bcaf6163aeb23)]:
  - @getflip/swirl-components@0.284.0

## 0.283.1

### Patch Changes

- [`38e8f591`](https://github.com/getflip/swirl/commit/38e8f5919496f0c169a33457e668b92f2f25ef96)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Prevent swirl-resource-list-item
  meta text from wrapping

- Updated dependencies
  [[`38e8f591`](https://github.com/getflip/swirl/commit/38e8f5919496f0c169a33457e668b92f2f25ef96)]:
  - @getflip/swirl-components@0.283.1

## 0.283.0

### Minor Changes

- [#921](https://github.com/getflip/swirl/pull/921)
  [`ee1d6789`](https://github.com/getflip/swirl/commit/ee1d6789dc736a85a8034820a33b4f17fee998a7)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "isOpen" method to
  swirl-popover

### Patch Changes

- Updated dependencies
  [[`ee1d6789`](https://github.com/getflip/swirl/commit/ee1d6789dc736a85a8034820a33b4f17fee998a7)]:
  - @getflip/swirl-components@0.283.0

## 0.282.0

### Minor Changes

- [#918](https://github.com/getflip/swirl/pull/918)
  [`8731ea8d`](https://github.com/getflip/swirl/commit/8731ea8dc0dfcc4771e255a34e3e66913c1ed88e)
  Thanks [@danizep](https://github.com/danizep)! - Add optional gradient to
  SwirlCarousel

### Patch Changes

- Updated dependencies
  [[`8731ea8d`](https://github.com/getflip/swirl/commit/8731ea8dc0dfcc4771e255a34e3e66913c1ed88e)]:
  - @getflip/swirl-components@0.282.0

## 0.281.0

### Minor Changes

- [`151b6628`](https://github.com/getflip/swirl/commit/151b6628f927613e6980bd193a4a7aa73fc5a9d0) -
  Add separator spacing prop to resource list section

### Patch Changes

- Updated dependencies
  [[`151b6628`](https://github.com/getflip/swirl/commit/151b6628f927613e6980bd193a4a7aa73fc5a9d0)]:
  - @getflip/swirl-components@0.281.0

## 0.280.0

### Minor Changes

- [`0642fecf`](https://github.com/getflip/swirl/commit/0642fecf4c43a5f11d0e3136cb41261b1ab75f54) -
  add ai-filled icon

### Patch Changes

- [#914](https://github.com/getflip/swirl/pull/914)
  [`af8a985f`](https://github.com/getflip/swirl/commit/af8a985f6fc99135c91a5f0c079f13dff92d47ea)
  Thanks [@danizep](https://github.com/danizep)! - Fix SwirlButton style for
  outline primary

- Updated dependencies
  [[`0642fecf`](https://github.com/getflip/swirl/commit/0642fecf4c43a5f11d0e3136cb41261b1ab75f54),
  [`af8a985f`](https://github.com/getflip/swirl/commit/af8a985f6fc99135c91a5f0c079f13dff92d47ea)]:
  - @getflip/swirl-components@0.280.0

## 0.279.0

### Minor Changes

- [#911](https://github.com/getflip/swirl/pull/911)
  [`4bf7cd44`](https://github.com/getflip/swirl/commit/4bf7cd44afd0c912379de47d0f7c4d48caeac7eb)
  Thanks [@danizep](https://github.com/danizep)! - Allow to specify padding and
  spacing on SwirlCarousel

### Patch Changes

- Updated dependencies
  [[`4bf7cd44`](https://github.com/getflip/swirl/commit/4bf7cd44afd0c912379de47d0f7c4d48caeac7eb)]:
  - @getflip/swirl-components@0.279.0

## 0.278.0

### Minor Changes

- [`304b9f20`](https://github.com/getflip/swirl/commit/304b9f20d85764eee1be4de401c57e60baaf53df) -
  Fix Resource list separator

### Patch Changes

- Updated dependencies
  [[`304b9f20`](https://github.com/getflip/swirl/commit/304b9f20d85764eee1be4de401c57e60baaf53df)]:
  - @getflip/swirl-components@0.278.0

## 0.277.0

### Minor Changes

- [#905](https://github.com/getflip/swirl/pull/905)
  [`951c9da3`](https://github.com/getflip/swirl/commit/951c9da368fe13549a1e76a160ac55bf6c084804)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Update Inter font files, adding a
  separate italic font

### Patch Changes

- Updated dependencies
  [[`951c9da3`](https://github.com/getflip/swirl/commit/951c9da368fe13549a1e76a160ac55bf6c084804)]:
  - @getflip/swirl-components@0.277.0

## 0.276.0

### Minor Changes

- [#906](https://github.com/getflip/swirl/pull/906)
  [`4252eaa3`](https://github.com/getflip/swirl/commit/4252eaa32a21506c187c2462f7caad47cd05b33d)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Adjust hidden
  images count in swirl-image-grid

* [#908](https://github.com/getflip/swirl/pull/908)
  [`34e336cd`](https://github.com/getflip/swirl/commit/34e336cd0e51907264981eac40b9441c23846123)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Add option for
  swirl-button to inherit font size and line height

### Patch Changes

- Updated dependencies
  [[`4252eaa3`](https://github.com/getflip/swirl/commit/4252eaa32a21506c187c2462f7caad47cd05b33d),
  [`34e336cd`](https://github.com/getflip/swirl/commit/34e336cd0e51907264981eac40b9441c23846123)]:
  - @getflip/swirl-components@0.276.0

## 0.275.0

### Minor Changes

- [#903](https://github.com/getflip/swirl/pull/903)
  [`6ec35326`](https://github.com/getflip/swirl/commit/6ec35326a414074d124be6b8ec71524dfd213d71)
  Thanks [@danizep](https://github.com/danizep)! - Allow to specify
  SwirlButtonGroup spacing

### Patch Changes

- Updated dependencies
  [[`6ec35326`](https://github.com/getflip/swirl/commit/6ec35326a414074d124be6b8ec71524dfd213d71)]:
  - @getflip/swirl-components@0.275.0

## 0.274.1

### Patch Changes

- [#901](https://github.com/getflip/swirl/pull/901)
  [`deda36d9`](https://github.com/getflip/swirl/commit/deda36d9c5047e07ab5f6e6658d249280a82e433)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix hover and active state
  swirl-button colors for plain/primary variant.

- Updated dependencies
  [[`deda36d9`](https://github.com/getflip/swirl/commit/deda36d9c5047e07ab5f6e6658d249280a82e433)]:
  - @getflip/swirl-components@0.274.1

## 0.274.0

### Minor Changes

- [#898](https://github.com/getflip/swirl/pull/898)
  [`7d3fd460`](https://github.com/getflip/swirl/commit/7d3fd460644f5a61b8b4f00b294f27caef80bfa4)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Emit a
  componentLoad event from swirl-card

### Patch Changes

- Updated dependencies
  [[`7d3fd460`](https://github.com/getflip/swirl/commit/7d3fd460644f5a61b8b4f00b294f27caef80bfa4)]:
  - @getflip/swirl-components@0.274.0

## 0.273.0

### Minor Changes

- [#896](https://github.com/getflip/swirl/pull/896)
  [`1285c17b`](https://github.com/getflip/swirl/commit/1285c17b47c806a1381ae226b3accd4dcc1a7b7d)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Let swirl-date-picker determine
  the first day of the week via the locale

### Patch Changes

- Updated dependencies
  [[`1285c17b`](https://github.com/getflip/swirl/commit/1285c17b47c806a1381ae226b3accd4dcc1a7b7d)]:
  - @getflip/swirl-components@0.273.0

## 0.272.0

### Minor Changes

- [#894](https://github.com/getflip/swirl/pull/894)
  [`96108e15`](https://github.com/getflip/swirl/commit/96108e15d55955d2e929b52bd7812f27fd692ff6)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Intersecting
  image-grid-item images only load if they're visible in the final state

### Patch Changes

- Updated dependencies
  [[`96108e15`](https://github.com/getflip/swirl/commit/96108e15d55955d2e929b52bd7812f27fd692ff6)]:
  - @getflip/swirl-components@0.272.0

## 0.271.0

### Minor Changes

- [#892](https://github.com/getflip/swirl/pull/892)
  [`4c864573`](https://github.com/getflip/swirl/commit/4c8645735afa277c12c4f71464ac2965a3ac5e90)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "initial-mobile-view" prop to
  swirl-app-layout

### Patch Changes

- Updated dependencies
  [[`4c864573`](https://github.com/getflip/swirl/commit/4c8645735afa277c12c4f71464ac2965a3ac5e90)]:
  - @getflip/swirl-components@0.271.0

## 0.270.0

### Minor Changes

- [#890](https://github.com/getflip/swirl/pull/890)
  [`759d7b39`](https://github.com/getflip/swirl/commit/759d7b39631bdb8321a06eedf6d88409133083fb)
  Thanks [@maraikeschneider](https://github.com/maraikeschneider)! - Fix layout
  of multi-select values in select component

### Patch Changes

- Updated dependencies
  [[`759d7b39`](https://github.com/getflip/swirl/commit/759d7b39631bdb8321a06eedf6d88409133083fb)]:
  - @getflip/swirl-components@0.270.0

## 0.269.0

### Minor Changes

- [#878](https://github.com/getflip/swirl/pull/878)
  [`9834809c`](https://github.com/getflip/swirl/commit/9834809c8c283d03183c54c3fcc794d4770853c4)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Add a
  swirl-resource-list-section component

### Patch Changes

- Updated dependencies
  [[`9834809c`](https://github.com/getflip/swirl/commit/9834809c8c283d03183c54c3fcc794d4770853c4)]:
  - @getflip/swirl-components@0.269.0

## 0.268.0

### Minor Changes

- [#887](https://github.com/getflip/swirl/pull/887)
  [`20797647`](https://github.com/getflip/swirl/commit/2079764764e6fb98752dc8ca7cd93f1d0aff5125)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add
  inventory-off icon

### Patch Changes

- Updated dependencies
  [[`20797647`](https://github.com/getflip/swirl/commit/2079764764e6fb98752dc8ca7cd93f1d0aff5125)]:
  - @getflip/swirl-components@0.268.0

## 0.267.0

### Minor Changes

- [#885](https://github.com/getflip/swirl/pull/885)
  [`f329dddb`](https://github.com/getflip/swirl/commit/f329dddbb3f2b75756061f09d082ac780625d1a1)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add color and
  label prop to swirl-separator

### Patch Changes

- Updated dependencies
  [[`f329dddb`](https://github.com/getflip/swirl/commit/f329dddbb3f2b75756061f09d082ac780625d1a1)]:
  - @getflip/swirl-components@0.267.0

## 0.266.0

### Minor Changes

- [#880](https://github.com/getflip/swirl/pull/880)
  [`96ee1752`](https://github.com/getflip/swirl/commit/96ee1752afc61f04f34bf7f327e924683dacf895)
  Thanks [@tobias-bahls](https://github.com/tobias-bahls)! - Add new
  deployed-code icon

### Patch Changes

- Updated dependencies
  [[`96ee1752`](https://github.com/getflip/swirl/commit/96ee1752afc61f04f34bf7f327e924683dacf895)]:
  - @getflip/swirl-components@0.266.0

## 0.265.0

### Minor Changes

- [#882](https://github.com/getflip/swirl/pull/882)
  [`dc338d7c`](https://github.com/getflip/swirl/commit/dc338d7c58d9d5eab61a44b450bcf0c4201b9444)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add highlight
  color to swirl-separator

### Patch Changes

- Updated dependencies
  [[`dc338d7c`](https://github.com/getflip/swirl/commit/dc338d7c58d9d5eab61a44b450bcf0c4201b9444)]:
  - @getflip/swirl-components@0.265.0

## 0.264.0

### Minor Changes

- [`e5b37c97`](https://github.com/getflip/swirl/commit/e5b37c97692309b064b01cfeab54cb6ed58536e2)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add icon

### Patch Changes

- Updated dependencies
  [[`e5b37c97`](https://github.com/getflip/swirl/commit/e5b37c97692309b064b01cfeab54cb6ed58536e2)]:
  - @getflip/swirl-components@0.264.0

## 0.263.0

### Minor Changes

- [`2ca763ad`](https://github.com/getflip/swirl/commit/2ca763ad5ba6ba5190a370342fc857244fa8c772)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "key" icon

### Patch Changes

- Updated dependencies
  [[`2ca763ad`](https://github.com/getflip/swirl/commit/2ca763ad5ba6ba5190a370342fc857244fa8c772)]:
  - @getflip/swirl-components@0.263.0

## 0.262.0

### Minor Changes

- [#876](https://github.com/getflip/swirl/pull/876)
  [`900d5281`](https://github.com/getflip/swirl/commit/900d5281c969830bc802f6a52594c39a650a53e5)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add icon

### Patch Changes

- Updated dependencies
  [[`900d5281`](https://github.com/getflip/swirl/commit/900d5281c969830bc802f6a52594c39a650a53e5)]:
  - @getflip/swirl-components@0.262.0

## 0.261.0

### Minor Changes

- [#874](https://github.com/getflip/swirl/pull/874)
  [`7e350123`](https://github.com/getflip/swirl/commit/7e350123bc7fba58e1dfee000247cdc2905a4c39)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Add option to
  modify minHeight and contentGap of swirl-modal, add option to add an
  aria-label to swirl-switch

### Patch Changes

- Updated dependencies
  [[`7e350123`](https://github.com/getflip/swirl/commit/7e350123bc7fba58e1dfee000247cdc2905a4c39)]:
  - @getflip/swirl-components@0.261.0

## 0.260.0

### Minor Changes

- [#872](https://github.com/getflip/swirl/pull/872)
  [`fa7e7a99`](https://github.com/getflip/swirl/commit/fa7e7a99a7d6dfc89d7c2c8c3d756f8bea764ccd)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Force icon
  props on icon change in swirl-tag

### Patch Changes

- Updated dependencies
  [[`fa7e7a99`](https://github.com/getflip/swirl/commit/fa7e7a99a7d6dfc89d7c2c8c3d756f8bea764ccd)]:
  - @getflip/swirl-components@0.260.0

## 0.259.1

### Patch Changes

- [`b033e434`](https://github.com/getflip/swirl/commit/b033e43439f9f6cd72c6d21066ba7256f65a64d1)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Force swirl-date-input popover to
  front on mobile viewports

- Updated dependencies
  [[`b033e434`](https://github.com/getflip/swirl/commit/b033e43439f9f6cd72c6d21066ba7256f65a64d1)]:
  - @getflip/swirl-components@0.259.1

## 0.259.0

### Minor Changes

- [`228e7beb`](https://github.com/getflip/swirl/commit/228e7beb348f3d9939ae9bfb734082827941aef0) -
  Update Shell Badge position

### Patch Changes

- Updated dependencies
  [[`228e7beb`](https://github.com/getflip/swirl/commit/228e7beb348f3d9939ae9bfb734082827941aef0)]:
  - @getflip/swirl-components@0.259.0

## 0.258.0

### Minor Changes

- [#868](https://github.com/getflip/swirl/pull/868)
  [`ed1c605d`](https://github.com/getflip/swirl/commit/ed1c605d0cd7904c2bf6576780456aca4f339260)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Fix
  swirl-image-grid overlays and add additional swirl-modal customizations

### Patch Changes

- Updated dependencies
  [[`ed1c605d`](https://github.com/getflip/swirl/commit/ed1c605d0cd7904c2bf6576780456aca4f339260)]:
  - @getflip/swirl-components@0.258.0

## 0.257.1

### Patch Changes

- Updated dependencies []:
  - @getflip/swirl-components@0.257.1

## 0.257.0

### Minor Changes

- [#864](https://github.com/getflip/swirl/pull/864)
  [`ecbd8609`](https://github.com/getflip/swirl/commit/ecbd860903169e635c00a8c2384b1c4139201915)
  Thanks [@webspaceadam](https://github.com/webspaceadam)! - Added animation and
  wrapper element to swirl navigation item component

### Patch Changes

- Updated dependencies
  [[`ecbd8609`](https://github.com/getflip/swirl/commit/ecbd860903169e635c00a8c2384b1c4139201915)]:
  - @getflip/swirl-components@0.257.0

## 0.256.2

### Patch Changes

- [#862](https://github.com/getflip/swirl/pull/862)
  [`f5d91707`](https://github.com/getflip/swirl/commit/f5d91707d06757e62d5d27e152aed97d9c80b92e)
  Thanks [@webspaceadam](https://github.com/webspaceadam)! - Made check for
  expandable component clearer

* [#862](https://github.com/getflip/swirl/pull/862)
  [`f5d91707`](https://github.com/getflip/swirl/commit/f5d91707d06757e62d5d27e152aed97d9c80b92e)
  Thanks [@webspaceadam](https://github.com/webspaceadam)! - Fixed expandable
  event swollowing

* Updated dependencies
  [[`f5d91707`](https://github.com/getflip/swirl/commit/f5d91707d06757e62d5d27e152aed97d9c80b92e),
  [`f5d91707`](https://github.com/getflip/swirl/commit/f5d91707d06757e62d5d27e152aed97d9c80b92e)]:
  - @getflip/swirl-components@0.256.2

## 0.256.1

### Patch Changes

- [#860](https://github.com/getflip/swirl/pull/860)
  [`fc1e576a`](https://github.com/getflip/swirl/commit/fc1e576a90245b42bacb5fa79304d16857c34d21)
  Thanks [@webspaceadam](https://github.com/webspaceadam)! - Fixed expandable
  event swollowing

- Updated dependencies
  [[`fc1e576a`](https://github.com/getflip/swirl/commit/fc1e576a90245b42bacb5fa79304d16857c34d21)]:
  - @getflip/swirl-components@0.256.1

## 0.256.0

### Minor Changes

- [#853](https://github.com/getflip/swirl/pull/853)
  [`9ef1d493`](https://github.com/getflip/swirl/commit/9ef1d4938a1fe84e9f56d8f60396824604fb59bc)
  Thanks [@webspaceadam](https://github.com/webspaceadam)! - Refactored Swirl
  Tree Navigation Item

### Patch Changes

- Updated dependencies
  [[`9ef1d493`](https://github.com/getflip/swirl/commit/9ef1d4938a1fe84e9f56d8f60396824604fb59bc)]:
  - @getflip/swirl-components@0.256.0

## 0.255.0

### Minor Changes

- [#856](https://github.com/getflip/swirl/pull/856)
  [`f0ad90c4`](https://github.com/getflip/swirl/commit/f0ad90c49defa3aa8332b99339075001c8386564)
  Thanks [@webspaceadam](https://github.com/webspaceadam)! - Added secondary
  label and changed tooltip color

* [#857](https://github.com/getflip/swirl/pull/857)
  [`d3a68077`](https://github.com/getflip/swirl/commit/d3a68077f15c596f6fed41bc375c2e319ae75b89)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add
  iconPosition prop to swirl-tag

### Patch Changes

- Updated dependencies
  [[`f0ad90c4`](https://github.com/getflip/swirl/commit/f0ad90c49defa3aa8332b99339075001c8386564),
  [`d3a68077`](https://github.com/getflip/swirl/commit/d3a68077f15c596f6fed41bc375c2e319ae75b89)]:
  - @getflip/swirl-components@0.255.0

## 0.254.1

### Patch Changes

- [`59d8466f`](https://github.com/getflip/swirl/commit/59d8466fbfa2e53b416233759100c03574cd8b8e)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix disabled styles of
  swirl-button when used as a link

- Updated dependencies
  [[`59d8466f`](https://github.com/getflip/swirl/commit/59d8466fbfa2e53b416233759100c03574cd8b8e)]:
  - @getflip/swirl-components@0.254.1

## 0.254.0

### Minor Changes

- [`31540c9a`](https://github.com/getflip/swirl/commit/31540c9a09aa3bcf8cebe3406f0cd2fb54f9682f)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add post approval icon

### Patch Changes

- Updated dependencies
  [[`31540c9a`](https://github.com/getflip/swirl/commit/31540c9a09aa3bcf8cebe3406f0cd2fb54f9682f)]:
  - @getflip/swirl-components@0.254.0

## 0.253.0

### Minor Changes

- [`2a44f406`](https://github.com/getflip/swirl/commit/2a44f4067ddf8636c2e9b03fdde9d7e8bf72af4c)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "tooltip" prop to swirl-radio

### Patch Changes

- Updated dependencies
  [[`2a44f406`](https://github.com/getflip/swirl/commit/2a44f4067ddf8636c2e9b03fdde9d7e8bf72af4c)]:
  - @getflip/swirl-components@0.253.0

## 0.252.1

### Patch Changes

- [#850](https://github.com/getflip/swirl/pull/850)
  [`d97f762b`](https://github.com/getflip/swirl/commit/d97f762b1b38fcb0d5136845b78256046059c729)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Hide the
  swirl-shell-navigation-item gradient if collapsed

- Updated dependencies
  [[`d97f762b`](https://github.com/getflip/swirl/commit/d97f762b1b38fcb0d5136845b78256046059c729)]:
  - @getflip/swirl-components@0.252.1

## 0.252.0

### Minor Changes

- [#845](https://github.com/getflip/swirl/pull/845)
  [`63609b09`](https://github.com/getflip/swirl/commit/63609b0941b8121e542cbed881ab1c8ae91cd1a9)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Fix
  swirl-app-bar to allow truncation of heading

### Patch Changes

- Updated dependencies
  [[`63609b09`](https://github.com/getflip/swirl/commit/63609b0941b8121e542cbed881ab1c8ae91cd1a9)]:
  - @getflip/swirl-components@0.252.0

## 0.251.0

### Minor Changes

- [#846](https://github.com/getflip/swirl/pull/846)
  [`9012ceca`](https://github.com/getflip/swirl/commit/9012cecaf6816a262388ff4f021b92fe5d6e2770)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Remove
  duplicate menu shadow

### Patch Changes

- Updated dependencies
  [[`9012ceca`](https://github.com/getflip/swirl/commit/9012cecaf6816a262388ff4f021b92fe5d6e2770)]:
  - @getflip/swirl-components@0.251.0

## 0.250.0

### Minor Changes

- [#839](https://github.com/getflip/swirl/pull/839)
  [`de49d0e6`](https://github.com/getflip/swirl/commit/de49d0e6abc6452ec334bf848a1eb0709d129897)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Improve
  loading and gif handling

### Patch Changes

- Updated dependencies
  [[`de49d0e6`](https://github.com/getflip/swirl/commit/de49d0e6abc6452ec334bf848a1eb0709d129897)]:
  - @getflip/swirl-components@0.250.0

## 0.249.1

### Patch Changes

- [`6a531e70`](https://github.com/getflip/swirl/commit/6a531e7041d5208604f2f6dd3fa7429acd6aa3ff)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Minor styling fix for
  swirl-select

- Updated dependencies
  [[`6a531e70`](https://github.com/getflip/swirl/commit/6a531e7041d5208604f2f6dd3fa7429acd6aa3ff)]:
  - @getflip/swirl-components@0.249.1

## 0.249.0

### Minor Changes

- [#838](https://github.com/getflip/swirl/pull/838)
  [`1f6c1d13`](https://github.com/getflip/swirl/commit/1f6c1d133c82cc2891301a2acc8b9427951fcc6b)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Add
  swirl-toggle-button and swirl-toggle-group components

### Patch Changes

- Updated dependencies
  [[`1f6c1d13`](https://github.com/getflip/swirl/commit/1f6c1d133c82cc2891301a2acc8b9427951fcc6b)]:
  - @getflip/swirl-components@0.249.0

## 0.248.0

### Minor Changes

- [`14e5b4b6`](https://github.com/getflip/swirl/commit/14e5b4b6c32e54dcd44dbccde5179b1dd0dc153b)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "standalone" prop to
  swirl-select

### Patch Changes

- Updated dependencies
  [[`14e5b4b6`](https://github.com/getflip/swirl/commit/14e5b4b6c32e54dcd44dbccde5179b1dd0dc153b)]:
  - @getflip/swirl-components@0.248.0

## 0.247.1

### Patch Changes

- [`b36913d7`](https://github.com/getflip/swirl/commit/b36913d7e431c755cdf2bcdd8e0048dd1bbe7464)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix a minor styling issue of the
  swirl-pagination component

- Updated dependencies
  [[`b36913d7`](https://github.com/getflip/swirl/commit/b36913d7e431c755cdf2bcdd8e0048dd1bbe7464)]:
  - @getflip/swirl-components@0.247.1

## 0.247.0

### Minor Changes

- [#835](https://github.com/getflip/swirl/pull/835)
  [`2a7aebd1`](https://github.com/getflip/swirl/commit/2a7aebd1e210a5d98913083ea5b8520bd7421ad6)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "avatar" slot to
  swirl-option-list-item

### Patch Changes

- Updated dependencies
  [[`2a7aebd1`](https://github.com/getflip/swirl/commit/2a7aebd1e210a5d98913083ea5b8520bd7421ad6)]:
  - @getflip/swirl-components@0.247.0

## 0.246.0

### Minor Changes

- [#833](https://github.com/getflip/swirl/pull/833)
  [`02ef115a`](https://github.com/getflip/swirl/commit/02ef115a7b41be4eb2b827e1c8ba4ac03934dcfd)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Fix value
  update issue in the swirl-date-input component

### Patch Changes

- Updated dependencies
  [[`02ef115a`](https://github.com/getflip/swirl/commit/02ef115a7b41be4eb2b827e1c8ba4ac03934dcfd)]:
  - @getflip/swirl-components@0.246.0

## 0.245.0

### Minor Changes

- [#827](https://github.com/getflip/swirl/pull/827)
  [`091d8868`](https://github.com/getflip/swirl/commit/091d88684f020c37ae2d40300c55e8f49e42ec36)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Update shell
  nav item styles

### Patch Changes

- Updated dependencies
  [[`091d8868`](https://github.com/getflip/swirl/commit/091d88684f020c37ae2d40300c55e8f49e42ec36)]:
  - @getflip/swirl-components@0.245.0

## 0.244.0

### Minor Changes

- [#830](https://github.com/getflip/swirl/pull/830)
  [`0772ac8a`](https://github.com/getflip/swirl/commit/0772ac8a4031b73faa1e31058d625a2cf5e6e031)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Pass the
  datepicker start date in the short ISO format

### Patch Changes

- Updated dependencies
  [[`0772ac8a`](https://github.com/getflip/swirl/commit/0772ac8a4031b73faa1e31058d625a2cf5e6e031)]:
  - @getflip/swirl-components@0.244.0

## 0.243.0

### Minor Changes

- [#828](https://github.com/getflip/swirl/pull/828)
  [`d2cc34fa`](https://github.com/getflip/swirl/commit/d2cc34fa7bd77ffb1217334b7051f890553f0cc8)
  Thanks [@matvlaovi-flip](https://github.com/matvlaovi-flip)! - Make
  swirl-date-picker in the swirl-date-input open on the selected date

### Patch Changes

- Updated dependencies
  [[`d2cc34fa`](https://github.com/getflip/swirl/commit/d2cc34fa7bd77ffb1217334b7051f890553f0cc8)]:
  - @getflip/swirl-components@0.243.0

## 0.242.0

### Minor Changes

- [#825](https://github.com/getflip/swirl/pull/825)
  [`5fc723fa`](https://github.com/getflip/swirl/commit/5fc723facdd2311bb8ae3e27de31ef996e274fb4)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Make image
  grid static image sizes

### Patch Changes

- Updated dependencies
  [[`5fc723fa`](https://github.com/getflip/swirl/commit/5fc723facdd2311bb8ae3e27de31ef996e274fb4)]:
  - @getflip/swirl-components@0.242.0

## 0.241.4

### Patch Changes

- [#823](https://github.com/getflip/swirl/pull/823)
  [`c330be6d`](https://github.com/getflip/swirl/commit/c330be6df11783c0defa2b741928b7e564183241)
  Thanks [@webspaceadam](https://github.com/webspaceadam)! - Fixed positioning
  of swirl-toolbar children through the wrap property

- Updated dependencies
  [[`c330be6d`](https://github.com/getflip/swirl/commit/c330be6df11783c0defa2b741928b7e564183241)]:
  - @getflip/swirl-components@0.241.4

## 0.241.3

### Patch Changes

- [#821](https://github.com/getflip/swirl/pull/821)
  [`2cdc24e3`](https://github.com/getflip/swirl/commit/2cdc24e3296d5354102d7628ae734ed25f861f93)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Fix
  swirl-option-list-item applied width

- Updated dependencies
  [[`2cdc24e3`](https://github.com/getflip/swirl/commit/2cdc24e3296d5354102d7628ae734ed25f861f93)]:
  - @getflip/swirl-components@0.241.3

## 0.241.2

### Patch Changes

- [#819](https://github.com/getflip/swirl/pull/819)
  [`1bd66440`](https://github.com/getflip/swirl/commit/1bd66440355b44833f9b89dd7a925a0de7c44b61)
  Thanks [@danizep](https://github.com/danizep)! - Add large size to flat, plain
  and on-image SwirlButtons

- Updated dependencies
  [[`1bd66440`](https://github.com/getflip/swirl/commit/1bd66440355b44833f9b89dd7a925a0de7c44b61)]:
  - @getflip/swirl-components@0.241.2

## 0.241.1

### Patch Changes

- [`cf172218`](https://github.com/getflip/swirl/commit/cf172218751c3ea8d52e97020702bb1a0d1c8b5b)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Reduce the amount of
  swirl-tooltip repositionings

- Updated dependencies
  [[`cf172218`](https://github.com/getflip/swirl/commit/cf172218751c3ea8d52e97020702bb1a0d1c8b5b)]:
  - @getflip/swirl-components@0.241.1

## 0.241.0

### Minor Changes

- [`b3f8bbeb`](https://github.com/getflip/swirl/commit/b3f8bbeb32f85c7d4ad4a611b95c5c1439768856) -
  Update gif controls icon size

### Patch Changes

- Updated dependencies
  [[`b3f8bbeb`](https://github.com/getflip/swirl/commit/b3f8bbeb32f85c7d4ad4a611b95c5c1439768856)]:
  - @getflip/swirl-components@0.241.0

## 0.240.1

### Patch Changes

- [`c69cf843`](https://github.com/getflip/swirl/commit/c69cf843057ad7e2459cb80b8aaf1714879dcdec)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix children update issue of
  swirl-tree-view-item

- Updated dependencies
  [[`c69cf843`](https://github.com/getflip/swirl/commit/c69cf843057ad7e2459cb80b8aaf1714879dcdec)]:
  - @getflip/swirl-components@0.240.1

## 0.240.0

### Minor Changes

- [#813](https://github.com/getflip/swirl/pull/813)
  [`b6f26c1a`](https://github.com/getflip/swirl/commit/b6f26c1a8dc26eb2e0d45f3691301d75553a0122)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Add gif
  playback functionality to image grid items

### Patch Changes

- Updated dependencies
  [[`b6f26c1a`](https://github.com/getflip/swirl/commit/b6f26c1a8dc26eb2e0d45f3691301d75553a0122)]:
  - @getflip/swirl-components@0.240.0

## 0.239.1

### Patch Changes

- [`5af61856`](https://github.com/getflip/swirl/commit/5af61856e645072dda5059a285465be703252199)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-lightbox focus trap
  being triggered too early in some cases

- Updated dependencies
  [[`5af61856`](https://github.com/getflip/swirl/commit/5af61856e645072dda5059a285465be703252199)]:
  - @getflip/swirl-components@0.239.1

## 0.239.0

### Minor Changes

- [#810](https://github.com/getflip/swirl/pull/810)
  [`fea94a96`](https://github.com/getflip/swirl/commit/fea94a96753fa7fb1537e5d6430b22be3d11b791)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Added prop to
  disable expanding tree items

* [#808](https://github.com/getflip/swirl/pull/808)
  [`229add12`](https://github.com/getflip/swirl/commit/229add12139d2015c794f5108915b676de0501cf)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Replaced gif
  icon

### Patch Changes

- Updated dependencies
  [[`fea94a96`](https://github.com/getflip/swirl/commit/fea94a96753fa7fb1537e5d6430b22be3d11b791),
  [`229add12`](https://github.com/getflip/swirl/commit/229add12139d2015c794f5108915b676de0501cf)]:
  - @getflip/swirl-components@0.239.0

## 0.238.0

### Minor Changes

- [#806](https://github.com/getflip/swirl/pull/806)
  [`e8981393`](https://github.com/getflip/swirl/commit/e8981393a765e106a8006df7a2752438aa3b9350)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Add color
  selector to tree view item icons

### Patch Changes

- Updated dependencies
  [[`e8981393`](https://github.com/getflip/swirl/commit/e8981393a765e106a8006df7a2752438aa3b9350)]:
  - @getflip/swirl-components@0.238.0

## 0.237.0

### Minor Changes

- [#804](https://github.com/getflip/swirl/pull/804)
  [`1e4569a1`](https://github.com/getflip/swirl/commit/1e4569a196c9efb0c7d221685722253fb7ea23f9)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "collapsibleNavigation" prop
  to swirl-app-layout to allow users to collapse the navigation

### Patch Changes

- Updated dependencies
  [[`1e4569a1`](https://github.com/getflip/swirl/commit/1e4569a196c9efb0c7d221685722253fb7ea23f9)]:
  - @getflip/swirl-components@0.237.0

## 0.236.1

### Patch Changes

- [#802](https://github.com/getflip/swirl/pull/802)
  [`ec850064`](https://github.com/getflip/swirl/commit/ec850064fe4e3639222161bce3c3a313ba9bc698)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-shell-layout and
  swirl-app-layout scroll detection and border visibility
- Updated dependencies
  [[`ec850064`](https://github.com/getflip/swirl/commit/ec850064fe4e3639222161bce3c3a313ba9bc698)]:
  - @getflip/swirl-components@0.236.1

## 0.236.0

### Minor Changes

- [#800](https://github.com/getflip/swirl/pull/800)
  [`369515d4`](https://github.com/getflip/swirl/commit/369515d4e38ed4b0c63977c529fcf06ca8d5dfc0)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add
  bordered-block-end-when-scrolled and bordered-block-start-when-scrolled props
  to swirl-box

* [#800](https://github.com/getflip/swirl/pull/800)
  [`369515d4`](https://github.com/getflip/swirl/commit/369515d4e38ed4b0c63977c529fcf06ca8d5dfc0)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Reveal borders of
  swirl-shell-layout and swirl-app-layout on scroll

### Patch Changes

- [`d7142aa4`](https://github.com/getflip/swirl/commit/d7142aa41ea06e662155d221285196d85ff58572)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix a keyboard control issue of
  swirl-tree-view

- Updated dependencies
  [[`369515d4`](https://github.com/getflip/swirl/commit/369515d4e38ed4b0c63977c529fcf06ca8d5dfc0),
  [`369515d4`](https://github.com/getflip/swirl/commit/369515d4e38ed4b0c63977c529fcf06ca8d5dfc0),
  [`d7142aa4`](https://github.com/getflip/swirl/commit/d7142aa41ea06e662155d221285196d85ff58572)]:
  - @getflip/swirl-components@0.236.0

## 0.235.1

### Patch Changes

- [#798](https://github.com/getflip/swirl/pull/798)
  [`cadf77f3`](https://github.com/getflip/swirl/commit/cadf77f34397e530e35060dbc31e1c71b6141ea2)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Prevent
  valueChange event propagation in swirl-select

- Updated dependencies
  [[`cadf77f3`](https://github.com/getflip/swirl/commit/cadf77f34397e530e35060dbc31e1c71b6141ea2)]:
  - @getflip/swirl-components@0.235.1

## 0.235.0

### Minor Changes

- [#796](https://github.com/getflip/swirl/pull/796)
  [`95a50fe3`](https://github.com/getflip/swirl/commit/95a50fe33070170ccee37d3d5a4ff3cfc6047458)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Remove drag
  behavior when the swirl-lightbox has only one item

### Patch Changes

- [`f66bfa94`](https://github.com/getflip/swirl/commit/f66bfa94fc5d230d71fb1efe8d3ded1d8d6dbc0b)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Only emit swirl-tree-view-item
  expansion state events if not already in same state
- Updated dependencies
  [[`95a50fe3`](https://github.com/getflip/swirl/commit/95a50fe33070170ccee37d3d5a4ff3cfc6047458),
  [`f66bfa94`](https://github.com/getflip/swirl/commit/f66bfa94fc5d230d71fb1efe8d3ded1d8d6dbc0b)]:
  - @getflip/swirl-components@0.235.0

## 0.234.0

### Minor Changes

- [#794](https://github.com/getflip/swirl/pull/794)
  [`28309df9`](https://github.com/getflip/swirl/commit/28309df93eef2c55134ac1f51c60c073662d6860)
  Thanks [@danizep](https://github.com/danizep)! - Add livestream icons

### Patch Changes

- Updated dependencies
  [[`28309df9`](https://github.com/getflip/swirl/commit/28309df93eef2c55134ac1f51c60c073662d6860)]:
  - @getflip/swirl-components@0.234.0

## 0.233.1

### Patch Changes

- [`0ec94e7e`](https://github.com/getflip/swirl/commit/0ec94e7e002a3c00ed43cc31125e47575506cfac)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Adjust swirl-tree-view expansion
  change event

- Updated dependencies
  [[`0ec94e7e`](https://github.com/getflip/swirl/commit/0ec94e7e002a3c00ed43cc31125e47575506cfac)]:
  - @getflip/swirl-components@0.233.1

## 0.233.0

### Minor Changes

- [#789](https://github.com/getflip/swirl/pull/789)
  [`8fc64d9c`](https://github.com/getflip/swirl/commit/8fc64d9c1637c04e46ecaf221199e23be73379ef)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add swirl-tree-view and
  swirl-tree-view-item components

### Patch Changes

- Updated dependencies
  [[`8fc64d9c`](https://github.com/getflip/swirl/commit/8fc64d9c1637c04e46ecaf221199e23be73379ef)]:
  - @getflip/swirl-components@0.233.0

## 0.232.0

### Minor Changes

- [`c917a77a`](https://github.com/getflip/swirl/commit/c917a77a2bd1b378d6176f667b4e25e175ca9f3e)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Align package versions

### Patch Changes

- Updated dependencies
  [[`62afe3d8`](https://github.com/getflip/swirl/commit/62afe3d80984f5016703b178412e9120d68b400e),
  [`c917a77a`](https://github.com/getflip/swirl/commit/c917a77a2bd1b378d6176f667b4e25e175ca9f3e)]:
  - @getflip/swirl-components@0.231.0

## 0.231.0

### Minor Changes

- [`63a350b4`](https://github.com/getflip/swirl/commit/63a350b4b3567954149ae1159f660a6fe748323d)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add icons

### Patch Changes

- [`63a350b4`](https://github.com/getflip/swirl/commit/63a350b4b3567954149ae1159f660a6fe748323d)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Minor style adjustments of teh
  swirl-shell-layout

- Updated dependencies
  [[`63a350b4`](https://github.com/getflip/swirl/commit/63a350b4b3567954149ae1159f660a6fe748323d)]:
  - @getflip/swirl-components@0.230.1

## 0.230.0

### Minor Changes

- [#787](https://github.com/getflip/swirl/pull/787)
  [`08326ecc`](https://github.com/getflip/swirl/commit/08326ecc29ae06fa14ee77705c3d6858c6bf27c8)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Fix
  Navigation labels not showing

### Patch Changes

- Updated dependencies
  [[`08326ecc`](https://github.com/getflip/swirl/commit/08326ecc29ae06fa14ee77705c3d6858c6bf27c8)]:
  - @getflip/swirl-components@0.230.0

## 0.229.0

### Minor Changes

- [`c22e465f`](https://github.com/getflip/swirl/commit/c22e465fbb938e2da9900a0c1390ed2458b32ddb) -
  Fix changeset

### Patch Changes

- [#785](https://github.com/getflip/swirl/pull/785)
  [`947da5d3`](https://github.com/getflip/swirl/commit/947da5d3cc60b5a0e040c487ae4b3c5137294c51)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add spacing
  prop to swirl-resource-list

- Updated dependencies
  [[`947da5d3`](https://github.com/getflip/swirl/commit/947da5d3cc60b5a0e040c487ae4b3c5137294c51),
  [`c22e465f`](https://github.com/getflip/swirl/commit/c22e465fbb938e2da9900a0c1390ed2458b32ddb)]:
  - @getflip/swirl-components@0.229.0

## 0.228.0

### Minor Changes

- [`815a91bd`](https://github.com/getflip/swirl/commit/815a91bd6b0e2348e3277073116004f50db77477)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add icons "public" and
  "public-off"

### Patch Changes

- Updated dependencies
  [[`815a91bd`](https://github.com/getflip/swirl/commit/815a91bd6b0e2348e3277073116004f50db77477)]:
  - @getflip/swirl-components@0.228.0

## 0.227.0

### Minor Changes

- [#782](https://github.com/getflip/swirl/pull/782)
  [`2025e3e4`](https://github.com/getflip/swirl/commit/2025e3e4735595b40190cc5b1e22d9ed53fdcb6f)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Add
  responsive prop to text

### Patch Changes

- Updated dependencies
  [[`2025e3e4`](https://github.com/getflip/swirl/commit/2025e3e4735595b40190cc5b1e22d9ed53fdcb6f)]:
  - @getflip/swirl-components@0.227.0

## 0.226.1

### Patch Changes

- [`bce80621`](https://github.com/getflip/swirl/commit/bce80621f5e9d3e47d68e6278d1e7e499b096809)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix secondary navigation state
  restoration of swirl-shell-layout

* [#778](https://github.com/getflip/swirl/pull/778)
  [`b1b7b434`](https://github.com/getflip/swirl/commit/b1b7b434b04e593e53ba71b20c358e5315e52e63)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Fix
  swirl-file-viewer-pdf current page number

* Updated dependencies
  [[`bce80621`](https://github.com/getflip/swirl/commit/bce80621f5e9d3e47d68e6278d1e7e499b096809),
  [`b1b7b434`](https://github.com/getflip/swirl/commit/b1b7b434b04e593e53ba71b20c358e5315e52e63)]:
  - @getflip/swirl-components@0.226.1

## 0.226.0

### Minor Changes

- [#775](https://github.com/getflip/swirl/pull/775)
  [`fbf71bc9`](https://github.com/getflip/swirl/commit/fbf71bc94c4eb9e5276b002dc40a90c582feb69f)
  Thanks [@maraikeschneider](https://github.com/maraikeschneider)! - Fix
  handling of table layout when table is rendered within a modal

### Patch Changes

- Updated dependencies
  [[`fbf71bc9`](https://github.com/getflip/swirl/commit/fbf71bc94c4eb9e5276b002dc40a90c582feb69f)]:
  - @getflip/swirl-components@0.226.0

## 0.225.2

### Patch Changes

- [`97c45d46`](https://github.com/getflip/swirl/commit/97c45d46eb7cec30d6c49b6192c2b7a51aaf95a9)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Improve download handling of
  fallback file viewer

- Updated dependencies
  [[`97c45d46`](https://github.com/getflip/swirl/commit/97c45d46eb7cec30d6c49b6192c2b7a51aaf95a9)]:
  - @getflip/swirl-components@0.225.2

## 0.225.1

### Patch Changes

- [`3f98de9e`](https://github.com/getflip/swirl/commit/3f98de9e198a3f25c57551f14ee6495ab0f7d837)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Make swirl-file-viewer-fallback
  respect disabled downloads

- Updated dependencies
  [[`3f98de9e`](https://github.com/getflip/swirl/commit/3f98de9e198a3f25c57551f14ee6495ab0f7d837)]:
  - @getflip/swirl-components@0.225.1

## 0.225.0

### Minor Changes

- [`0c855fb9`](https://github.com/getflip/swirl/commit/0c855fb9772d0555da72b82cee6df30e9d6ac8d1)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add swirl-file-viewer-fallback
  for unsupported file types

### Patch Changes

- Updated dependencies
  [[`0c855fb9`](https://github.com/getflip/swirl/commit/0c855fb9772d0555da72b82cee6df30e9d6ac8d1)]:
  - @getflip/swirl-components@0.225.0

## 0.224.0

### Minor Changes

- [`6a1af78a`](https://github.com/getflip/swirl/commit/6a1af78a11afe552d7e49f1b2ed93f5ba0623c9a)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add chipClick event to swirl-chip

### Patch Changes

- Updated dependencies
  [[`6a1af78a`](https://github.com/getflip/swirl/commit/6a1af78a11afe552d7e49f1b2ed93f5ba0623c9a)]:
  - @getflip/swirl-components@0.224.0

## 0.223.0

### Minor Changes

- [#770](https://github.com/getflip/swirl/pull/770)
  [`9df750c0`](https://github.com/getflip/swirl/commit/9df750c0eb68db1c28bba983461d1cec3f1d31ba)
  Thanks [@maraikeschneider](https://github.com/maraikeschneider)! - Apply
  sticky property to table columns and cells

### Patch Changes

- Updated dependencies
  [[`9df750c0`](https://github.com/getflip/swirl/commit/9df750c0eb68db1c28bba983461d1cec3f1d31ba)]:
  - @getflip/swirl-components@0.223.0

## 0.222.1

### Patch Changes

- [`4390b336`](https://github.com/getflip/swirl/commit/4390b336e500e2785eda0db99e2b6f9d98a5bd0f)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Don't close mobile shell
  navigation when secondary navigation is toggled

- Updated dependencies
  [[`4390b336`](https://github.com/getflip/swirl/commit/4390b336e500e2785eda0db99e2b6f9d98a5bd0f)]:
  - @getflip/swirl-components@0.222.1

## 0.222.0

### Minor Changes

- [`265823b5`](https://github.com/getflip/swirl/commit/265823b565cf3050ef6889d6f2fe5990fc893de3)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add font-size prop to
  swirl-text-input and swirl-form-control

### Patch Changes

- Updated dependencies
  [[`265823b5`](https://github.com/getflip/swirl/commit/265823b565cf3050ef6889d6f2fe5990fc893de3)]:
  - @getflip/swirl-components@0.222.0

## 0.221.0

### Minor Changes

- [`0e9413cf`](https://github.com/getflip/swirl/commit/0e9413cfbc2add299f8360078ef2df3cddd1153f)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "border-color" prop to
  swirl-box

### Patch Changes

- Updated dependencies
  [[`0e9413cf`](https://github.com/getflip/swirl/commit/0e9413cfbc2add299f8360078ef2df3cddd1153f)]:
  - @getflip/swirl-components@0.221.0

## 0.220.5

### Patch Changes

- [`93f59bef`](https://github.com/getflip/swirl/commit/93f59bef3ce31d09e112795f7c520564c0d99355)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-shell-navigation-item
  label wrapping

- Updated dependencies
  [[`93f59bef`](https://github.com/getflip/swirl/commit/93f59bef3ce31d09e112795f7c520564c0d99355)]:
  - @getflip/swirl-components@0.220.5

## 0.220.4

### Patch Changes

- [`cfaf2b8f`](https://github.com/getflip/swirl/commit/cfaf2b8fa3cfb53df041b7d6c60e64a6a5df1e00)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Tweak swirl-shell-navigation-item
  spacing

- Updated dependencies
  [[`cfaf2b8f`](https://github.com/getflip/swirl/commit/cfaf2b8fa3cfb53df041b7d6c60e64a6a5df1e00)]:
  - @getflip/swirl-components@0.220.4

## 0.220.3

### Patch Changes

- [`875d491a`](https://github.com/getflip/swirl/commit/875d491a355ce89d2f15f880ad55f0b714ab0aaf)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Tweak swirl-shell-navigation-item
  styling

- Updated dependencies
  [[`875d491a`](https://github.com/getflip/swirl/commit/875d491a355ce89d2f15f880ad55f0b714ab0aaf)]:
  - @getflip/swirl-components@0.220.3

## 0.220.2

### Patch Changes

- [`b54e20a7`](https://github.com/getflip/swirl/commit/b54e20a77aae792a8e3afa5f0069457a5985530f)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix allowed shell layout
  navigation markup

- Updated dependencies
  [[`b54e20a7`](https://github.com/getflip/swirl/commit/b54e20a77aae792a8e3afa5f0069457a5985530f)]:
  - @getflip/swirl-components@0.220.2

## 0.220.1

### Patch Changes

- [`ebde720e`](https://github.com/getflip/swirl/commit/ebde720ea7a1e80d9e8db13e9852d3601013a5f6)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix shell layout navigation item
  handling if items change at runtime

- Updated dependencies
  [[`ebde720e`](https://github.com/getflip/swirl/commit/ebde720ea7a1e80d9e8db13e9852d3601013a5f6)]:
  - @getflip/swirl-components@0.220.1

## 0.220.0

### Minor Changes

- [#762](https://github.com/getflip/swirl/pull/762)
  [`e9ffdb07`](https://github.com/getflip/swirl/commit/e9ffdb073a2b8dcfcaf56ecdb87fbd037ba3d125)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add optional grid layout for
  shell layout navigation

### Patch Changes

- Updated dependencies
  [[`e9ffdb07`](https://github.com/getflip/swirl/commit/e9ffdb073a2b8dcfcaf56ecdb87fbd037ba3d125)]:
  - @getflip/swirl-components@0.220.0

## 0.219.0

### Minor Changes

- [#760](https://github.com/getflip/swirl/pull/760)
  [`9b7ec15d`](https://github.com/getflip/swirl/commit/9b7ec15d6f3f8ad7fb5886fa79c0ec56c28e06d6)
  Thanks [@koraxis](https://github.com/koraxis)! - Add RemoveCircle icon

### Patch Changes

- Updated dependencies
  [[`9b7ec15d`](https://github.com/getflip/swirl/commit/9b7ec15d6f3f8ad7fb5886fa79c0ec56c28e06d6)]:
  - @getflip/swirl-components@0.219.0

## 0.218.0

### Minor Changes

- [#758](https://github.com/getflip/swirl/pull/758)
  [`a842a881`](https://github.com/getflip/swirl/commit/a842a8813b8c124fa952124053c648a43fd826c3)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Avatar group
  customizable badge size

### Patch Changes

- Updated dependencies
  [[`a842a881`](https://github.com/getflip/swirl/commit/a842a8813b8c124fa952124053c648a43fd826c3)]:
  - @getflip/swirl-components@0.218.0

## 0.217.0

### Minor Changes

- [`7bfab2c0`](https://github.com/getflip/swirl/commit/7bfab2c0468e147926e630030d4598701f8ef3d1)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "disable-download" prop to
  swirl-file-viewer

### Patch Changes

- Updated dependencies
  [[`7bfab2c0`](https://github.com/getflip/swirl/commit/7bfab2c0468e147926e630030d4598701f8ef3d1)]:
  - @getflip/swirl-components@0.217.0

## 0.216.1

### Patch Changes

- [`337eba8c`](https://github.com/getflip/swirl/commit/337eba8cfef7956ef50b840bdbb5bacca826b0d1)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix button type of swirl-chip
  remove button

- Updated dependencies
  [[`337eba8c`](https://github.com/getflip/swirl/commit/337eba8cfef7956ef50b840bdbb5bacca826b0d1)]:
  - @getflip/swirl-components@0.216.1

## 0.216.0

### Minor Changes

- [`a0a26292`](https://github.com/getflip/swirl/commit/a0a2629265d16d3450ff9bf64f3278268f4fec67)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "activeSlideChange" event to
  swirl-lightbox

### Patch Changes

- Updated dependencies
  [[`a0a26292`](https://github.com/getflip/swirl/commit/a0a2629265d16d3450ff9bf64f3278268f4fec67)]:
  - @getflip/swirl-components@0.216.0

## 0.215.0

### Minor Changes

- [#753](https://github.com/getflip/swirl/pull/753)
  [`d7225823`](https://github.com/getflip/swirl/commit/d7225823e1116480a2ef0b642be08012dcf74aea)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add icon,
  variant and new intents to swirl-tag

* [`a450cf83`](https://github.com/getflip/swirl/commit/a450cf836b6eb44a94ca5db12add493274fda034)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "toggle" method to
  swirl-switch

### Patch Changes

- Updated dependencies
  [[`d7225823`](https://github.com/getflip/swirl/commit/d7225823e1116480a2ef0b642be08012dcf74aea),
  [`a450cf83`](https://github.com/getflip/swirl/commit/a450cf836b6eb44a94ca5db12add493274fda034)]:
  - @getflip/swirl-components@0.215.0

## 0.214.1

### Patch Changes

- [`8f3458c3`](https://github.com/getflip/swirl/commit/8f3458c3cc5c1f1010d782c42876d4b7ea098f13)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix an issue determining the
  swirl-image-grid layout

- Updated dependencies
  [[`8f3458c3`](https://github.com/getflip/swirl/commit/8f3458c3cc5c1f1010d782c42876d4b7ea098f13)]:
  - @getflip/swirl-components@0.214.1

## 0.214.0

### Minor Changes

- [#748](https://github.com/getflip/swirl/pull/748)
  [`0c50ca29`](https://github.com/getflip/swirl/commit/0c50ca2996b21cecc16d716dece43d691167b327)
  Thanks [@danizep](https://github.com/danizep)! - Add Experiment icon

* [#751](https://github.com/getflip/swirl/pull/751)
  [`196fc921`](https://github.com/getflip/swirl/commit/196fc92154bbdb0a9c652f51f4fb684d45dea427)
  Thanks [@tobias-bahls](https://github.com/tobias-bahls)! - Add History icon

### Patch Changes

- Updated dependencies
  [[`0c50ca29`](https://github.com/getflip/swirl/commit/0c50ca2996b21cecc16d716dece43d691167b327),
  [`196fc921`](https://github.com/getflip/swirl/commit/196fc92154bbdb0a9c652f51f4fb684d45dea427)]:
  - @getflip/swirl-components@0.214.0

## 0.213.2

### Patch Changes

- [`4a0a2a0b`](https://github.com/getflip/swirl/commit/4a0a2a0b962833fa96954a44e174b8ed5d80c6b3)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix another focus trap issue of
  swirl-lightbox

- Updated dependencies
  [[`4a0a2a0b`](https://github.com/getflip/swirl/commit/4a0a2a0b962833fa96954a44e174b8ed5d80c6b3)]:
  - @getflip/swirl-components@0.213.2

## 0.213.1

### Patch Changes

- [`a49090e2`](https://github.com/getflip/swirl/commit/a49090e24b54931fbf1792ae20702899cf2db7cb)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix a focus trap issue of
  swirl-lightbox

- Updated dependencies
  [[`a49090e2`](https://github.com/getflip/swirl/commit/a49090e24b54931fbf1792ae20702899cf2db7cb)]:
  - @getflip/swirl-components@0.213.1

## 0.213.0

### Minor Changes

- [`48717e7a`](https://github.com/getflip/swirl/commit/48717e7a2ceb66f846406fb1df3de4380ababf1b)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "toolbar" slot to
  swirl-lightbox

### Patch Changes

- Updated dependencies
  [[`48717e7a`](https://github.com/getflip/swirl/commit/48717e7a2ceb66f846406fb1df3de4380ababf1b)]:
  - @getflip/swirl-components@0.213.0

## 0.212.0

### Minor Changes

- [`c62d3090`](https://github.com/getflip/swirl/commit/c62d309095d8def98b2e6cca69c78990eb7575a1)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add thumbnailClick click event to
  swirl-thumbnail

### Patch Changes

- Updated dependencies
  [[`c62d3090`](https://github.com/getflip/swirl/commit/c62d309095d8def98b2e6cca69c78990eb7575a1)]:
  - @getflip/swirl-components@0.212.0

## 0.211.0

### Minor Changes

- [#743](https://github.com/getflip/swirl/pull/743)
  [`8059e687`](https://github.com/getflip/swirl/commit/8059e687d09aed86f49c3bc7b9d043fb02f1a805)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add MicOff,
  VideoCameraOff, WebAssetOff, and WebAsset icons

### Patch Changes

- Updated dependencies
  [[`8059e687`](https://github.com/getflip/swirl/commit/8059e687d09aed86f49c3bc7b9d043fb02f1a805)]:
  - @getflip/swirl-components@0.211.0

## 0.210.0

### Minor Changes

- [#741](https://github.com/getflip/swirl/pull/741)
  [`477631b6`](https://github.com/getflip/swirl/commit/477631b6d3dc4b91a4ecc2791ea47189bcd9d1f6)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Add new props
  to Thumbnail

### Patch Changes

- Updated dependencies
  [[`477631b6`](https://github.com/getflip/swirl/commit/477631b6d3dc4b91a4ecc2791ea47189bcd9d1f6)]:
  - @getflip/swirl-components@0.210.0

## 0.209.0

### Minor Changes

- [#740](https://github.com/getflip/swirl/pull/740)
  [`6f69af50`](https://github.com/getflip/swirl/commit/6f69af5098ca21ef6b551273f1c132a5cca66737)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Add
  additional Aria-Labels

### Patch Changes

- [`93e48670`](https://github.com/getflip/swirl/commit/93e486709ef73c50868a921a23fe55a065e30f54)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix focus style of
  swirl-image-grid-item

- Updated dependencies
  [[`93e48670`](https://github.com/getflip/swirl/commit/93e486709ef73c50868a921a23fe55a065e30f54),
  [`6f69af50`](https://github.com/getflip/swirl/commit/6f69af5098ca21ef6b551273f1c132a5cca66737)]:
  - @getflip/swirl-components@0.209.0

## 0.208.3

### Patch Changes

- [`52f0c6a0`](https://github.com/getflip/swirl/commit/52f0c6a0162d88d37c9b71944b7e4b80caf5fd32)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Make swirl-shell-layout and
  swirl-app-layout respect "prefers-reduced-motion" browser setting
- Updated dependencies
  [[`52f0c6a0`](https://github.com/getflip/swirl/commit/52f0c6a0162d88d37c9b71944b7e4b80caf5fd32)]:
  - @getflip/swirl-components@0.208.3

## 0.208.2

### Patch Changes

- [`f04bd094`](https://github.com/getflip/swirl/commit/f04bd0949d72878072514b624194a143b6f06964)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Use links for swirl-shell-layout
  browser history buttons

- Updated dependencies
  [[`f04bd094`](https://github.com/getflip/swirl/commit/f04bd0949d72878072514b624194a143b6f06964)]:
  - @getflip/swirl-components@0.208.2

## 0.208.1

### Patch Changes

- [`839b0dd0`](https://github.com/getflip/swirl/commit/839b0dd073e57576fdfae2780b89b9e69f67d430)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Remove aria-label for
  non-interactive swirl-avatar components

- Updated dependencies
  [[`839b0dd0`](https://github.com/getflip/swirl/commit/839b0dd073e57576fdfae2780b89b9e69f67d430)]:
  - @getflip/swirl-components@0.208.1

## 0.208.0

### Minor Changes

- [`63c63874`](https://github.com/getflip/swirl/commit/63c6387433641eb1e1eb34a8ab1f547a9adf2d4b) -
  Improve Popover Hover experience

### Patch Changes

- Updated dependencies
  [[`63c63874`](https://github.com/getflip/swirl/commit/63c6387433641eb1e1eb34a8ab1f547a9adf2d4b)]:
  - @getflip/swirl-components@0.208.0

## 0.207.0

### Minor Changes

- [#733](https://github.com/getflip/swirl/pull/733)
  [`dd48d8b4`](https://github.com/getflip/swirl/commit/dd48d8b4d7f214b60f9b597c3897be84cb4651cb)
  Thanks [@manuel-pross](https://github.com/manuel-pross)! - Enable tag as valid
  suffix inside menu-item with correct sizing and spacing

### Patch Changes

- Updated dependencies
  [[`dd48d8b4`](https://github.com/getflip/swirl/commit/dd48d8b4d7f214b60f9b597c3897be84cb4651cb)]:
  - @getflip/swirl-components@0.207.0

## 0.206.0

### Minor Changes

- [#729](https://github.com/getflip/swirl/pull/729)
  [`af35456e`](https://github.com/getflip/swirl/commit/af35456ebc068e81c6f3d1565f54075550df454b)
  Thanks [@manuel-pross](https://github.com/manuel-pross)! - Add optional slot
  to swirl-button to render tag inside button

### Patch Changes

- Updated dependencies
  [[`af35456e`](https://github.com/getflip/swirl/commit/af35456ebc068e81c6f3d1565f54075550df454b)]:
  - @getflip/swirl-components@0.206.0

## 0.205.1

### Patch Changes

- [`c4d525fa`](https://github.com/getflip/swirl/commit/c4d525fa4a6e29712bd4025117632538fe479f31)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-lightbox key handling

- Updated dependencies
  [[`c4d525fa`](https://github.com/getflip/swirl/commit/c4d525fa4a6e29712bd4025117632538fe479f31)]:
  - @getflip/swirl-components@0.205.1

## 0.205.0

### Minor Changes

- [#727](https://github.com/getflip/swirl/pull/727)
  [`981fc23d`](https://github.com/getflip/swirl/commit/981fc23d08d4abaf11760b16c7209141b40dda39)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Add linger
  duration to popover hover

### Patch Changes

- Updated dependencies
  [[`981fc23d`](https://github.com/getflip/swirl/commit/981fc23d08d4abaf11760b16c7209141b40dda39)]:
  - @getflip/swirl-components@0.205.0

## 0.204.1

### Patch Changes

- [`fb54565a`](https://github.com/getflip/swirl/commit/fb54565a3e173ce7d1cd938a9823806a9f8fdd18)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix clean up of
  swirl-theme-provider subscriptions

- Updated dependencies
  [[`fb54565a`](https://github.com/getflip/swirl/commit/fb54565a3e173ce7d1cd938a9823806a9f8fdd18)]:
  - @getflip/swirl-components@0.204.1

## 0.204.0

### Minor Changes

- [#724](https://github.com/getflip/swirl/pull/724)
  [`14c0f1d0`](https://github.com/getflip/swirl/commit/14c0f1d0add14ebef07cabb9d8822a2dd09825dd)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Add PinOff
  Icon

### Patch Changes

- Updated dependencies
  [[`14c0f1d0`](https://github.com/getflip/swirl/commit/14c0f1d0add14ebef07cabb9d8822a2dd09825dd)]:
  - @getflip/swirl-components@0.204.0

## 0.203.1

### Patch Changes

- [`670d5fb1`](https://github.com/getflip/swirl/commit/670d5fb1e615f8961d13487d68a02e24e7097e00)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-modal focus trap

- Updated dependencies
  [[`670d5fb1`](https://github.com/getflip/swirl/commit/670d5fb1e615f8961d13487d68a02e24e7097e00)]:
  - @getflip/swirl-components@0.203.1

## 0.203.0

### Minor Changes

- [#720](https://github.com/getflip/swirl/pull/720)
  [`604ea002`](https://github.com/getflip/swirl/commit/604ea0027a7274d787cc38788e4083fd05101278)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Adjust swirl
  tab styles and add justify and padding props

### Patch Changes

- Updated dependencies
  [[`604ea002`](https://github.com/getflip/swirl/commit/604ea0027a7274d787cc38788e4083fd05101278)]:
  - @getflip/swirl-components@0.203.0

## 0.202.1

### Patch Changes

- [`4796f482`](https://github.com/getflip/swirl/commit/4796f482611faf0722465e496affad195d5e0308)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix scroll lock timing of
  swirl-modal

- Updated dependencies
  [[`4796f482`](https://github.com/getflip/swirl/commit/4796f482611faf0722465e496affad195d5e0308)]:
  - @getflip/swirl-components@0.202.1

## 0.202.0

### Minor Changes

- [#716](https://github.com/getflip/swirl/pull/716)
  [`ae0bd0a3`](https://github.com/getflip/swirl/commit/ae0bd0a30832d2d267ca7a77d618804bc10e40d3)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Add Pin Icon

### Patch Changes

- Updated dependencies
  [[`ae0bd0a3`](https://github.com/getflip/swirl/commit/ae0bd0a30832d2d267ca7a77d618804bc10e40d3)]:
  - @getflip/swirl-components@0.202.0

## 0.201.1

### Patch Changes

- [`eef57e69`](https://github.com/getflip/swirl/commit/eef57e69c8253dc53f4f0f416c17e94ae8afe3e9)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix display of swirl-card images

- Updated dependencies
  [[`eef57e69`](https://github.com/getflip/swirl/commit/eef57e69c8253dc53f4f0f416c17e94ae8afe3e9)]:
  - @getflip/swirl-components@0.201.1

## 0.201.0

### Minor Changes

- [#713](https://github.com/getflip/swirl/pull/713)
  [`4fcbedc4`](https://github.com/getflip/swirl/commit/4fcbedc43a88d59bef65f9b9a14657c0e581930f)
  Thanks [@danizep](https://github.com/danizep)! - Add neutral intent to
  SwirlInlineStatus

* [#714](https://github.com/getflip/swirl/pull/714)
  [`c882ceda`](https://github.com/getflip/swirl/commit/c882ceda7ba353858ff28b280187884edd6bc15d)
  Thanks [@manuel-pross](https://github.com/manuel-pross)! - add keyboard icon

### Patch Changes

- Updated dependencies
  [[`4fcbedc4`](https://github.com/getflip/swirl/commit/4fcbedc43a88d59bef65f9b9a14657c0e581930f),
  [`c882ceda`](https://github.com/getflip/swirl/commit/c882ceda7ba353858ff28b280187884edd6bc15d)]:
  - @getflip/swirl-components@0.201.0

## 0.200.2

### Patch Changes

- [#711](https://github.com/getflip/swirl/pull/711)
  [`09d75be7`](https://github.com/getflip/swirl/commit/09d75be71b823615facfb65935cea4b5718505af)
  Thanks [@danizep](https://github.com/danizep)! - Fix SwirlModal footer padding
  on small devices

- Updated dependencies
  [[`09d75be7`](https://github.com/getflip/swirl/commit/09d75be71b823615facfb65935cea4b5718505af)]:
  - @getflip/swirl-components@0.200.2

## 0.200.1

### Patch Changes

- [`bb925a66`](https://github.com/getflip/swirl/commit/bb925a66aa05692a8767567feacb1c15348975f2)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-app-bar width on mobile
  viewports

- Updated dependencies
  [[`bb925a66`](https://github.com/getflip/swirl/commit/bb925a66aa05692a8767567feacb1c15348975f2)]:
  - @getflip/swirl-components@0.200.1

## 0.200.0

### Minor Changes

- [`28cb4676`](https://github.com/getflip/swirl/commit/28cb4676bc994e41932f41af4dc3e8b427a96aa3)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add padding props to
  swirl-app-bar

### Patch Changes

- Updated dependencies
  [[`28cb4676`](https://github.com/getflip/swirl/commit/28cb4676bc994e41932f41af4dc3e8b427a96aa3)]:
  - @getflip/swirl-components@0.200.0

## 0.199.0

### Minor Changes

- [`a9100b04`](https://github.com/getflip/swirl/commit/a9100b04bac7380c5727374dff1c64965f43f463)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add responsive design css helper
  classes to hide elements for specific viewports

### Patch Changes

- Updated dependencies
  [[`a9100b04`](https://github.com/getflip/swirl/commit/a9100b04bac7380c5727374dff1c64965f43f463)]:
  - @getflip/swirl-components@0.199.0

## 0.198.0

### Minor Changes

- [`cb633422`](https://github.com/getflip/swirl/commit/cb63342294380543516743bad0ef01acac17654a)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Upgrade to Stencil v4

### Patch Changes

- Updated dependencies
  [[`cb633422`](https://github.com/getflip/swirl/commit/cb63342294380543516743bad0ef01acac17654a)]:
  - @getflip/swirl-components@0.198.0

## 0.197.1

### Patch Changes

- [`27f578d4`](https://github.com/getflip/swirl/commit/27f578d4a744f7a83af57486ca328ec5d5718064)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Don't load swirl-image-grid-item
  blurred background image prematurely

- Updated dependencies
  [[`27f578d4`](https://github.com/getflip/swirl/commit/27f578d4a744f7a83af57486ca328ec5d5718064)]:
  - @getflip/swirl-components@0.197.1

## 0.197.0

### Minor Changes

- [#704](https://github.com/getflip/swirl/pull/704)
  [`310838f4`](https://github.com/getflip/swirl/commit/310838f477bada1b779dd144d41841dc97db8937)
  Thanks [@webspaceadam](https://github.com/webspaceadam)! - Extended
  swirl-banner to customize icon

### Patch Changes

- Updated dependencies
  [[`310838f4`](https://github.com/getflip/swirl/commit/310838f477bada1b779dd144d41841dc97db8937)]:
  - @getflip/swirl-components@0.197.0

## 0.196.0

### Minor Changes

- [#701](https://github.com/getflip/swirl/pull/701)
  [`d142acd7`](https://github.com/getflip/swirl/commit/d142acd7fd7c0bd9c00f0c109d220be79488b91e)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Add size prop
  to tag

### Patch Changes

- Updated dependencies
  [[`d142acd7`](https://github.com/getflip/swirl/commit/d142acd7fd7c0bd9c00f0c109d220be79488b91e)]:
  - @getflip/swirl-components@0.196.0

## 0.195.0

### Minor Changes

- [`148e39f4`](https://github.com/getflip/swirl/commit/148e39f4e9e84010f96080e9e46e1f2f5bbc8b41)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "trigger-on-hover" prop to
  swirl-popover-trigger

### Patch Changes

- Updated dependencies
  [[`148e39f4`](https://github.com/getflip/swirl/commit/148e39f4e9e84010f96080e9e46e1f2f5bbc8b41),
  [`e52250c7`](https://github.com/getflip/swirl/commit/e52250c725f9afa5587381b509dbacae7bc16784)]:
  - @getflip/swirl-components@0.195.0

## 0.194.1

### Patch Changes

- [`7d5ea77c`](https://github.com/getflip/swirl/commit/7d5ea77c2ea3933a7ad499619bbfcf796b6984fd)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Close PDF.js vulnerability
  (https://github.com/advisories/GHSA-wgrm-67xf-hhpq)

- Updated dependencies
  [[`7d5ea77c`](https://github.com/getflip/swirl/commit/7d5ea77c2ea3933a7ad499619bbfcf796b6984fd)]:
  - @getflip/swirl-components@0.194.1

## 0.194.0

### Minor Changes

- [`02d783a3`](https://github.com/getflip/swirl/commit/02d783a38939200ca254cca2316d6b498b443d39) -
  Add bordered prop to tag

### Patch Changes

- Updated dependencies
  [[`02d783a3`](https://github.com/getflip/swirl/commit/02d783a38939200ca254cca2316d6b498b443d39)]:
  - @getflip/swirl-components@0.194.0

## 0.193.0

### Minor Changes

- [`0b03c41b`](https://github.com/getflip/swirl/commit/0b03c41b511170ef4c6e10596538f1ad2f6959b4)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "borderColor" prop to
  swirl-separator

### Patch Changes

- Updated dependencies
  [[`0b03c41b`](https://github.com/getflip/swirl/commit/0b03c41b511170ef4c6e10596538f1ad2f6959b4)]:
  - @getflip/swirl-components@0.193.0

## 0.192.2

### Patch Changes

- [`591f1eb9`](https://github.com/getflip/swirl/commit/591f1eb9b9f0aaba9ee2cf45030d4d889431d61f)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Prevent swirl-resource-list-item
  badges from shrinking

- Updated dependencies
  [[`591f1eb9`](https://github.com/getflip/swirl/commit/591f1eb9b9f0aaba9ee2cf45030d4d889431d61f)]:
  - @getflip/swirl-components@0.192.2

## 0.192.1

### Patch Changes

- [`7b6500dd`](https://github.com/getflip/swirl/commit/7b6500dd4e709c79fe26ad8f48fe166552465917)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix an issue of the
  swirl-pdf-reader printing empty pages for some documents

- Updated dependencies
  [[`7b6500dd`](https://github.com/getflip/swirl/commit/7b6500dd4e709c79fe26ad8f48fe166552465917)]:
  - @getflip/swirl-components@0.192.1

## 0.192.0

### Minor Changes

- [`9174a3ac`](https://github.com/getflip/swirl/commit/9174a3ac178147d33e4050795d7765bc442fb143)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "custom-background-color"
  prop to swirl-card

### Patch Changes

- Updated dependencies
  [[`9174a3ac`](https://github.com/getflip/swirl/commit/9174a3ac178147d33e4050795d7765bc442fb143)]:
  - @getflip/swirl-components@0.192.0

## 0.191.0

### Minor Changes

- [`57df489e`](https://github.com/getflip/swirl/commit/57df489ed292c6626870a9fb35eb9a6ae37c0acd)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Revert back to Stencil 3

### Patch Changes

- Updated dependencies
  [[`57df489e`](https://github.com/getflip/swirl/commit/57df489ed292c6626870a9fb35eb9a6ae37c0acd)]:
  - @getflip/swirl-components@0.191.0

## 0.190.0

### Minor Changes

- [`d62fc672`](https://github.com/getflip/swirl/commit/d62fc672d1ed4982c727dab4cadcebf801694803)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Revert back to Angular 16

### Patch Changes

- Updated dependencies
  [[`d62fc672`](https://github.com/getflip/swirl/commit/d62fc672d1ed4982c727dab4cadcebf801694803)]:
  - @getflip/swirl-components@0.190.0

## 0.189.0

### Minor Changes

- [`36cba2ff`](https://github.com/getflip/swirl/commit/36cba2ff59668b984222866db92793e69dd73aed)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Update to Stencil 4

### Patch Changes

- Updated dependencies
  [[`36cba2ff`](https://github.com/getflip/swirl/commit/36cba2ff59668b984222866db92793e69dd73aed)]:
  - @getflip/swirl-components@0.189.0

## 0.188.0

### Minor Changes

- [`3b05fadc`](https://github.com/getflip/swirl/commit/3b05fadc217b55958d11d584f561c1e7fe8e64ad)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Breaking! Rename "popover" prop
  of swirl-popover-trigger to "swirl-popover" to resolve name conflict with
  native "popover" attribute

### Patch Changes

- Updated dependencies
  [[`3b05fadc`](https://github.com/getflip/swirl/commit/3b05fadc217b55958d11d584f561c1e7fe8e64ad)]:
  - @getflip/swirl-components@0.188.0

## 0.187.0

### Minor Changes

- [#676](https://github.com/getflip/swirl/pull/676)
  [`5f1e13e6`](https://github.com/getflip/swirl/commit/5f1e13e6663b543e20bba7b2ce73125e0b7eb5ef)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Update to Angular 17

### Patch Changes

- Updated dependencies
  [[`5f1e13e6`](https://github.com/getflip/swirl/commit/5f1e13e6663b543e20bba7b2ce73125e0b7eb5ef)]:
  - @getflip/swirl-components@0.187.0

## 0.186.0

### Minor Changes

- [`71d06977`](https://github.com/getflip/swirl/commit/71d06977dc87e2c7a4010ce13c07306e700156d7)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Update to Angular 16

### Patch Changes

- Updated dependencies
  [[`71d06977`](https://github.com/getflip/swirl/commit/71d06977dc87e2c7a4010ce13c07306e700156d7)]:
  - @getflip/swirl-components@0.186.0

## 0.185.1

### Patch Changes

- [`95fddd24`](https://github.com/getflip/swirl/commit/95fddd24d143bd93ef4bd65c151ec7e5ee8f66ef)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Switch swirl-shell-layout
  navigation toggle icon

- Updated dependencies
  [[`95fddd24`](https://github.com/getflip/swirl/commit/95fddd24d143bd93ef4bd65c151ec7e5ee8f66ef)]:
  - @getflip/swirl-components@0.185.1

## 0.185.0

### Minor Changes

- [`7324393b`](https://github.com/getflip/swirl/commit/7324393b591488441f4ed28858894825306e2e17)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "news-off" icon

### Patch Changes

- Updated dependencies
  [[`7324393b`](https://github.com/getflip/swirl/commit/7324393b591488441f4ed28858894825306e2e17)]:
  - @getflip/swirl-components@0.185.0

## 0.184.3

### Patch Changes

- [`fe7e1677`](https://github.com/getflip/swirl/commit/fe7e1677ef895ce6873018d52e3e857221a149a8)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix closing issue of
  swirl-popover within an active swirl-tab

- Updated dependencies
  [[`fe7e1677`](https://github.com/getflip/swirl/commit/fe7e1677ef895ce6873018d52e3e857221a149a8)]:
  - @getflip/swirl-components@0.184.3

## 0.184.2

### Patch Changes

- [`7ebf5662`](https://github.com/getflip/swirl/commit/7ebf5662c78c409313a56249af68e3a004f3d988)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix printing size of
  swirl-pdf-viewer

- Updated dependencies
  [[`7ebf5662`](https://github.com/getflip/swirl/commit/7ebf5662c78c409313a56249af68e3a004f3d988)]:
  - @getflip/swirl-components@0.184.2

## 0.184.1

### Patch Changes

- [`84f21718`](https://github.com/getflip/swirl/commit/84f21718a3bf11e87eaaf9d6f9a335468f0f0989)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix an issue causing the PDF
  viewer to not print all pages

- Updated dependencies
  [[`84f21718`](https://github.com/getflip/swirl/commit/84f21718a3bf11e87eaaf9d6f9a335468f0f0989)]:
  - @getflip/swirl-components@0.184.1

## 0.184.0

### Minor Changes

- [#667](https://github.com/getflip/swirl/pull/667)
  [`4a2cde24`](https://github.com/getflip/swirl/commit/4a2cde24c6802ddf918a07faced2d6513eb40b8f)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Fix design of
  boxed navigation items

### Patch Changes

- Updated dependencies
  [[`4a2cde24`](https://github.com/getflip/swirl/commit/4a2cde24c6802ddf918a07faced2d6513eb40b8f)]:
  - @getflip/swirl-components@0.184.0

## 0.183.0

### Minor Changes

- [#663](https://github.com/getflip/swirl/pull/663)
  [`4f726753`](https://github.com/getflip/swirl/commit/4f726753f9e198d9691198cfec689414f405dc3e)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Fix modal
  content being cropped off when using header tools

### Patch Changes

- [`7fa2d749`](https://github.com/getflip/swirl/commit/7fa2d7492f006e501e2228d728f3d35ba2812b25)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix italics display of Inter font

- Updated dependencies
  [[`7fa2d749`](https://github.com/getflip/swirl/commit/7fa2d7492f006e501e2228d728f3d35ba2812b25),
  [`4f726753`](https://github.com/getflip/swirl/commit/4f726753f9e198d9691198cfec689414f405dc3e)]:
  - @getflip/swirl-components@0.183.0

## 0.182.0

### Minor Changes

- [#664](https://github.com/getflip/swirl/pull/664)
  [`4ab29faa`](https://github.com/getflip/swirl/commit/4ab29faab3012b23cd046de7b39a175fd9beb907)
  Thanks [@maraikeschneider](https://github.com/maraikeschneider)! - Added
  `allow-html` prop to ResourceListItem

### Patch Changes

- Updated dependencies
  [[`4ab29faa`](https://github.com/getflip/swirl/commit/4ab29faab3012b23cd046de7b39a175fd9beb907)]:
  - @getflip/swirl-components@0.182.0

## 0.181.0

### Minor Changes

- [#660](https://github.com/getflip/swirl/pull/660)
  [`0f17b74f`](https://github.com/getflip/swirl/commit/0f17b74f6155797c55341babda6f716fe6c2a8a2)
  Thanks [@AshleyBekemeier](https://github.com/AshleyBekemeier)! - Added Boxed
  prop to Shell Navigation Item

### Patch Changes

- Updated dependencies
  [[`0f17b74f`](https://github.com/getflip/swirl/commit/0f17b74f6155797c55341babda6f716fe6c2a8a2)]:
  - @getflip/swirl-components@0.181.0

## 0.180.0

### Minor Changes

- [`8d66e456`](https://github.com/getflip/swirl/commit/8d66e4565a7693a99cccc8a705221cb136d64289) -
  added tooltip prop form-control

### Patch Changes

- Updated dependencies
  [[`8d66e456`](https://github.com/getflip/swirl/commit/8d66e4565a7693a99cccc8a705221cb136d64289)]:
  - @getflip/swirl-components@0.180.0

## 0.179.0

### Minor Changes

- [`b90b1deb`](https://github.com/getflip/swirl/commit/b90b1debbc043ff0e982c33152afdab21d6fd5c1)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "flash" method to swirl-card

### Patch Changes

- Updated dependencies
  [[`b90b1deb`](https://github.com/getflip/swirl/commit/b90b1debbc043ff0e982c33152afdab21d6fd5c1)]:
  - @getflip/swirl-components@0.179.0

## 0.178.0

### Minor Changes

- [#653](https://github.com/getflip/swirl/pull/653)
  [`ff03e503`](https://github.com/getflip/swirl/commit/ff03e503aebb5b178264c38cb253dce865b19185)
  Thanks [@danizep](https://github.com/danizep)! - Add dialogOpen and
  dialogClose event emitters to SwirlDialog

### Patch Changes

- [#652](https://github.com/getflip/swirl/pull/652)
  [`daa39206`](https://github.com/getflip/swirl/commit/daa39206caa72ab3f27eca8e11cdf920f5b3c292)
  Thanks [@danizep](https://github.com/danizep)! - Fix modal max-width on mobile

- Updated dependencies
  [[`daa39206`](https://github.com/getflip/swirl/commit/daa39206caa72ab3f27eca8e11cdf920f5b3c292),
  [`ff03e503`](https://github.com/getflip/swirl/commit/ff03e503aebb5b178264c38cb253dce865b19185)]:
  - @getflip/swirl-components@0.178.0

## 0.177.1

### Patch Changes

- [`8b25ea35`](https://github.com/getflip/swirl/commit/8b25ea356cd3454bf08771e0f4478c26f36c466c)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Disable context menu for
  swirl-lightbox slides if download is disabled

- Updated dependencies
  [[`8b25ea35`](https://github.com/getflip/swirl/commit/8b25ea356cd3454bf08771e0f4478c26f36c466c)]:
  - @getflip/swirl-components@0.177.1

## 0.177.0

### Minor Changes

- [`9eab05b5`](https://github.com/getflip/swirl/commit/9eab05b5928fe37f17c412e7cf253b936ae14584)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "additional-content" slot to
  swirl-description-list-item

### Patch Changes

- Updated dependencies
  [[`9eab05b5`](https://github.com/getflip/swirl/commit/9eab05b5928fe37f17c412e7cf253b936ae14584)]:
  - @getflip/swirl-components@0.177.0

## 0.176.0

### Minor Changes

- [`9f5b17fc`](https://github.com/getflip/swirl/commit/9f5b17fc6a6196d12cefe328c58cd5a08bc4a1cf)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Allow to disable themes via the
  swirl-theme-provider

### Patch Changes

- Updated dependencies
  [[`9f5b17fc`](https://github.com/getflip/swirl/commit/9f5b17fc6a6196d12cefe328c58cd5a08bc4a1cf)]:
  - @getflip/swirl-components@0.176.0

## 0.175.1

### Patch Changes

- [`54bab36c`](https://github.com/getflip/swirl/commit/54bab36c2bee315ee6ca2507194596ff497fcb28)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Improve swirl-pdf-reader
  performance

- Updated dependencies
  [[`54bab36c`](https://github.com/getflip/swirl/commit/54bab36c2bee315ee6ca2507194596ff497fcb28)]:
  - @getflip/swirl-components@0.175.1

## 0.175.0

### Minor Changes

- [`08061cbc`](https://github.com/getflip/swirl/commit/08061cbc871a35918bd9a976c4afc4af3a23a4e2)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "file-name" prop to
  swirl-pdf-reader and swirl-file-viewer

### Patch Changes

- Updated dependencies
  [[`08061cbc`](https://github.com/getflip/swirl/commit/08061cbc871a35918bd9a976c4afc4af3a23a4e2)]:
  - @getflip/swirl-components@0.175.0

## 0.174.2

### Patch Changes

- [`46a6fd88`](https://github.com/getflip/swirl/commit/46a6fd888af5bd0bddc782a99ad7b5d9249bb0ce)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix initial loading screen of
  swirl-file-viewer-pdf

- Updated dependencies
  [[`46a6fd88`](https://github.com/getflip/swirl/commit/46a6fd888af5bd0bddc782a99ad7b5d9249bb0ce)]:
  - @getflip/swirl-components@0.174.2

## 0.174.1

### Patch Changes

- [`ca65daa8`](https://github.com/getflip/swirl/commit/ca65daa88109ec1fee19a3f880dddade8301c794)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix an issue not pausing media
  players in swirl-lightbox when closing

- Updated dependencies
  [[`ca65daa8`](https://github.com/getflip/swirl/commit/ca65daa88109ec1fee19a3f880dddade8301c794)]:
  - @getflip/swirl-components@0.174.1

## 0.174.0

### Minor Changes

- [`f0573987`](https://github.com/getflip/swirl/commit/f0573987f35885cd6d5b9cb13d49123e902a8390)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "appThemeUpdated" event to
  swirl-theme-provider

### Patch Changes

- Updated dependencies
  [[`f0573987`](https://github.com/getflip/swirl/commit/f0573987f35885cd6d5b9cb13d49123e902a8390)]:
  - @getflip/swirl-components@0.174.0

## 0.173.3

### Patch Changes

- [`6b26db06`](https://github.com/getflip/swirl/commit/6b26db06b8c412c7147654f37c205c0e6fb8a266)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-text truncation

- Updated dependencies
  [[`6b26db06`](https://github.com/getflip/swirl/commit/6b26db06b8c412c7147654f37c205c0e6fb8a266)]:
  - @getflip/swirl-components@0.173.3

## 0.173.2

### Patch Changes

- [`ee52cb4f`](https://github.com/getflip/swirl/commit/ee52cb4fe0d2f51caa12aaef58b14aaad59c78d9)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Stop media players when lightbox
  is closed

- Updated dependencies
  [[`ee52cb4f`](https://github.com/getflip/swirl/commit/ee52cb4fe0d2f51caa12aaef58b14aaad59c78d9)]:
  - @getflip/swirl-components@0.173.2

## 0.173.1

### Patch Changes

- [#637](https://github.com/getflip/swirl/pull/637)
  [`b76482fc`](https://github.com/getflip/swirl/commit/b76482fc85debc9c7476457c232b0090cfc0c914)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Block mobile
  keyboard from opening in pick mode on swirl-date-input

- Updated dependencies
  [[`b76482fc`](https://github.com/getflip/swirl/commit/b76482fc85debc9c7476457c232b0090cfc0c914)]:
  - @getflip/swirl-components@0.173.1

## 0.173.0

### Minor Changes

- [`2c6946fb`](https://github.com/getflip/swirl/commit/2c6946fb8e1196284f6363cb719790408af3b2a2)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "white-space" prop to
  swirl-text

### Patch Changes

- Updated dependencies
  [[`2c6946fb`](https://github.com/getflip/swirl/commit/2c6946fb8e1196284f6363cb719790408af3b2a2)]:
  - @getflip/swirl-components@0.173.0

## 0.172.1

### Patch Changes

- [#634](https://github.com/getflip/swirl/pull/634)
  [`74279589`](https://github.com/getflip/swirl/commit/742795895783fb5d1cbcf7693e9bcfc34c446795)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Update
  focus-trap dependency

- Updated dependencies
  [[`74279589`](https://github.com/getflip/swirl/commit/742795895783fb5d1cbcf7693e9bcfc34c446795)]:
  - @getflip/swirl-components@0.172.1

## 0.172.0

### Minor Changes

- [`c46e6bb6`](https://github.com/getflip/swirl/commit/c46e6bb68416531ea02d5e6bc8d62d79e13ac5c7)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "desktop" icon

### Patch Changes

- Updated dependencies
  [[`c46e6bb6`](https://github.com/getflip/swirl/commit/c46e6bb68416531ea02d5e6bc8d62d79e13ac5c7)]:
  - @getflip/swirl-components@0.172.0

## 0.171.2

### Patch Changes

- [#629](https://github.com/getflip/swirl/pull/629)
  [`8cfad409`](https://github.com/getflip/swirl/commit/8cfad409e728f0424c56fd2f97a757d29063b853)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Fix prefered
  input mode in swirl-date-input

- Updated dependencies
  [[`8cfad409`](https://github.com/getflip/swirl/commit/8cfad409e728f0424c56fd2f97a757d29063b853)]:
  - @getflip/swirl-components@0.171.2

## 0.171.1

### Patch Changes

- [`91f8aa8b`](https://github.com/getflip/swirl/commit/91f8aa8b23b547a9bffc8e560d2b95e9e4424a21)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix "intersecting" loading
  strategy for multiple host elements

- Updated dependencies
  [[`91f8aa8b`](https://github.com/getflip/swirl/commit/91f8aa8b23b547a9bffc8e560d2b95e9e4424a21)]:
  - @getflip/swirl-components@0.171.1

## 0.171.0

### Minor Changes

- [`671240fe`](https://github.com/getflip/swirl/commit/671240fe6c559379060b96b354360b824a4a2b78)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add left-header-tools slot to
  swirl-shell-layout

* [`bfd1c0d5`](https://github.com/getflip/swirl/commit/bfd1c0d5b675d156e22ff0217666a2464ec6ec3d)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add label-position prop to
  swirl-switch

### Patch Changes

- Updated dependencies
  [[`671240fe`](https://github.com/getflip/swirl/commit/671240fe6c559379060b96b354360b824a4a2b78),
  [`bfd1c0d5`](https://github.com/getflip/swirl/commit/bfd1c0d5b675d156e22ff0217666a2464ec6ec3d)]:
  - @getflip/swirl-components@0.171.0

## 0.170.0

### Minor Changes

- [`169bdc5c`](https://github.com/getflip/swirl/commit/169bdc5cf0ee7c0b86b028cce0f9c21fff2fff60)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add suffix prop to
  swirl-menu-item

### Patch Changes

- Updated dependencies
  [[`169bdc5c`](https://github.com/getflip/swirl/commit/169bdc5cf0ee7c0b86b028cce0f9c21fff2fff60)]:
  - @getflip/swirl-components@0.170.0

## 0.169.1

### Patch Changes

- [#624](https://github.com/getflip/swirl/pull/624)
  [`698954df`](https://github.com/getflip/swirl/commit/698954dffb44ee3e00b116ba6e8c4b2907829538)
  Thanks [@danizep](https://github.com/danizep)! - Adapt SwirlModal height to
  viewport height

- Updated dependencies
  [[`698954df`](https://github.com/getflip/swirl/commit/698954dffb44ee3e00b116ba6e8c4b2907829538)]:
  - @getflip/swirl-components@0.169.1

## 0.169.0

### Minor Changes

- [`f2c3ff7e`](https://github.com/getflip/swirl/commit/f2c3ff7e0036450b7f4ddcbbba71221b2e224a93)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Adjust swirl-shell-layout header
  tool position

### Patch Changes

- Updated dependencies
  [[`f2c3ff7e`](https://github.com/getflip/swirl/commit/f2c3ff7e0036450b7f4ddcbbba71221b2e224a93)]:
  - @getflip/swirl-components@0.169.0

## 0.168.1

### Patch Changes

- [`c3b857b2`](https://github.com/getflip/swirl/commit/c3b857b2a7696429fc3789354a02514b80756aec)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-image-grid-item loading
  state for cached images

- Updated dependencies
  [[`c3b857b2`](https://github.com/getflip/swirl/commit/c3b857b2a7696429fc3789354a02514b80756aec)]:
  - @getflip/swirl-components@0.168.1

## 0.168.0

### Minor Changes

- [`542b500e`](https://github.com/getflip/swirl/commit/542b500eaa55036e726e05b90dc13d5d800390fb)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Change hasNavigation state of
  swirl-app-layout to prop

### Patch Changes

- Updated dependencies
  [[`542b500e`](https://github.com/getflip/swirl/commit/542b500eaa55036e726e05b90dc13d5d800390fb)]:
  - @getflip/swirl-components@0.168.0

## 0.167.3

### Patch Changes

- [`f5a05a64`](https://github.com/getflip/swirl/commit/f5a05a6461acd5bd4d415af0e788efcf6c1e40d0)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Remove img role from swirl-avatar

- Updated dependencies
  [[`f5a05a64`](https://github.com/getflip/swirl/commit/f5a05a6461acd5bd4d415af0e788efcf6c1e40d0)]:
  - @getflip/swirl-components@0.167.3

## 0.167.2

### Patch Changes

- [#607](https://github.com/getflip/swirl/pull/607)
  [`7edd7ff2`](https://github.com/getflip/swirl/commit/7edd7ff2036e188ea91acb73d7c17f6cd31e1484)
  Thanks [@joseabernardes](https://github.com/joseabernardes)! - Add option to
  open the datepicker at focus in swirl-date-input

- Updated dependencies
  [[`7edd7ff2`](https://github.com/getflip/swirl/commit/7edd7ff2036e188ea91acb73d7c17f6cd31e1484)]:
  - @getflip/swirl-components@0.167.2

## 0.167.1

### Patch Changes

- [`59fe56dd`](https://github.com/getflip/swirl/commit/59fe56dda7dc577b8b7a9dc86f469be3b4d0b437)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix button style of "critical"
  swirl-dialog

- Updated dependencies
  [[`59fe56dd`](https://github.com/getflip/swirl/commit/59fe56dda7dc577b8b7a9dc86f469be3b4d0b437)]:
  - @getflip/swirl-components@0.167.1

## 0.167.0

### Minor Changes

- [`561d69c0`](https://github.com/getflip/swirl/commit/561d69c03645ccab9251f7891bbd19c499edacbb)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Adjust swirl-badge sizes for
  "dot" variant

### Patch Changes

- Updated dependencies
  [[`561d69c0`](https://github.com/getflip/swirl/commit/561d69c03645ccab9251f7891bbd19c499edacbb)]:
  - @getflip/swirl-components@0.167.0

## 0.166.1

### Patch Changes

- Updated dependencies []:
  - @getflip/swirl-components@0.166.1

## 0.166.0

### Minor Changes

- [`f2a0d14b`](https://github.com/getflip/swirl/commit/f2a0d14be42d68e63fefe3fee9b4485eb02257fd)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Allow dot badges for the
  swirl-shell-layout sidebar toggle

### Patch Changes

- [`740e7c26`](https://github.com/getflip/swirl/commit/740e7c26c94971117da56c3789b1173fc8b190ca)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-shell-navigation-item
  badge position

- Updated dependencies
  [[`f2a0d14b`](https://github.com/getflip/swirl/commit/f2a0d14be42d68e63fefe3fee9b4485eb02257fd),
  [`740e7c26`](https://github.com/getflip/swirl/commit/740e7c26c94971117da56c3789b1173fc8b190ca)]:
  - @getflip/swirl-components@0.166.0

## 0.165.0

### Minor Changes

- [`70938c35`](https://github.com/getflip/swirl/commit/70938c35f9c3f867413b273de847f26f6ab2d1c4)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "intersecting" loading
  strategy to swirl-avatar

### Patch Changes

- Updated dependencies
  [[`70938c35`](https://github.com/getflip/swirl/commit/70938c35f9c3f867413b273de847f26f6ab2d1c4)]:
  - @getflip/swirl-components@0.165.0

## 0.164.0

### Minor Changes

- [`167466b9`](https://github.com/getflip/swirl/commit/167466b915073979e0157917d5109fc01980966c)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add lazy loading strategies for
  swirl-avatar

### Patch Changes

- Updated dependencies
  [[`167466b9`](https://github.com/getflip/swirl/commit/167466b915073979e0157917d5109fc01980966c)]:
  - @getflip/swirl-components@0.164.0

## 0.163.0

### Minor Changes

- [#609](https://github.com/getflip/swirl/pull/609)
  [`0a9a291a`](https://github.com/getflip/swirl/commit/0a9a291a708609022fac7fca6fc79839be871453)
  Thanks [@fellmann](https://github.com/fellmann)! - add flex basis and grow to
  swirl-box

### Patch Changes

- Updated dependencies
  [[`0a9a291a`](https://github.com/getflip/swirl/commit/0a9a291a708609022fac7fca6fc79839be871453)]:
  - @getflip/swirl-components@0.163.0

## 0.162.0

### Minor Changes

- [`34df0c89`](https://github.com/getflip/swirl/commit/34df0c89f473dbd46f046d7b9fbd238a4ebc6c05)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Allow for custom items to be used
  inside swirl-resource-list

### Patch Changes

- Updated dependencies
  [[`34df0c89`](https://github.com/getflip/swirl/commit/34df0c89f473dbd46f046d7b9fbd238a4ebc6c05)]:
  - @getflip/swirl-components@0.162.0

## 0.161.0

### Minor Changes

- [`8f1b5482`](https://github.com/getflip/swirl/commit/8f1b54824aa1093545c43e60c22cf0f8dabb4699)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "href" and "target" props to
  swirl-tree-navigation-item

### Patch Changes

- Updated dependencies
  [[`8f1b5482`](https://github.com/getflip/swirl/commit/8f1b54824aa1093545c43e60c22cf0f8dabb4699)]:
  - @getflip/swirl-components@0.161.0

## 0.160.0

### Minor Changes

- [#604](https://github.com/getflip/swirl/pull/604)
  [`3953aac2`](https://github.com/getflip/swirl/commit/3953aac2541a0a299bfaffa86574cb70c2903e98)
  Thanks [@danizep](https://github.com/danizep)! - Allow to disable arbitrary
  dates on SwirlDatePicker and SwirlDateInput

### Patch Changes

- [`d733ee0d`](https://github.com/getflip/swirl/commit/d733ee0ddd92e0e0429b9fca6761608ef1c20579)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix label position of compact
  swirl-resource-list-item

- Updated dependencies
  [[`3953aac2`](https://github.com/getflip/swirl/commit/3953aac2541a0a299bfaffa86574cb70c2903e98),
  [`d733ee0d`](https://github.com/getflip/swirl/commit/d733ee0ddd92e0e0429b9fca6761608ef1c20579)]:
  - @getflip/swirl-components@0.160.0

## 0.159.0

### Minor Changes

- [`5146c536`](https://github.com/getflip/swirl/commit/5146c53675ccf853818c34aa9e3c9035dc0c92d9)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Expand collapsed
  swirl-shell-layout navigation on hover

### Patch Changes

- [#600](https://github.com/getflip/swirl/pull/600)
  [`3fdaa619`](https://github.com/getflip/swirl/commit/3fdaa6190ce61b984427f90a162ddd977b003a57)
  Thanks [@danizep](https://github.com/danizep)! - Open numeric keyboard when
  inputing time on SwirlTimeInput

- Updated dependencies
  [[`3fdaa619`](https://github.com/getflip/swirl/commit/3fdaa6190ce61b984427f90a162ddd977b003a57),
  [`39fbaaa3`](https://github.com/getflip/swirl/commit/39fbaaa3d968e9e31e0bdaf5f21916b09848df3c),
  [`5146c536`](https://github.com/getflip/swirl/commit/5146c53675ccf853818c34aa9e3c9035dc0c92d9)]:
  - @getflip/swirl-components@0.159.0

## 0.158.0

### Minor Changes

- [`fb512c0b`](https://github.com/getflip/swirl/commit/fb512c0b4452107d2c00b54d0f601de66c2f3274)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add icons

### Patch Changes

- Updated dependencies
  [[`fb512c0b`](https://github.com/getflip/swirl/commit/fb512c0b4452107d2c00b54d0f601de66c2f3274)]:
  - @getflip/swirl-components@0.158.0

## 0.157.2

### Patch Changes

- [`6dc37570`](https://github.com/getflip/swirl/commit/6dc375703e1f426c526b8199a8939fc01dd6c218)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Reset font weight for
  swirl-tooltip

- Updated dependencies
  [[`6dc37570`](https://github.com/getflip/swirl/commit/6dc375703e1f426c526b8199a8939fc01dd6c218)]:
  - @getflip/swirl-components@0.157.2

## 0.157.1

### Patch Changes

- [`b18797b3`](https://github.com/getflip/swirl/commit/b18797b31e012cee514d6899b4439dad461e69b6)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Minor swirl-app-layout style
  adjustments

- Updated dependencies
  [[`b18797b3`](https://github.com/getflip/swirl/commit/b18797b31e012cee514d6899b4439dad461e69b6)]:
  - @getflip/swirl-components@0.157.1

## 0.157.0

### Minor Changes

- [`ff7425ec`](https://github.com/getflip/swirl/commit/ff7425ecc395e3e69de29ab0ab7cd95f58dd73f6)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Allow links to be used as
  swirl-shell-layout logo

### Patch Changes

- Updated dependencies
  [[`ff7425ec`](https://github.com/getflip/swirl/commit/ff7425ecc395e3e69de29ab0ab7cd95f58dd73f6)]:
  - @getflip/swirl-components@0.157.0

## 0.156.0

### Minor Changes

- [`fa65a158`](https://github.com/getflip/swirl/commit/fa65a158c1e9b06527a4b2fe68189e7a2796c0c0)
  Thanks [@webspaceadam](https://github.com/webspaceadam)! - Add href and target
  props to swirl-shell-navigation-item

### Patch Changes

- Updated dependencies
  [[`fa65a158`](https://github.com/getflip/swirl/commit/fa65a158c1e9b06527a4b2fe68189e7a2796c0c0)]:
  - @getflip/swirl-components@0.156.0

## 0.155.2

### Patch Changes

- [`d85c5d40`](https://github.com/getflip/swirl/commit/d85c5d4091a5f976504b99639fda8164b8f5749c)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Prevent misalignment
  swirl-form-control label text

- Updated dependencies
  [[`d85c5d40`](https://github.com/getflip/swirl/commit/d85c5d4091a5f976504b99639fda8164b8f5749c)]:
  - @getflip/swirl-components@0.155.2

## 0.155.1

### Patch Changes

- [`64af292e`](https://github.com/getflip/swirl/commit/64af292eb9c1f5b4d1fc0bb78e8b0e29b028c244)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-shell-layout menu
  button icon

- Updated dependencies
  [[`64af292e`](https://github.com/getflip/swirl/commit/64af292eb9c1f5b4d1fc0bb78e8b0e29b028c244)]:
  - @getflip/swirl-components@0.155.1

## 0.155.0

### Minor Changes

- [`e8d164aa`](https://github.com/getflip/swirl/commit/e8d164aab57295d39c0b2bd758174296daff767a)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add hamburger-menu icon

### Patch Changes

- Updated dependencies
  [[`e8d164aa`](https://github.com/getflip/swirl/commit/e8d164aab57295d39c0b2bd758174296daff767a)]:
  - @getflip/swirl-components@0.155.0

## 0.154.1

### Patch Changes

- [`9cc3519a`](https://github.com/getflip/swirl/commit/9cc3519a747dde82b218f230c6c4f794aeccf7b0)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-thumbnail hover and
  pressed state visibility

- Updated dependencies
  [[`9cc3519a`](https://github.com/getflip/swirl/commit/9cc3519a747dde82b218f230c6c4f794aeccf7b0)]:
  - @getflip/swirl-components@0.154.1

## 0.154.0

### Minor Changes

- [#584](https://github.com/getflip/swirl/pull/584)
  [`69f2651a`](https://github.com/getflip/swirl/commit/69f2651a9b0b80417921682e7b132a73300a3d19)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Breaking! Clean up icon naming.
  Removes "-outlined" suffix and unused icons.

### Patch Changes

- Updated dependencies
  [[`69f2651a`](https://github.com/getflip/swirl/commit/69f2651a9b0b80417921682e7b132a73300a3d19)]:
  - @getflip/swirl-components@0.154.0

## 0.153.0

### Minor Changes

- [#583](https://github.com/getflip/swirl/pull/583)
  [`711c2067`](https://github.com/getflip/swirl/commit/711c2067bbd84b87e9e5d34938cff92322f06bd8)
  Thanks [@danizep](https://github.com/danizep)! - Added blur and focus methods
  to SwirlTextInput

### Patch Changes

- [#580](https://github.com/getflip/swirl/pull/580)
  [`1b5d69cc`](https://github.com/getflip/swirl/commit/1b5d69ccd786b69494fa849c649f52e5a3bc1095)
  Thanks [@fellmann](https://github.com/fellmann)! - Fix error on missing
  popover trigger element

- Updated dependencies
  [[`1b5d69cc`](https://github.com/getflip/swirl/commit/1b5d69ccd786b69494fa849c649f52e5a3bc1095),
  [`711c2067`](https://github.com/getflip/swirl/commit/711c2067bbd84b87e9e5d34938cff92322f06bd8)]:
  - @getflip/swirl-components@0.153.0

## 0.152.1

### Patch Changes

- [`e4f6d11e`](https://github.com/getflip/swirl/commit/e4f6d11ede458932166313269157c775cfe51af5)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add custom css properties to
  conrtol plain swirl-button text colors

- Updated dependencies
  [[`e4f6d11e`](https://github.com/getflip/swirl/commit/e4f6d11ede458932166313269157c775cfe51af5)]:
  - @getflip/swirl-components@0.152.1

## 0.152.0

### Minor Changes

- [`0114772e`](https://github.com/getflip/swirl/commit/0114772e5cbbfde2eeada436f8ce2ee78f0a559f)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "illustration" slot to
  swirl-empty-state

### Patch Changes

- Updated dependencies
  [[`0114772e`](https://github.com/getflip/swirl/commit/0114772e5cbbfde2eeada436f8ce2ee78f0a559f)]:
  - @getflip/swirl-components@0.152.0

## 0.151.2

### Patch Changes

- [`f4c40190`](https://github.com/getflip/swirl/commit/f4c401902170bf6d0818c482846547ce60731ab1)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Remove icons from accessibility
  tree

- Updated dependencies
  [[`f4c40190`](https://github.com/getflip/swirl/commit/f4c401902170bf6d0818c482846547ce60731ab1)]:
  - @getflip/swirl-components@0.151.2

## 0.151.1

### Patch Changes

- [`48ad3e43`](https://github.com/getflip/swirl/commit/48ad3e43605e3b8d5b398b7e04fdcdf09e1186d7)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-shell-layout sidebar
  height

- Updated dependencies
  [[`48ad3e43`](https://github.com/getflip/swirl/commit/48ad3e43605e3b8d5b398b7e04fdcdf09e1186d7)]:
  - @getflip/swirl-components@0.151.1

## 0.151.0

### Minor Changes

- [`0d915e26`](https://github.com/getflip/swirl/commit/0d915e260c71bbadd66353a8e59bab96a405f027)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add critical intent styles to
  swirl-button with variant "flat"

### Patch Changes

- [`5f927328`](https://github.com/getflip/swirl/commit/5f92732864086e788f9999998730b55700772b03)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Adjust swirl-badge sizes

* [`32f75bd5`](https://github.com/getflip/swirl/commit/32f75bd5c9f008d521a2c86a37ac5acc906abf7a)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Remove document role from
  swirl-app-layout

* Updated dependencies
  [[`5f927328`](https://github.com/getflip/swirl/commit/5f92732864086e788f9999998730b55700772b03),
  [`0d915e26`](https://github.com/getflip/swirl/commit/0d915e260c71bbadd66353a8e59bab96a405f027),
  [`32f75bd5`](https://github.com/getflip/swirl/commit/32f75bd5c9f008d521a2c86a37ac5acc906abf7a)]:
  - @getflip/swirl-components@0.151.0

## 0.150.0

### Minor Changes

- [`b9123d8d`](https://github.com/getflip/swirl/commit/b9123d8d7e10b16c45c0268dfdbf8b342b9ab54c)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "color" prop to swirl-icon

### Patch Changes

- Updated dependencies
  [[`b9123d8d`](https://github.com/getflip/swirl/commit/b9123d8d7e10b16c45c0268dfdbf8b342b9ab54c)]:
  - @getflip/swirl-components@0.150.0

## 0.149.1

### Patch Changes

- [`9c83e676`](https://github.com/getflip/swirl/commit/9c83e676152472d2338dfa89d0ff159e28bcd3b7)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-lightbox keydown event
  handling

- Updated dependencies
  [[`9c83e676`](https://github.com/getflip/swirl/commit/9c83e676152472d2338dfa89d0ff159e28bcd3b7)]:
  - @getflip/swirl-components@0.149.1

## 0.149.0

### Minor Changes

- [`a6189785`](https://github.com/getflip/swirl/commit/a6189785b0dbc4d9a3060a67d8ef35e586b24f58)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Stop event propagation when
  closing a modal/dialog component via ESC

### Patch Changes

- Updated dependencies
  [[`a6189785`](https://github.com/getflip/swirl/commit/a6189785b0dbc4d9a3060a67d8ef35e586b24f58)]:
  - @getflip/swirl-components@0.149.0

## 0.148.1

### Patch Changes

- [`38cf78bf`](https://github.com/getflip/swirl/commit/38cf78bfb005fd71da364b8bbfb17bf6774df891)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Prevent icons from
  jumping/resizing after first render

- Updated dependencies
  [[`38cf78bf`](https://github.com/getflip/swirl/commit/38cf78bfb005fd71da364b8bbfb17bf6774df891)]:
  - @getflip/swirl-components@0.148.1

## 0.148.0

### Minor Changes

- [#568](https://github.com/getflip/swirl/pull/568)
  [`0f5262a9`](https://github.com/getflip/swirl/commit/0f5262a96bb5e06a7c6e3d9ddff1beb00b926539)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Update icons

### Patch Changes

- Updated dependencies
  [[`0f5262a9`](https://github.com/getflip/swirl/commit/0f5262a96bb5e06a7c6e3d9ddff1beb00b926539)]:
  - @getflip/swirl-components@0.148.0

## 0.147.0

### Minor Changes

- [#569](https://github.com/getflip/swirl/pull/569)
  [`3ae0e9ae`](https://github.com/getflip/swirl/commit/3ae0e9aefa56cd700dc9b783a6469ed5d8fc0caa)
  Thanks [@fellmann](https://github.com/fellmann)! - fix row group tooltip
  positioning

### Patch Changes

- Updated dependencies
  [[`3ae0e9ae`](https://github.com/getflip/swirl/commit/3ae0e9aefa56cd700dc9b783a6469ed5d8fc0caa)]:
  - @getflip/swirl-components@0.147.0

## 0.146.0

### Minor Changes

- [`5a1bc4be`](https://github.com/getflip/swirl/commit/5a1bc4bebc50e3e24df62e69d54ad41bb63dbe6b)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Update icons

* [#567](https://github.com/getflip/swirl/pull/567)
  [`37c0ce44`](https://github.com/getflip/swirl/commit/37c0ce445cd933c6c406f0bf3d1a57df90c9e97b)
  Thanks [@fellmann](https://github.com/fellmann)! - remove swirl-switch drag
  events

### Patch Changes

- Updated dependencies
  [[`5a1bc4be`](https://github.com/getflip/swirl/commit/5a1bc4bebc50e3e24df62e69d54ad41bb63dbe6b),
  [`37c0ce44`](https://github.com/getflip/swirl/commit/37c0ce445cd933c6c406f0bf3d1a57df90c9e97b)]:
  - @getflip/swirl-components@0.146.0

## 0.145.1

### Patch Changes

- Updated dependencies []:
  - @getflip/swirl-components@0.145.1

## 0.145.0

### Minor Changes

- [`fd309384`](https://github.com/getflip/swirl/commit/fd30938441c57b8c10562a44f4133cd96dc63ed7)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Allow to disable the
  swirl-lightbox download button

### Patch Changes

- Updated dependencies
  [[`fd309384`](https://github.com/getflip/swirl/commit/fd30938441c57b8c10562a44f4133cd96dc63ed7)]:
  - @getflip/swirl-components@0.145.0

## 0.144.0

### Minor Changes

- [#561](https://github.com/getflip/swirl/pull/561)
  [`6ca2bfa7`](https://github.com/getflip/swirl/commit/6ca2bfa72e54aad8371c22dfcced9bd8e44538c9)
  Thanks [@fellmann](https://github.com/fellmann)! - add tooltip for table row
  group header

* [`c1b31384`](https://github.com/getflip/swirl/commit/c1b31384e74c5a82cf024e2a9858e854138ab670)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Allow to disable print and
  download buttons of swirl-pdf-reader

### Patch Changes

- Updated dependencies
  [[`6ca2bfa7`](https://github.com/getflip/swirl/commit/6ca2bfa72e54aad8371c22dfcced9bd8e44538c9),
  [`c1b31384`](https://github.com/getflip/swirl/commit/c1b31384e74c5a82cf024e2a9858e854138ab670)]:
  - @getflip/swirl-components@0.144.0

## 0.143.0

### Minor Changes

- [`8791507f`](https://github.com/getflip/swirl/commit/8791507fd9bd9b4d8eb0fec410ba48bd21d2a6e5)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add intent "highlight" to
  swirl-card

### Patch Changes

- Updated dependencies
  [[`8791507f`](https://github.com/getflip/swirl/commit/8791507fd9bd9b4d8eb0fec410ba48bd21d2a6e5)]:
  - @getflip/swirl-components@0.143.0

## 0.142.0

### Minor Changes

- [`60f58f59`](https://github.com/getflip/swirl/commit/60f58f5979955051c5c7317b128e514e19aa5206)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "first-day-of-week" prop to
  swirl-date-picker and swirl-date-input

### Patch Changes

- Updated dependencies
  [[`60f58f59`](https://github.com/getflip/swirl/commit/60f58f5979955051c5c7317b128e514e19aa5206)]:
  - @getflip/swirl-components@0.142.0

## 0.141.0

### Minor Changes

- [`e95c89ae`](https://github.com/getflip/swirl/commit/e95c89ae2da7fb7a9cd19a28ba3f9ee66ef714df)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "fade-in" animation to
  swirl-popover

### Patch Changes

- [`e95c89ae`](https://github.com/getflip/swirl/commit/e95c89ae2da7fb7a9cd19a28ba3f9ee66ef714df)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Adjust swirl-popover shadow

* [`a2b7eca7`](https://github.com/getflip/swirl/commit/a2b7eca793b741f1ad1f39a52000342e5d80a0b6)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-tooltip arrow
  positioning

* Updated dependencies
  [[`e95c89ae`](https://github.com/getflip/swirl/commit/e95c89ae2da7fb7a9cd19a28ba3f9ee66ef714df),
  [`e95c89ae`](https://github.com/getflip/swirl/commit/e95c89ae2da7fb7a9cd19a28ba3f9ee66ef714df),
  [`a2b7eca7`](https://github.com/getflip/swirl/commit/a2b7eca793b741f1ad1f39a52000342e5d80a0b6)]:
  - @getflip/swirl-components@0.141.0

## 0.140.1

### Patch Changes

- [`434309fc`](https://github.com/getflip/swirl/commit/434309fc1a79f30eca56ea2e0f5bcf1458d5d3b0)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Prevent swirl-image-grid layout
  shifts while loading

- Updated dependencies
  [[`434309fc`](https://github.com/getflip/swirl/commit/434309fc1a79f30eca56ea2e0f5bcf1458d5d3b0)]:
  - @getflip/swirl-components@0.140.1

## 0.140.0

### Minor Changes

- [`845976b0`](https://github.com/getflip/swirl/commit/845976b0ccbf6a7b8130f2c92c802373e7a71673)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add reverse orientations to
  swirl-stack

### Patch Changes

- Updated dependencies
  [[`845976b0`](https://github.com/getflip/swirl/commit/845976b0ccbf6a7b8130f2c92c802373e7a71673)]:
  - @getflip/swirl-components@0.140.0

## 0.139.0

### Minor Changes

- [`8d61d221`](https://github.com/getflip/swirl/commit/8d61d2213ab50ff0908d03c482157bd7f577f8bb)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add dimension props to swirl-box

### Patch Changes

- Updated dependencies
  [[`8d61d221`](https://github.com/getflip/swirl/commit/8d61d2213ab50ff0908d03c482157bd7f577f8bb)]:
  - @getflip/swirl-components@0.139.0

## 0.138.1

### Patch Changes

- [`7bd2fc03`](https://github.com/getflip/swirl/commit/7bd2fc03ee98e232ee81ed9e4d09ca78bf8e4ac1)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Remove debug output

- Updated dependencies
  [[`7bd2fc03`](https://github.com/getflip/swirl/commit/7bd2fc03ee98e232ee81ed9e4d09ca78bf8e4ac1)]:
  - @getflip/swirl-components@0.138.1

## 0.138.0

### Minor Changes

- [`26fa91c9`](https://github.com/getflip/swirl/commit/26fa91c9b4e4e63303c8e8ad317e18e01dba2420)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "intersecting" loading
  strategy to swirl-image-grid-item

* [`2dcf3da3`](https://github.com/getflip/swirl/commit/2dcf3da34df6b098967d4fd7b9a871d16e00e70c)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Support lazy loading for
  swirl-image-grid-items

### Patch Changes

- Updated dependencies
  [[`26fa91c9`](https://github.com/getflip/swirl/commit/26fa91c9b4e4e63303c8e8ad317e18e01dba2420),
  [`2dcf3da3`](https://github.com/getflip/swirl/commit/2dcf3da34df6b098967d4fd7b9a871d16e00e70c)]:
  - @getflip/swirl-components@0.138.0

## 0.137.0

### Minor Changes

- [`97c658dd`](https://github.com/getflip/swirl/commit/97c658dd2d21539a5c75f40ea9f91fdddee60322)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "transparent" prop to
  swirl-popover

### Patch Changes

- Updated dependencies
  [[`97c658dd`](https://github.com/getflip/swirl/commit/97c658dd2d21539a5c75f40ea9f91fdddee60322)]:
  - @getflip/swirl-components@0.137.0

## 0.136.0

### Minor Changes

- [`74b6a871`](https://github.com/getflip/swirl/commit/74b6a8715c00356ab21d71abdd176e0eaa49b3dd)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add colors to swirl-text

### Patch Changes

- Updated dependencies
  [[`74b6a871`](https://github.com/getflip/swirl/commit/74b6a8715c00356ab21d71abdd176e0eaa49b3dd)]:
  - @getflip/swirl-components@0.136.0

## 0.135.0

### Minor Changes

- [`e1ecefb9`](https://github.com/getflip/swirl/commit/e1ecefb9770101fb0eb7b884b1b0dca5f8959490)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add a auto closing mechanism to
  swirl-popover-trigger, closing the associated popover if the trigger leaves
  the visible area of the screen

### Patch Changes

- Updated dependencies
  [[`e1ecefb9`](https://github.com/getflip/swirl/commit/e1ecefb9770101fb0eb7b884b1b0dca5f8959490)]:
  - @getflip/swirl-components@0.135.0

## 0.134.0

### Minor Changes

- [`649475c7`](https://github.com/getflip/swirl/commit/649475c75fb5913c00f37a4c7fdc463cc37cfdcd)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "interactive" prop to
  swirl-thumbnail

### Patch Changes

- [`39aebf2f`](https://github.com/getflip/swirl/commit/39aebf2f2421678982b04de2d2166ca3328ea587)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-resource-list-item
  control click propagation

- Updated dependencies
  [[`649475c7`](https://github.com/getflip/swirl/commit/649475c75fb5913c00f37a4c7fdc463cc37cfdcd),
  [`39aebf2f`](https://github.com/getflip/swirl/commit/39aebf2f2421678982b04de2d2166ca3328ea587)]:
  - @getflip/swirl-components@0.134.0

## 0.133.0

### Minor Changes

- [`dd60b8b6`](https://github.com/getflip/swirl/commit/dd60b8b6283812c8e3efa5cbd342855f0142a91d)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "compact" prop to
  swirl-resource-list-item; adjust styles

### Patch Changes

- Updated dependencies
  [[`dd60b8b6`](https://github.com/getflip/swirl/commit/dd60b8b6283812c8e3efa5cbd342855f0142a91d)]:
  - @getflip/swirl-components@0.133.0

## 0.132.0

### Minor Changes

- [`d237d76c`](https://github.com/getflip/swirl/commit/d237d76cb3609b26d8c712821598c3aafe364025)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "controls" slot to
  swirl-empty-state

### Patch Changes

- [`97bcb765`](https://github.com/getflip/swirl/commit/97bcb7657ebe89504f2d253dca6128f28afbcaa2)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Minor style adjustments for
  swirl-resource-list-item

- Updated dependencies
  [[`d237d76c`](https://github.com/getflip/swirl/commit/d237d76cb3609b26d8c712821598c3aafe364025),
  [`97bcb765`](https://github.com/getflip/swirl/commit/97bcb7657ebe89504f2d253dca6128f28afbcaa2)]:
  - @getflip/swirl-components@0.132.0

## 0.131.1

### Patch Changes

- [`550a5bc5`](https://github.com/getflip/swirl/commit/550a5bc50c2a13dcaca6e2d6ed14224d42bea78b)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-avatar-group dimensions

- Updated dependencies
  [[`550a5bc5`](https://github.com/getflip/swirl/commit/550a5bc50c2a13dcaca6e2d6ed14224d42bea78b)]:
  - @getflip/swirl-components@0.131.1

## 0.131.0

### Minor Changes

- [`c596a958`](https://github.com/getflip/swirl/commit/c596a9588e77bde22a9dbabd8cc733d38bc1dbfc)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add swirl-icon size "3xs"

### Patch Changes

- Updated dependencies
  [[`c596a958`](https://github.com/getflip/swirl/commit/c596a9588e77bde22a9dbabd8cc733d38bc1dbfc)]:
  - @getflip/swirl-components@0.131.0

## 0.130.0

### Minor Changes

- [`db77b79f`](https://github.com/getflip/swirl/commit/db77b79fc6f228d1a2dcc029b2f6b8142ca64ddb)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "inputBlur" and "inputFocus"
  events to swirl-time-input

### Patch Changes

- [`fe98ff2e`](https://github.com/getflip/swirl/commit/fe98ff2e7163fd60657aeacc94d806e46b0f3f76)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Minor swirl-lightbox adjustments

- Updated dependencies
  [[`fe98ff2e`](https://github.com/getflip/swirl/commit/fe98ff2e7163fd60657aeacc94d806e46b0f3f76),
  [`db77b79f`](https://github.com/getflip/swirl/commit/db77b79fc6f228d1a2dcc029b2f6b8142ca64ddb)]:
  - @getflip/swirl-components@0.130.0

## 0.129.1

### Patch Changes

- [`4b624ee0`](https://github.com/getflip/swirl/commit/4b624ee0cac7bb17ce3f1d02225a8c414edac8d9)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Prevent swirl-shell-layout
  sidebar from entering view even if hidden

- Updated dependencies
  [[`4b624ee0`](https://github.com/getflip/swirl/commit/4b624ee0cac7bb17ce3f1d02225a8c414edac8d9)]:
  - @getflip/swirl-components@0.129.1

## 0.129.0

### Minor Changes

- [`e29a3f0b`](https://github.com/getflip/swirl/commit/e29a3f0b70d869a64e30ef63f3131fc609ea7df2)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add icon

### Patch Changes

- Updated dependencies
  [[`e29a3f0b`](https://github.com/getflip/swirl/commit/e29a3f0b70d869a64e30ef63f3131fc609ea7df2)]:
  - @getflip/swirl-components@0.129.0

## 0.128.0

### Minor Changes

- [`c7598006`](https://github.com/getflip/swirl/commit/c7598006832da007d6f6e5d2a1a8ba2849946547)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "bottom-bar" slot to
  swirl-app-layout

### Patch Changes

- Updated dependencies
  [[`c7598006`](https://github.com/getflip/swirl/commit/c7598006832da007d6f6e5d2a1a8ba2849946547)]:
  - @getflip/swirl-components@0.128.0

## 0.127.3

### Patch Changes

- [`66002e1e`](https://github.com/getflip/swirl/commit/66002e1ecd4128fbe4b2bab923b365172bbd839c)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Reset default dl element styles

- Updated dependencies
  [[`66002e1e`](https://github.com/getflip/swirl/commit/66002e1ecd4128fbe4b2bab923b365172bbd839c)]:
  - @getflip/swirl-components@0.127.3

## 0.127.2

### Patch Changes

- [`685b874a`](https://github.com/getflip/swirl/commit/685b874a3385b7c2fefb65ddbcdcb4758eb1b2f4)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Remove unnecessary stacking
  context from swirl-app-layout elements

- Updated dependencies
  [[`685b874a`](https://github.com/getflip/swirl/commit/685b874a3385b7c2fefb65ddbcdcb4758eb1b2f4)]:
  - @getflip/swirl-components@0.127.2

## 0.127.1

### Patch Changes

- [`83f9e0fc`](https://github.com/getflip/swirl/commit/83f9e0fc58fe281082ebccbf3db811b2ca39ed2e)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-card border styles

- Updated dependencies
  [[`83f9e0fc`](https://github.com/getflip/swirl/commit/83f9e0fc58fe281082ebccbf3db811b2ca39ed2e)]:
  - @getflip/swirl-components@0.127.1

## 0.127.0

### Minor Changes

- [`e2c2130c`](https://github.com/getflip/swirl/commit/e2c2130c951fa004850c665a0d374cfe2b78498a)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "elevation-level" prop to
  swirl-card component

### Patch Changes

- Updated dependencies
  [[`e2c2130c`](https://github.com/getflip/swirl/commit/e2c2130c951fa004850c665a0d374cfe2b78498a)]:
  - @getflip/swirl-components@0.127.0

## 0.126.0

### Minor Changes

- [`bf0400d6`](https://github.com/getflip/swirl/commit/bf0400d6163a858df24bfcf45f5358040df17d79)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "label-wrap" prop to
  swirl-resource-list-item

### Patch Changes

- Updated dependencies
  [[`bf0400d6`](https://github.com/getflip/swirl/commit/bf0400d6163a858df24bfcf45f5358040df17d79)]:
  - @getflip/swirl-components@0.126.0

## 0.125.1

### Patch Changes

- [`e159d270`](https://github.com/getflip/swirl/commit/e159d2708f42c12429f2333db978169ee56ba418)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Remove separate stacking context
  from swirl-app-layout body

- Updated dependencies
  [[`e159d270`](https://github.com/getflip/swirl/commit/e159d2708f42c12429f2333db978169ee56ba418)]:
  - @getflip/swirl-components@0.125.1

## 0.125.0

### Minor Changes

- [`d61a70b8`](https://github.com/getflip/swirl/commit/d61a70b8e174835277f038a26e737f582e663827)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "floating-action-button" slot
  to swirl-app-layout

### Patch Changes

- Updated dependencies
  [[`d61a70b8`](https://github.com/getflip/swirl/commit/d61a70b8e174835277f038a26e737f582e663827)]:
  - @getflip/swirl-components@0.125.0

## 0.124.1

### Patch Changes

- [`87c174b9`](https://github.com/getflip/swirl/commit/87c174b907a15445c4151fb64b2e688acd07e923)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Prevent swirl-resource-list-item
  meda from shrinking

- Updated dependencies
  [[`87c174b9`](https://github.com/getflip/swirl/commit/87c174b907a15445c4151fb64b2e688acd07e923)]:
  - @getflip/swirl-components@0.124.1

## 0.124.0

### Minor Changes

- [`6b24541b`](https://github.com/getflip/swirl/commit/6b24541bcc42dd8c3cab8cd5e996c2834dae9605)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Implement focus handling for
  standalone swirl-action-list (outside swirl-popover)

### Patch Changes

- Updated dependencies
  [[`6b24541b`](https://github.com/getflip/swirl/commit/6b24541bcc42dd8c3cab8cd5e996c2834dae9605)]:
  - @getflip/swirl-components@0.124.0

## 0.123.0

### Minor Changes

- [`e85e9001`](https://github.com/getflip/swirl/commit/e85e90013df1c2417d47f6d881652c02344f0547)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Implement combobox pattern for
  swirl-resource-list when used with a controlling element

### Patch Changes

- Updated dependencies
  [[`e85e9001`](https://github.com/getflip/swirl/commit/e85e90013df1c2417d47f6d881652c02344f0547)]:
  - @getflip/swirl-components@0.123.0

## 0.122.2

### Patch Changes

- Updated dependencies []:
  - @getflip/swirl-components@0.122.2

## 0.122.1

### Patch Changes

- [`e593878f`](https://github.com/getflip/swirl/commit/e593878f511cd0256ac99f1cea3d1e10994435a4)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-stack styling when used
  as ul/ol

- Updated dependencies
  [[`e593878f`](https://github.com/getflip/swirl/commit/e593878f511cd0256ac99f1cea3d1e10994435a4)]:
  - @getflip/swirl-components@0.122.1

## 0.122.0

### Minor Changes

- [`9dfda910`](https://github.com/getflip/swirl/commit/9dfda9108b163754273a421c52307b07a21b1e2a)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "max-height" prop to
  swirl-box component

### Patch Changes

- Updated dependencies
  [[`9dfda910`](https://github.com/getflip/swirl/commit/9dfda9108b163754273a421c52307b07a21b1e2a)]:
  - @getflip/swirl-components@0.122.0

## 0.121.0

### Minor Changes

- [`e812fc4c`](https://github.com/getflip/swirl/commit/e812fc4c7765c6657d962a498beb781faedcf1fc)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "padding" prop to swirl-tab
  component

### Patch Changes

- Updated dependencies
  [[`e812fc4c`](https://github.com/getflip/swirl/commit/e812fc4c7765c6657d962a498beb781faedcf1fc)]:
  - @getflip/swirl-components@0.121.0

## 0.120.5

### Patch Changes

- [`bcb6459d`](https://github.com/getflip/swirl/commit/bcb6459d09a5e16ab6fe06bc0285307fe6de1019)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix minor style issues

- Updated dependencies
  [[`bcb6459d`](https://github.com/getflip/swirl/commit/bcb6459d09a5e16ab6fe06bc0285307fe6de1019)]:
  - @getflip/swirl-components@0.120.5

## 0.120.4

### Patch Changes

- [`f989faa2`](https://github.com/getflip/swirl/commit/f989faa2fae51f3f11e383890a4b1592aa2e9225)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Hide swirl-search icon from
  accessibility tree

- Updated dependencies
  [[`f989faa2`](https://github.com/getflip/swirl/commit/f989faa2fae51f3f11e383890a4b1592aa2e9225)]:
  - @getflip/swirl-components@0.120.4

## 0.120.3

### Patch Changes

- [`c252b192`](https://github.com/getflip/swirl/commit/c252b19243af1bc2b5134a02ae890b4fe8f03a93)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Prevent swirl-chip from
  overflowing its container

- Updated dependencies
  [[`c252b192`](https://github.com/getflip/swirl/commit/c252b19243af1bc2b5134a02ae890b4fe8f03a93)]:
  - @getflip/swirl-components@0.120.3

## 0.120.2

### Patch Changes

- [`56ff3af3`](https://github.com/getflip/swirl/commit/56ff3af383c768fb6bf12331982081442315daf5)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix focus handling of
  swirl-resource-list-item control

- Updated dependencies
  [[`56ff3af3`](https://github.com/getflip/swirl/commit/56ff3af383c768fb6bf12331982081442315daf5)]:
  - @getflip/swirl-components@0.120.2

## 0.120.1

### Patch Changes

- [`9372e264`](https://github.com/getflip/swirl/commit/9372e264bad24241d6c0ef127f89714b040fd44e)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Correctly disable contents of the
  inactive sidebar of swirl-shell-layout

- Updated dependencies
  [[`9372e264`](https://github.com/getflip/swirl/commit/9372e264bad24241d6c0ef127f89714b040fd44e)]:
  - @getflip/swirl-components@0.120.1

## 0.120.0

### Minor Changes

- [`bf7362a0`](https://github.com/getflip/swirl/commit/bf7362a0e9333ebd2ebcb70799d85aad8a4d6052)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "label" prop to
  swirl-image-grid

### Patch Changes

- Updated dependencies
  [[`bf7362a0`](https://github.com/getflip/swirl/commit/bf7362a0e9333ebd2ebcb70799d85aad8a4d6052)]:
  - @getflip/swirl-components@0.120.0

## 0.119.1

### Patch Changes

- [`daf9c186`](https://github.com/getflip/swirl/commit/daf9c1869003e3fd17aab689172377d107e2b766)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Prevent scroll lock issue of
  swirl-popover on mobile devices

- Updated dependencies
  [[`daf9c186`](https://github.com/getflip/swirl/commit/daf9c1869003e3fd17aab689172377d107e2b766)]:
  - @getflip/swirl-components@0.119.1

## 0.119.0

### Minor Changes

- [`6aa594bd`](https://github.com/getflip/swirl/commit/6aa594bd195ea6f90893fdabaa98ace51f3ba581)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add positioning props to
  swirl-box

### Patch Changes

- Updated dependencies
  [[`6aa594bd`](https://github.com/getflip/swirl/commit/6aa594bd195ea6f90893fdabaa98ace51f3ba581)]:
  - @getflip/swirl-components@0.119.0

## 0.118.5

### Patch Changes

- [`3ac24edd`](https://github.com/getflip/swirl/commit/3ac24edd05aa01050748fe41dc8b4f266c28ba56)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix an issue not hiding the
  sidebar of swirl-shell-layout correctly

- Updated dependencies
  [[`3ac24edd`](https://github.com/getflip/swirl/commit/3ac24edd05aa01050748fe41dc8b4f266c28ba56)]:
  - @getflip/swirl-components@0.118.5

## 0.118.4

### Patch Changes

- Updated dependencies []:
  - @getflip/swirl-components@0.118.4

## 0.118.3

### Patch Changes

- [`d4567b59`](https://github.com/getflip/swirl/commit/d4567b592ab80a65545b57ce351a812de7b01f16)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix an issue resulting in the
  swirl-popover-trigger not detecting its controlled popover state correctly
- Updated dependencies
  [[`d4567b59`](https://github.com/getflip/swirl/commit/d4567b592ab80a65545b57ce351a812de7b01f16)]:
  - @getflip/swirl-components@0.118.3

## 0.118.2

### Patch Changes

- [#483](https://github.com/getflip/swirl/pull/483)
  [`6c0affef`](https://github.com/getflip/swirl/commit/6c0affef835427fd76852dfa16b86d0b85a673a6)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Do not stop propagation for
  swirl-popover-trigger click events

- Updated dependencies
  [[`6c0affef`](https://github.com/getflip/swirl/commit/6c0affef835427fd76852dfa16b86d0b85a673a6)]:
  - @getflip/swirl-components@0.118.2

## 0.118.1

### Patch Changes

- Updated dependencies []:
  - @getflip/swirl-components@0.118.1

## 0.118.0

### Minor Changes

- [`041925f1`](https://github.com/getflip/swirl/commit/041925f1150bb564fdd69b60f5eaa20de5869757)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "description" prop to
  swirl-option-list-item

* [`e832d53d`](https://github.com/getflip/swirl/commit/e832d53dd4758141e531edf05e507fdedbb59cc0)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "custom-sidebar-header" slot
  to swirl-app-layout

### Patch Changes

- Updated dependencies
  [[`041925f1`](https://github.com/getflip/swirl/commit/041925f1150bb564fdd69b60f5eaa20de5869757),
  [`e832d53d`](https://github.com/getflip/swirl/commit/e832d53dd4758141e531edf05e507fdedbb59cc0)]:
  - @getflip/swirl-components@0.118.0

## 0.117.0

### Minor Changes

- [#467](https://github.com/getflip/swirl/pull/467)
  [`a1899d4e`](https://github.com/getflip/swirl/commit/a1899d4ecf6402a53a3a91e2e97c24f20b27ff8c)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "DockLeft" icon component

* [#467](https://github.com/getflip/swirl/pull/467)
  [`a1899d4e`](https://github.com/getflip/swirl/commit/a1899d4ecf6402a53a3a91e2e97c24f20b27ff8c)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Implement new swirl-shell-layout

### Patch Changes

- Updated dependencies
  [[`a1899d4e`](https://github.com/getflip/swirl/commit/a1899d4ecf6402a53a3a91e2e97c24f20b27ff8c),
  [`a1899d4e`](https://github.com/getflip/swirl/commit/a1899d4ecf6402a53a3a91e2e97c24f20b27ff8c)]:
  - @getflip/swirl-components@0.117.0

## 0.116.0

### Minor Changes

- [`9bd62d26`](https://github.com/getflip/swirl/commit/9bd62d26ab47c33b1381bb64a6993a519fb42f59)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "modalOpen" and "modalClose"
  events to swril-pdf-reader

* [`6c51e73e`](https://github.com/getflip/swirl/commit/6c51e73e0ce6b9c24d21efebe034bf4d3d3c3c4c)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Allow configuration of the PDF.js
  worker js file path

### Patch Changes

- Updated dependencies
  [[`9bd62d26`](https://github.com/getflip/swirl/commit/9bd62d26ab47c33b1381bb64a6993a519fb42f59),
  [`6c51e73e`](https://github.com/getflip/swirl/commit/6c51e73e0ce6b9c24d21efebe034bf4d3d3c3c4c)]:
  - @getflip/swirl-components@0.116.0

## 0.115.0

### Minor Changes

- [`601957a1`](https://github.com/getflip/swirl/commit/601957a1cbdc500d17a0a0c4dc087bf4eaf56d40)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Adapt swirl-theme-provider for
  new v4 branding APIs

### Patch Changes

- Updated dependencies
  [[`601957a1`](https://github.com/getflip/swirl/commit/601957a1cbdc500d17a0a0c4dc087bf4eaf56d40)]:
  - @getflip/swirl-components@0.115.0

## 0.114.0

### Minor Changes

- [`f12a2a99`](https://github.com/getflip/swirl/commit/f12a2a99515ec43f1b62d36afa80ef685fcd09ce)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "height" prop to swirl-stack

### Patch Changes

- Updated dependencies
  [[`f12a2a99`](https://github.com/getflip/swirl/commit/f12a2a99515ec43f1b62d36afa80ef685fcd09ce)]:
  - @getflip/swirl-components@0.114.0

## 0.113.1

### Patch Changes

- [`7b309a4b`](https://github.com/getflip/swirl/commit/7b309a4b644b1a0ba96404cf441a06df7c65030a)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-resource-list-item
  button type

- Updated dependencies
  [[`7b309a4b`](https://github.com/getflip/swirl/commit/7b309a4b644b1a0ba96404cf441a06df7c65030a)]:
  - @getflip/swirl-components@0.113.1

## 0.113.0

### Minor Changes

- [`0304a9fa`](https://github.com/getflip/swirl/commit/0304a9fae317496318cba0c88af14e1b6d5dea70)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add support for contenteditable
  to swirl-form-control

### Patch Changes

- Updated dependencies
  [[`0304a9fa`](https://github.com/getflip/swirl/commit/0304a9fae317496318cba0c88af14e1b6d5dea70)]:
  - @getflip/swirl-components@0.113.0

## 0.112.1

### Patch Changes

- [`ad3cb092`](https://github.com/getflip/swirl/commit/ad3cb09289ff81e521f78a68ca3aeab11bf2beda)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Minor style tweak

- Updated dependencies
  [[`ad3cb092`](https://github.com/getflip/swirl/commit/ad3cb09289ff81e521f78a68ca3aeab11bf2beda)]:
  - @getflip/swirl-components@0.112.1

## 0.112.0

### Minor Changes

- [`f1e9654c`](https://github.com/getflip/swirl/commit/f1e9654c09404582d19f8e2730cf25183db05a4b)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "hideAppBar" prop to
  swirl-app-layout

### Patch Changes

- Updated dependencies
  [[`f1e9654c`](https://github.com/getflip/swirl/commit/f1e9654c09404582d19f8e2730cf25183db05a4b)]:
  - @getflip/swirl-components@0.112.0

## 0.111.1

### Patch Changes

- [#459](https://github.com/getflip/swirl/pull/459)
  [`6ba96480`](https://github.com/getflip/swirl/commit/6ba96480a865c9427b7d6170f5e421422d8d0e38)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix timezone issue of
  swirl-date-picker/swirl-date-input

- Updated dependencies
  [[`6ba96480`](https://github.com/getflip/swirl/commit/6ba96480a865c9427b7d6170f5e421422d8d0e38)]:
  - @getflip/swirl-components@0.111.1

## 0.111.0

### Minor Changes

- [`3a3165b5`](https://github.com/getflip/swirl/commit/3a3165b5302b9b3fe2f8123d7ef161cdc3f49772)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "icon" slot to swirl-button

* [`36583ddb`](https://github.com/getflip/swirl/commit/36583ddb8b19f0fb84cbe7678f7cb60c5c902d88)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "2xs" size to swirl-avatar

### Patch Changes

- Updated dependencies
  [[`3a3165b5`](https://github.com/getflip/swirl/commit/3a3165b5302b9b3fe2f8123d7ef161cdc3f49772),
  [`36583ddb`](https://github.com/getflip/swirl/commit/36583ddb8b19f0fb84cbe7678f7cb60c5c902d88)]:
  - @getflip/swirl-components@0.111.0

## 0.110.0

### Minor Changes

- [`dc953b36`](https://github.com/getflip/swirl/commit/dc953b36c0ec9110456c97fcb2004a4a316d6c96)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "hide-label" prop to
  swirl-switch

### Patch Changes

- Updated dependencies
  [[`dc953b36`](https://github.com/getflip/swirl/commit/dc953b36c0ec9110456c97fcb2004a4a316d6c96)]:
  - @getflip/swirl-components@0.110.0

## 0.109.1

### Patch Changes

- [`1a92500e`](https://github.com/getflip/swirl/commit/1a92500ed52a88ab37dda096aee854aa42883fe6)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-console-layout heading
  levels when no appName is set

- Updated dependencies
  [[`1a92500e`](https://github.com/getflip/swirl/commit/1a92500ed52a88ab37dda096aee854aa42883fe6)]:
  - @getflip/swirl-components@0.109.1

## 0.109.0

### Minor Changes

- [`16bb2f9e`](https://github.com/getflip/swirl/commit/16bb2f9e8fa1347635d13d6c891436b3e6f40307)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add swirl-aria-labelledby prop to
  swirl-car

### Patch Changes

- Updated dependencies
  [[`16bb2f9e`](https://github.com/getflip/swirl/commit/16bb2f9e8fa1347635d13d6c891436b3e6f40307)]:
  - @getflip/swirl-components@0.109.0

## 0.108.1

### Patch Changes

- [`6fdbca87`](https://github.com/getflip/swirl/commit/6fdbca87aef2e67007f152f2fb0d4bc6041eb547)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-tooltip positioning
  inside modals

- Updated dependencies
  [[`6fdbca87`](https://github.com/getflip/swirl/commit/6fdbca87aef2e67007f152f2fb0d4bc6041eb547)]:
  - @getflip/swirl-components@0.108.1

## 0.108.0

### Minor Changes

- [#450](https://github.com/getflip/swirl/pull/450)
  [`89726d7e`](https://github.com/getflip/swirl/commit/89726d7e2ae84f496799737ac518d634fcbeba1a)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "returnFocusToTrigger" prop
  to swirl-popover

### Patch Changes

- [`9da58803`](https://github.com/getflip/swirl/commit/9da58803572ad79b55186c5cb5d0b481f86e74ca)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Remove debug output

* [#451](https://github.com/getflip/swirl/pull/451)
  [`8d4ce24e`](https://github.com/getflip/swirl/commit/8d4ce24ea2e89cc77265a5a3f8fc1416a88a11bc)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Replace JS text balancing of
  swirl-heading with native css text wrap

* Updated dependencies
  [[`9da58803`](https://github.com/getflip/swirl/commit/9da58803572ad79b55186c5cb5d0b481f86e74ca),
  [`89726d7e`](https://github.com/getflip/swirl/commit/89726d7e2ae84f496799737ac518d634fcbeba1a),
  [`8d4ce24e`](https://github.com/getflip/swirl/commit/8d4ce24ea2e89cc77265a5a3f8fc1416a88a11bc)]:
  - @getflip/swirl-components@0.108.0

## 0.107.0

### Minor Changes

- [#447](https://github.com/getflip/swirl/pull/447)
  [`3fd861f6`](https://github.com/getflip/swirl/commit/3fd861f6c1869839281e91543d9528815c584c20)
  Thanks [@webspaceadam](https://github.com/webspaceadam)! - Fixed losing focus
  in `swirl-popover` in WKWebView.

### Patch Changes

- Updated dependencies
  [[`3fd861f6`](https://github.com/getflip/swirl/commit/3fd861f6c1869839281e91543d9528815c584c20)]:
  - @getflip/swirl-components@0.107.0

## 0.106.0

### Minor Changes

- [#444](https://github.com/getflip/swirl/pull/444)
  [`a8548166`](https://github.com/getflip/swirl/commit/a85481661ed894fee70478cf64f0af46e4302bb1)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add optional tooltip to
  swirl-description-list-item

### Patch Changes

- Updated dependencies
  [[`a8548166`](https://github.com/getflip/swirl/commit/a85481661ed894fee70478cf64f0af46e4302bb1)]:
  - @getflip/swirl-components@0.106.0

## 0.105.1

### Patch Changes

- [`571fae98`](https://github.com/getflip/swirl/commit/571fae9848df0732e52bac3f78ed8de45b2c8d92)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix display of dynamically added
  custom app bar back button

- Updated dependencies
  [[`571fae98`](https://github.com/getflip/swirl/commit/571fae9848df0732e52bac3f78ed8de45b2c8d92)]:
  - @getflip/swirl-components@0.105.1

## 0.105.0

### Minor Changes

- [`a26c4758`](https://github.com/getflip/swirl/commit/a26c4758de54cece2dc984fd16cd961169d21671)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "custom-app-bar-back-button"
  slot to swirl-app-layout

### Patch Changes

- Updated dependencies
  [[`a26c4758`](https://github.com/getflip/swirl/commit/a26c4758de54cece2dc984fd16cd961169d21671)]:
  - @getflip/swirl-components@0.105.0

## 0.104.2

### Patch Changes

- [`f1375c45`](https://github.com/getflip/swirl/commit/f1375c45dce1d6263fb72e0354290fd1988ef154)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-emoji asset paths

- Updated dependencies
  [[`f1375c45`](https://github.com/getflip/swirl/commit/f1375c45dce1d6263fb72e0354290fd1988ef154)]:
  - @getflip/swirl-components@0.104.2

## 0.104.1

### Patch Changes

- [`87d04c01`](https://github.com/getflip/swirl/commit/87d04c01cf78eb584d8a5c012504594e4d0bf168)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Make swirl-inline-error message
  respect line breaks

- Updated dependencies
  [[`87d04c01`](https://github.com/getflip/swirl/commit/87d04c01cf78eb584d8a5c012504594e4d0bf168)]:
  - @getflip/swirl-components@0.104.1

## 0.104.0

### Minor Changes

- [`fc722d3e`](https://github.com/getflip/swirl/commit/fc722d3e33b3f34289581eaef29cd890889d60e7)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "discover" icon

### Patch Changes

- Updated dependencies
  [[`fc722d3e`](https://github.com/getflip/swirl/commit/fc722d3e33b3f34289581eaef29cd890889d60e7)]:
  - @getflip/swirl-components@0.104.0

## 0.103.1

### Patch Changes

- [`7f895c41`](https://github.com/getflip/swirl/commit/7f895c41b59010bc3b299158223daebd2be334b9)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Correctly hide custom header of
  swirl-modal if empty

- Updated dependencies
  [[`7f895c41`](https://github.com/getflip/swirl/commit/7f895c41b59010bc3b299158223daebd2be334b9)]:
  - @getflip/swirl-components@0.103.1

## 0.103.0

### Minor Changes

- [`e3848897`](https://github.com/getflip/swirl/commit/e384889772c7ebe3dd054cf426e93d10a50ab682)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "tools" slot to
  swirl-description-list-item

### Patch Changes

- Updated dependencies
  [[`e3848897`](https://github.com/getflip/swirl/commit/e384889772c7ebe3dd054cf426e93d10a50ab682)]:
  - @getflip/swirl-components@0.103.0

## 0.102.1

### Patch Changes

- [`0e2aa150`](https://github.com/getflip/swirl/commit/0e2aa150c6cec823b4b50fdc7255281c430e4c6d)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-modal header padding

- Updated dependencies
  [[`0e2aa150`](https://github.com/getflip/swirl/commit/0e2aa150c6cec823b4b50fdc7255281c430e4c6d)]:
  - @getflip/swirl-components@0.102.1

## 0.102.0

### Minor Changes

- [`138bf768`](https://github.com/getflip/swirl/commit/138bf768a14aecaf342f91588166b28f9300b693)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "text-align" and
  "swirl-aria-current" prop to swirl-button

* [`f6069b63`](https://github.com/getflip/swirl/commit/f6069b63e401bdbdc73c0d07d2352c879e378bac)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Allow to control swirl-box
  borders separately

### Patch Changes

- Updated dependencies
  [[`138bf768`](https://github.com/getflip/swirl/commit/138bf768a14aecaf342f91588166b28f9300b693),
  [`f6069b63`](https://github.com/getflip/swirl/commit/f6069b63e401bdbdc73c0d07d2352c879e378bac)]:
  - @getflip/swirl-components@0.102.0

## 0.101.6

### Patch Changes

- [`016b09da`](https://github.com/getflip/swirl/commit/016b09da53b88c25e5cbf59772c5d93da0047360)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Tweak swirl-app-layout styles

- Updated dependencies
  [[`016b09da`](https://github.com/getflip/swirl/commit/016b09da53b88c25e5cbf59772c5d93da0047360)]:
  - @getflip/swirl-components@0.101.6

## 0.101.5

### Patch Changes

- [`be883790`](https://github.com/getflip/swirl/commit/be883790ceb3f24ff5f7aa6136b27156602bcb87)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-app-layout padding

- Updated dependencies
  [[`be883790`](https://github.com/getflip/swirl/commit/be883790ceb3f24ff5f7aa6136b27156602bcb87)]:
  - @getflip/swirl-components@0.101.5

## 0.101.4

### Patch Changes

- [`cdb91035`](https://github.com/getflip/swirl/commit/cdb91035869359fc210959f3f5e877baf789f1c2)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Tweak swirl-app-layout styling

- Updated dependencies
  [[`cdb91035`](https://github.com/getflip/swirl/commit/cdb91035869359fc210959f3f5e877baf789f1c2)]:
  - @getflip/swirl-components@0.101.4

## 0.101.3

### Patch Changes

- [`90a76301`](https://github.com/getflip/swirl/commit/90a763013c9f3b923a4e77b9ac7553d89e0dbd7b)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-accordion-item toggle
  color when used inside swirl-modal

- Updated dependencies
  [[`90a76301`](https://github.com/getflip/swirl/commit/90a763013c9f3b923a4e77b9ac7553d89e0dbd7b)]:
  - @getflip/swirl-components@0.101.3

## 0.101.2

### Patch Changes

- [`3b57dde1`](https://github.com/getflip/swirl/commit/3b57dde1ab0ef60ecb59c320c996b3506b29b811)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-card background color
  when used inside swirl-modal

- Updated dependencies
  [[`3b57dde1`](https://github.com/getflip/swirl/commit/3b57dde1ab0ef60ecb59c320c996b3506b29b811)]:
  - @getflip/swirl-components@0.101.2

## 0.101.1

### Patch Changes

- [`8353578d`](https://github.com/getflip/swirl/commit/8353578dd81650addea2bf0b1b79f62e42c51cf9)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix a focus trap issue of
  swirl-modal

- Updated dependencies
  [[`8353578d`](https://github.com/getflip/swirl/commit/8353578dd81650addea2bf0b1b79f62e42c51cf9)]:
  - @getflip/swirl-components@0.101.1

## 0.101.0

### Minor Changes

- [#415](https://github.com/getflip/swirl/pull/415)
  [`82761f4d`](https://github.com/getflip/swirl/commit/82761f4d25e20ab1c9228a2ec2a842169d783da3)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "tool" slot and
  "tool-position" prop to swirl-avatar; deprecate "badge" and "badge-position"
  props"

### Patch Changes

- Updated dependencies
  [[`82761f4d`](https://github.com/getflip/swirl/commit/82761f4d25e20ab1c9228a2ec2a842169d783da3)]:
  - @getflip/swirl-components@0.101.0

## 0.100.3

### Patch Changes

- [`e1078098`](https://github.com/getflip/swirl/commit/e1078098905830c3ed6577f969593e2484af78e3)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix a swirl-accordion border
  issue

- Updated dependencies
  [[`e1078098`](https://github.com/getflip/swirl/commit/e1078098905830c3ed6577f969593e2484af78e3)]:
  - @getflip/swirl-components@0.100.3

## 0.100.2

### Patch Changes

- [`e152417b`](https://github.com/getflip/swirl/commit/e152417bb4ff440a0cc515a4dc7eaae89e43baf6)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-accordion-item border
  display

- Updated dependencies
  [[`e152417b`](https://github.com/getflip/swirl/commit/e152417bb4ff440a0cc515a4dc7eaae89e43baf6)]:
  - @getflip/swirl-components@0.100.2

## 0.100.1

### Patch Changes

- [`852d9b2e`](https://github.com/getflip/swirl/commit/852d9b2e1008c662f690d6e42107e4e62c51b303)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-resource-list drag&drop

- Updated dependencies
  [[`852d9b2e`](https://github.com/getflip/swirl/commit/852d9b2e1008c662f690d6e42107e4e62c51b303)]:
  - @getflip/swirl-components@0.100.1

## 0.100.0

### Minor Changes

- [#407](https://github.com/getflip/swirl/pull/407)
  [`8b84ef94`](https://github.com/getflip/swirl/commit/8b84ef94ac94701bc93dcff97b79a32773175608)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add color picker to
  swirl-color-input

* [`86bc87e7`](https://github.com/getflip/swirl/commit/86bc87e77569829d0ec84540a7ffa47e278d51d7)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "expandedItemChange" event to
  swirl-accordion

### Patch Changes

- Updated dependencies
  [[`8b84ef94`](https://github.com/getflip/swirl/commit/8b84ef94ac94701bc93dcff97b79a32773175608),
  [`86bc87e7`](https://github.com/getflip/swirl/commit/86bc87e77569829d0ec84540a7ffa47e278d51d7)]:
  - @getflip/swirl-components@0.100.0

## 0.99.0

### Minor Changes

- [`4e297efa`](https://github.com/getflip/swirl/commit/4e297efa331f4bca7c359c6ed65077712e0d04e3)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "expandItem" and
  "collapseItem" methods to swirl-accordion

### Patch Changes

- Updated dependencies
  [[`4e297efa`](https://github.com/getflip/swirl/commit/4e297efa331f4bca7c359c6ed65077712e0d04e3)]:
  - @getflip/swirl-components@0.99.0

## 0.98.1

### Patch Changes

- [`4837a480`](https://github.com/getflip/swirl/commit/4837a480e7f7a313a483c8c536c50d7d637a0b57)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix incorrect swirl-file-uploader
  label id

- Updated dependencies
  [[`4837a480`](https://github.com/getflip/swirl/commit/4837a480e7f7a313a483c8c536c50d7d637a0b57)]:
  - @getflip/swirl-components@0.98.1

## 0.98.0

### Minor Changes

- [#402](https://github.com/getflip/swirl/pull/402)
  [`074c3d0f`](https://github.com/getflip/swirl/commit/074c3d0f86449320b21d09264d81de6f07d22d5d)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add swirl-color-input component

* [#401](https://github.com/getflip/swirl/pull/401)
  [`4d803670`](https://github.com/getflip/swirl/commit/4d8036700263890a874b51647c46aef79d9721c9)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add swirl-accordion and
  swirl-accordion-item components

### Patch Changes

- Updated dependencies
  [[`074c3d0f`](https://github.com/getflip/swirl/commit/074c3d0f86449320b21d09264d81de6f07d22d5d),
  [`4d803670`](https://github.com/getflip/swirl/commit/4d8036700263890a874b51647c46aef79d9721c9)]:
  - @getflip/swirl-components@0.98.0

## 0.97.1

### Patch Changes

- [`bd30ffd1`](https://github.com/getflip/swirl/commit/bd30ffd11aa2f6bb13d2666d8ab5ffa9cc943c4a)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix issue of swirl-modal content
  height

- Updated dependencies
  [[`bd30ffd1`](https://github.com/getflip/swirl/commit/bd30ffd11aa2f6bb13d2666d8ab5ffa9cc943c4a)]:
  - @getflip/swirl-components@0.97.1

## 0.97.0

### Minor Changes

- [`7bbdbf09`](https://github.com/getflip/swirl/commit/7bbdbf091abaac4c99a80c54bdfb7547a66dc5c6)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add props controlling the
  swirl-file-uploader button

### Patch Changes

- Updated dependencies
  [[`7bbdbf09`](https://github.com/getflip/swirl/commit/7bbdbf091abaac4c99a80c54bdfb7547a66dc5c6)]:
  - @getflip/swirl-components@0.97.0

## 0.96.2

### Patch Changes

- [`64804527`](https://github.com/getflip/swirl/commit/648045276083af5bee31550811773cbf9d034712)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-select search spinner
  positioning

- Updated dependencies
  [[`64804527`](https://github.com/getflip/swirl/commit/648045276083af5bee31550811773cbf9d034712)]:
  - @getflip/swirl-components@0.96.2

## 0.96.1

### Patch Changes

- [`06c65a47`](https://github.com/getflip/swirl/commit/06c65a47ee9ad2ae72b6da9d8d88d2de50114829)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix update issue caused by
  dynamically rendered swirl-option-list items

- Updated dependencies
  [[`06c65a47`](https://github.com/getflip/swirl/commit/06c65a47ee9ad2ae72b6da9d8d88d2de50114829)]:
  - @getflip/swirl-components@0.96.1

## 0.96.0

### Minor Changes

- [#394](https://github.com/getflip/swirl/pull/394)
  [`92ebda07`](https://github.com/getflip/swirl/commit/92ebda07f1e656ad1a0b2f69411ab87cd939b7c9)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add optional search input to
  swirl-select

### Patch Changes

- Updated dependencies
  [[`92ebda07`](https://github.com/getflip/swirl/commit/92ebda07f1e656ad1a0b2f69411ab87cd939b7c9)]:
  - @getflip/swirl-components@0.96.0

## 0.95.2

### Patch Changes

- [#392](https://github.com/getflip/swirl/pull/392)
  [`c10e8bff`](https://github.com/getflip/swirl/commit/c10e8bffd3cce7dc906d39df77c94bc9d91421b8)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Clear swirl-autocomplete search
  after item was selected in multi select variant

* [#391](https://github.com/getflip/swirl/pull/391)
  [`880b45cb`](https://github.com/getflip/swirl/commit/880b45cbc8bdc1461c5dec3b57898a0d19853e39)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix various issue with component
  keyboard controls

* Updated dependencies
  [[`c10e8bff`](https://github.com/getflip/swirl/commit/c10e8bffd3cce7dc906d39df77c94bc9d91421b8),
  [`880b45cb`](https://github.com/getflip/swirl/commit/880b45cbc8bdc1461c5dec3b57898a0d19853e39)]:
  - @getflip/swirl-components@0.95.2

## 0.95.1

### Patch Changes

- [`9b63e4f4`](https://github.com/getflip/swirl/commit/9b63e4f40e25e6d8329ef3c1022c8ede2661c1a7)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Prevent primary modal content
  from displacing secondary content

- Updated dependencies
  [[`9b63e4f4`](https://github.com/getflip/swirl/commit/9b63e4f40e25e6d8329ef3c1022c8ede2661c1a7)]:
  - @getflip/swirl-components@0.95.1

## 0.95.0

### Minor Changes

- [#388](https://github.com/getflip/swirl/pull/388)
  [`9f7f3e83`](https://github.com/getflip/swirl/commit/9f7f3e83dcb20904cc422bbe6b742de6dc72a11e)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Tweak swirl-switch styling;
  remove size prop

* [`af6c1409`](https://github.com/getflip/swirl/commit/af6c1409e95e5d21312651d50babc42ec7dc3d13)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "height" prop to swirl-modal

- [#387](https://github.com/getflip/swirl/pull/387)
  [`a6826827`](https://github.com/getflip/swirl/commit/a68268275d0d56d4ba7c7dbb2778b9f841c5b21b)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Tweak swirl-dialog styling

### Patch Changes

- Updated dependencies
  [[`9f7f3e83`](https://github.com/getflip/swirl/commit/9f7f3e83dcb20904cc422bbe6b742de6dc72a11e),
  [`af6c1409`](https://github.com/getflip/swirl/commit/af6c1409e95e5d21312651d50babc42ec7dc3d13),
  [`a6826827`](https://github.com/getflip/swirl/commit/a68268275d0d56d4ba7c7dbb2778b9f841c5b21b)]:
  - @getflip/swirl-components@0.95.0

## 0.94.1

### Patch Changes

- [`4b29fde8`](https://github.com/getflip/swirl/commit/4b29fde8ef5daab13c6be149b98bb78cb096eb26)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix value update issue of
  swirl-text-input

- Updated dependencies
  [[`4b29fde8`](https://github.com/getflip/swirl/commit/4b29fde8ef5daab13c6be149b98bb78cb096eb26)]:
  - @getflip/swirl-components@0.94.1

## 0.94.0

### Minor Changes

- [`c74db482`](https://github.com/getflip/swirl/commit/c74db48246bf8ec9754f89eef6880fdbb8b80b82)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Align versions with
  swirl-components package

## 0.93.0

### Minor Changes

- [`c5405a64`](https://github.com/getflip/swirl/commit/c5405a6422a6d78f031936b3484791d656940ee3)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Align version numbers with
  swirl-components package

## 0.92.1

### Patch Changes

- [`4846aa42`](https://github.com/getflip/swirl/commit/4846aa42ca1f217889ac41e81ee8d69df1ae439a)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix value update issue of
  swirl-form-control

- Updated dependencies
  [[`4846aa42`](https://github.com/getflip/swirl/commit/4846aa42ca1f217889ac41e81ee8d69df1ae439a),
  [`12b83d54`](https://github.com/getflip/swirl/commit/12b83d54b591c7748a9c27018e8946df16303e59)]:
  - @getflip/swirl-components@0.94.0

## 0.92.0

### Minor Changes

- [`2d91a2b0`](https://github.com/getflip/swirl/commit/2d91a2b018d9414abb9e2e292c59ecb68640aa7d)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "truncate-direction" prop to
  swirl-text

### Patch Changes

- Updated dependencies
  [[`2d91a2b0`](https://github.com/getflip/swirl/commit/2d91a2b018d9414abb9e2e292c59ecb68640aa7d)]:
  - @getflip/swirl-components@0.93.0

## 0.91.2

### Patch Changes

- [`bb0ea755`](https://github.com/getflip/swirl/commit/bb0ea7551a42b56cb6d64ae9bedb1837ca4122ad)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Tweak swirl-empty-state styling

- Updated dependencies
  [[`bb0ea755`](https://github.com/getflip/swirl/commit/bb0ea7551a42b56cb6d64ae9bedb1837ca4122ad)]:
  - @getflip/swirl-components@0.92.2

## 0.91.1

### Patch Changes

- [`a7097ddd`](https://github.com/getflip/swirl/commit/a7097ddda6fabd4a8030c1dca15fe786898075c9)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Minor style adjustments

- Updated dependencies
  [[`a7097ddd`](https://github.com/getflip/swirl/commit/a7097ddda6fabd4a8030c1dca15fe786898075c9)]:
  - @getflip/swirl-components@0.92.1

## 0.91.0

### Minor Changes

- [`979a8b0a`](https://github.com/getflip/swirl/commit/979a8b0ad0338845fd0b5a8d178142c8f959a727)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "overflow" prop to swirl-card

### Patch Changes

- Updated dependencies
  [[`979a8b0a`](https://github.com/getflip/swirl/commit/979a8b0ad0338845fd0b5a8d178142c8f959a727)]:
  - @getflip/swirl-components@0.92.0

## 0.90.0

### Minor Changes

- [`22dae240`](https://github.com/getflip/swirl/commit/22dae2406d2c1e20794df917935d9eadcdb63e55)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "secondary-content" slot to
  swirl-modal

* [`51d05d9c`](https://github.com/getflip/swirl/commit/51d05d9cb0476b012d62bc7717ab3acac234274d)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "default-subdued" intent to
  swirl-card

### Patch Changes

- Updated dependencies
  [[`22dae240`](https://github.com/getflip/swirl/commit/22dae2406d2c1e20794df917935d9eadcdb63e55),
  [`51d05d9c`](https://github.com/getflip/swirl/commit/51d05d9cb0476b012d62bc7717ab3acac234274d)]:
  - @getflip/swirl-components@0.91.0

## 0.89.0

### Minor Changes

- [#375](https://github.com/getflip/swirl/pull/375)
  [`5586652b`](https://github.com/getflip/swirl/commit/5586652bec2315b8182fdd13f6670890ebeffc7c)
  Thanks [@webspaceadam](https://github.com/webspaceadam)! - Add SwirlToolbar
  component

### Patch Changes

- Updated dependencies
  [[`5586652b`](https://github.com/getflip/swirl/commit/5586652bec2315b8182fdd13f6670890ebeffc7c)]:
  - @getflip/swirl-components@0.90.0

## 0.88.0

### Minor Changes

- [#371](https://github.com/getflip/swirl/pull/371)
  [`fec62233`](https://github.com/getflip/swirl/commit/fec6223355a6f6b0b63ea1400c579e42691da204)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "card" variant to
  swirl-checkbox and swirl-radio

* [#374](https://github.com/getflip/swirl/pull/374)
  [`75b7ba4a`](https://github.com/getflip/swirl/commit/75b7ba4a8fac2b4055e2d21e6600bd1333c5130b)
  Thanks [@webspaceadam](https://github.com/webspaceadam)! - Add "maxWidth" prop
  to swirl-description-list-item

- [#374](https://github.com/getflip/swirl/pull/374)
  [`75b7ba4a`](https://github.com/getflip/swirl/commit/75b7ba4a8fac2b4055e2d21e6600bd1333c5130b)
  Thanks [@webspaceadam](https://github.com/webspaceadam)! - Add prop "pressed"
  to swirl-chip

### Patch Changes

- Updated dependencies
  [[`fec62233`](https://github.com/getflip/swirl/commit/fec6223355a6f6b0b63ea1400c579e42691da204),
  [`75b7ba4a`](https://github.com/getflip/swirl/commit/75b7ba4a8fac2b4055e2d21e6600bd1333c5130b),
  [`75b7ba4a`](https://github.com/getflip/swirl/commit/75b7ba4a8fac2b4055e2d21e6600bd1333c5130b)]:
  - @getflip/swirl-components@0.89.0

## 0.87.1

### Patch Changes

- [`5913c292`](https://github.com/getflip/swirl/commit/5913c292b9aabc83deec546c0c9e4cd79d169b6e)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-description-list
  semantics

- Updated dependencies
  [[`5913c292`](https://github.com/getflip/swirl/commit/5913c292b9aabc83deec546c0c9e4cd79d169b6e)]:
  - @getflip/swirl-components@0.88.1

## 0.87.0

### Minor Changes

- [#367](https://github.com/getflip/swirl/pull/367)
  [`8e577bec`](https://github.com/getflip/swirl/commit/8e577bec507cbf60b8a317d8778751403ad85693)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "pressed" prop to
  swirl-button to enable toggle buttons

* [#369](https://github.com/getflip/swirl/pull/369)
  [`5fc6c92a`](https://github.com/getflip/swirl/commit/5fc6c92aa46393a172de11fa693e46c7a55f1446)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add prefix slot to
  swirl-form-control

### Patch Changes

- [`f1fae3bb`](https://github.com/getflip/swirl/commit/f1fae3bb6c1193bed0e56cf41a4e76dda934c9f9)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-resource-list IDs

- Updated dependencies
  [[`f1fae3bb`](https://github.com/getflip/swirl/commit/f1fae3bb6c1193bed0e56cf41a4e76dda934c9f9),
  [`8e577bec`](https://github.com/getflip/swirl/commit/8e577bec507cbf60b8a317d8778751403ad85693),
  [`5fc6c92a`](https://github.com/getflip/swirl/commit/5fc6c92aa46393a172de11fa693e46c7a55f1446)]:
  - @getflip/swirl-components@0.88.0

## 0.86.5

### Patch Changes

- [`f8ed5afd`](https://github.com/getflip/swirl/commit/f8ed5afd1eff954bbc3fc68ae9bd3c9f00b58bfc)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Let swirl-text-input use full
  width when used without a suffix

- Updated dependencies
  [[`f8ed5afd`](https://github.com/getflip/swirl/commit/f8ed5afd1eff954bbc3fc68ae9bd3c9f00b58bfc)]:
  - @getflip/swirl-components@0.87.5

## 0.86.4

### Patch Changes

- [`83bb0b97`](https://github.com/getflip/swirl/commit/83bb0b9748ea84ed7b6635da936bfe75d5f161e5)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix an issue closing the
  swirl-autocomplete suggestions

- Updated dependencies
  [[`83bb0b97`](https://github.com/getflip/swirl/commit/83bb0b9748ea84ed7b6635da936bfe75d5f161e5)]:
  - @getflip/swirl-components@0.87.4

## 0.86.3

### Patch Changes

- [`1c6cb1d9`](https://github.com/getflip/swirl/commit/1c6cb1d91daf726142f1d445a7a3e755d01cd333)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swil-option-list focus and
  drag and drop issues

- Updated dependencies
  [[`1c6cb1d9`](https://github.com/getflip/swirl/commit/1c6cb1d91daf726142f1d445a7a3e755d01cd333)]:
  - @getflip/swirl-components@0.87.3

## 0.86.2

### Patch Changes

- [`c6032d45`](https://github.com/getflip/swirl/commit/c6032d45cda2e0ff7fcedf0537095e2a2fdd207b)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-button "form" prop

- Updated dependencies
  [[`c6032d45`](https://github.com/getflip/swirl/commit/c6032d45cda2e0ff7fcedf0537095e2a2fdd207b)]:
  - @getflip/swirl-components@0.87.2

## 0.86.1

### Patch Changes

- [`0356bfb5`](https://github.com/getflip/swirl/commit/0356bfb5211483880a0f2b83e0a0b5a6e068fd67)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Limit swirl-autocomplete listbox
  height

- Updated dependencies
  [[`0356bfb5`](https://github.com/getflip/swirl/commit/0356bfb5211483880a0f2b83e0a0b5a6e068fd67)]:
  - @getflip/swirl-components@0.87.1

## 0.86.0

### Minor Changes

- [#359](https://github.com/getflip/swirl/pull/359)
  [`67fa3772`](https://github.com/getflip/swirl/commit/67fa3772909b63701dbd0801feb15fe07eaacb85)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add multi select support to
  swirl-autocomplete

* [#359](https://github.com/getflip/swirl/pull/359)
  [`67fa3772`](https://github.com/getflip/swirl/commit/67fa3772909b63701dbd0801feb15fe07eaacb85)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Breaking: Change
  swirl-autocomplete value type to SwirlAutocompleteSuggestion or
  SwirlAutocompleteSuggestion[]

### Patch Changes

- [#359](https://github.com/getflip/swirl/pull/359)
  [`67fa3772`](https://github.com/getflip/swirl/commit/67fa3772909b63701dbd0801feb15fe07eaacb85)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-select keyboard
  controls

- Updated dependencies
  [[`67fa3772`](https://github.com/getflip/swirl/commit/67fa3772909b63701dbd0801feb15fe07eaacb85),
  [`67fa3772`](https://github.com/getflip/swirl/commit/67fa3772909b63701dbd0801feb15fe07eaacb85),
  [`67fa3772`](https://github.com/getflip/swirl/commit/67fa3772909b63701dbd0801feb15fe07eaacb85)]:
  - @getflip/swirl-components@0.87.0

## 0.85.0

### Minor Changes

- [#354](https://github.com/getflip/swirl/pull/354)
  [`f2f16f17`](https://github.com/getflip/swirl/commit/f2f16f17411b04e24f27a3af278ff1990cde2335)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Allow icons inside swirl-tab-bar
  tabs

* [#356](https://github.com/getflip/swirl/pull/356)
  [`c4d7775d`](https://github.com/getflip/swirl/commit/c4d7775dd6097d28c66f4d2f976967461fc8f387)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add swirl-emoji component(s)

- [#357](https://github.com/getflip/swirl/pull/357)
  [`d1da5f48`](https://github.com/getflip/swirl/commit/d1da5f48f9f2670273b0de3f6be8958091872afe)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "badges" slot to
  swirl-resource-list-item

### Patch Changes

- Updated dependencies
  [[`f2f16f17`](https://github.com/getflip/swirl/commit/f2f16f17411b04e24f27a3af278ff1990cde2335),
  [`c4d7775d`](https://github.com/getflip/swirl/commit/c4d7775dd6097d28c66f4d2f976967461fc8f387),
  [`d1da5f48`](https://github.com/getflip/swirl/commit/d1da5f48f9f2670273b0de3f6be8958091872afe)]:
  - @getflip/swirl-components@0.86.0

## 0.84.1

### Patch Changes

- [`bcc109e3`](https://github.com/getflip/swirl/commit/bcc109e331b3f2199d83dfb7d0fe97640894e39b)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Prevent swirl-tag text overflow

- Updated dependencies
  [[`bcc109e3`](https://github.com/getflip/swirl/commit/bcc109e331b3f2199d83dfb7d0fe97640894e39b)]:
  - @getflip/swirl-components@0.85.1

## 0.84.0

### Minor Changes

- [`de974d10`](https://github.com/getflip/swirl/commit/de974d1005c5edc7a0b39cd344e617e2236b6705)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "remove" event to
  swirl-thumbnail

### Patch Changes

- Updated dependencies
  [[`de974d10`](https://github.com/getflip/swirl/commit/de974d1005c5edc7a0b39cd344e617e2236b6705)]:
  - @getflip/swirl-components@0.85.0

## 0.83.1

### Patch Changes

- [`10f73f45`](https://github.com/getflip/swirl/commit/10f73f458dc3472770049613da649f9f116c48a9)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-tooltip positioning
  inside table cells

- Updated dependencies
  [[`10f73f45`](https://github.com/getflip/swirl/commit/10f73f458dc3472770049613da649f9f116c48a9)]:
  - @getflip/swirl-components@0.84.1

## 0.83.0

### Minor Changes

- [`8a987423`](https://github.com/getflip/swirl/commit/8a9874231ad7ecdf8531a6987372414b49071ba6)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "invalidInput" event to
  swirl-date-input

### Patch Changes

- [`219e6031`](https://github.com/getflip/swirl/commit/219e6031ff100229c4292609a79fefeaa2c270f4)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix an issue of
  swirl-form-control sometimes not loosing focus state correctly

- Updated dependencies
  [[`219e6031`](https://github.com/getflip/swirl/commit/219e6031ff100229c4292609a79fefeaa2c270f4),
  [`8a987423`](https://github.com/getflip/swirl/commit/8a9874231ad7ecdf8531a6987372414b49071ba6)]:
  - @getflip/swirl-components@0.84.0

## 0.82.0

### Minor Changes

- [`a06de82`](https://github.com/getflip/swirl/commit/a06de82565fea5ef94931b73d13783e919cc3985)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "hide-menu" prop to
  swirl-lightbox

### Patch Changes

- Updated dependencies
  [[`a06de82`](https://github.com/getflip/swirl/commit/a06de82565fea5ef94931b73d13783e919cc3985)]:
  - @getflip/swirl-components@0.83.0

## 0.81.0

### Minor Changes

- [`691509d`](https://github.com/getflip/swirl/commit/691509db9437542083a854a37fc7c4ec1868109b)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "closable" prop to
  swirl-modal

### Patch Changes

- Updated dependencies
  [[`827353e`](https://github.com/getflip/swirl/commit/827353ea1bd4c7b159be0d750bca3040f0b02b66),
  [`691509d`](https://github.com/getflip/swirl/commit/691509db9437542083a854a37fc7c4ec1868109b)]:
  - @getflip/swirl-components@0.82.0

## 0.80.4

### Patch Changes

- [`e57991b`](https://github.com/getflip/swirl/commit/e57991b7efa94b74761c4b26ac55b799e806bfbc)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix autofocus of input components

- Updated dependencies
  [[`e57991b`](https://github.com/getflip/swirl/commit/e57991b7efa94b74761c4b26ac55b799e806bfbc)]:
  - @getflip/swirl-components@0.81.4

## 0.80.3

### Patch Changes

- [`15a3833`](https://github.com/getflip/swirl/commit/15a383398782e66146e132749361ec9299a6835b)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-select height in
  multi-select mode

- Updated dependencies
  [[`15a3833`](https://github.com/getflip/swirl/commit/15a383398782e66146e132749361ec9299a6835b)]:
  - @getflip/swirl-components@0.81.3

## 0.80.2

### Patch Changes

- [`52551a2`](https://github.com/getflip/swirl/commit/52551a2702b4600f518cca15e4454a057bb165f6)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix an issue with overflowing
  text of swirl-description-list-item

- Updated dependencies
  [[`52551a2`](https://github.com/getflip/swirl/commit/52551a2702b4600f518cca15e4454a057bb165f6)]:
  - @getflip/swirl-components@0.81.2

## 0.80.1

### Patch Changes

- [`5a61147`](https://github.com/getflip/swirl/commit/5a611478ec5dd6dada267c940c157d10069cdb5d)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix a swirl-lightbox issue not
  displaying its slides

- Updated dependencies
  [[`5a61147`](https://github.com/getflip/swirl/commit/5a611478ec5dd6dada267c940c157d10069cdb5d)]:
  - @getflip/swirl-components@0.81.1

## 0.80.0

### Minor Changes

- [#340](https://github.com/getflip/swirl/pull/340)
  [`a1bf914`](https://github.com/getflip/swirl/commit/a1bf9147f008489a214c9dac8e3a65f6eb7d1fe3)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add max-height prop to
  swirl-modal

* [#338](https://github.com/getflip/swirl/pull/338)
  [`558bba0`](https://github.com/getflip/swirl/commit/558bba06f1109c6d5825bd12682d704ec3481540)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "size" prop to swirl-chip

- [#339](https://github.com/getflip/swirl/pull/339)
  [`b643ca2`](https://github.com/getflip/swirl/commit/b643ca25a8a6d690501c51894f83c88b455fc1e9)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add icons

* [#342](https://github.com/getflip/swirl/pull/342)
  [`5ee4d71`](https://github.com/getflip/swirl/commit/5ee4d71a138e58cf0bd78ce7e9d4451bb3be0bff)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add remove button, timestamp and
  size "xl" to swirl-thumbnail.

- [`84c9481`](https://github.com/getflip/swirl/commit/84c9481d4f0f79dabe8db4c6db2836f466d806e7)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add intent "strong" for ghost and
  plain swirl-button

* [#338](https://github.com/getflip/swirl/pull/338)
  [`558bba0`](https://github.com/getflip/swirl/commit/558bba06f1109c6d5825bd12682d704ec3481540)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "progress" and "icon-color"
  props to swirl-chip

### Patch Changes

- Updated dependencies
  [[`a1bf914`](https://github.com/getflip/swirl/commit/a1bf9147f008489a214c9dac8e3a65f6eb7d1fe3),
  [`558bba0`](https://github.com/getflip/swirl/commit/558bba06f1109c6d5825bd12682d704ec3481540),
  [`b643ca2`](https://github.com/getflip/swirl/commit/b643ca25a8a6d690501c51894f83c88b455fc1e9),
  [`5ee4d71`](https://github.com/getflip/swirl/commit/5ee4d71a138e58cf0bd78ce7e9d4451bb3be0bff),
  [`84c9481`](https://github.com/getflip/swirl/commit/84c9481d4f0f79dabe8db4c6db2836f466d806e7),
  [`558bba0`](https://github.com/getflip/swirl/commit/558bba06f1109c6d5825bd12682d704ec3481540)]:
  - @getflip/swirl-components@0.81.0

## 0.79.0

### Minor Changes

- [`2e8b78d`](https://github.com/getflip/swirl/commit/2e8b78d4903765be4917f49ca72c794157888a3d)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Re-add "popover-id" prop to
  swirl-popover

### Patch Changes

- Updated dependencies
  [[`2e8b78d`](https://github.com/getflip/swirl/commit/2e8b78d4903765be4917f49ca72c794157888a3d)]:
  - @getflip/swirl-components@0.80.0

## 0.78.0

### Minor Changes

- [#335](https://github.com/getflip/swirl/pull/335)
  [`bb0117d`](https://github.com/getflip/swirl/commit/bb0117d6105736046997d4b84f4c7274835f5a3b)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Deprecate "menu-trigger" of
  swirl-resource-list-item and replace with a "control" slot.

* [#335](https://github.com/getflip/swirl/pull/335)
  [`bb0117d`](https://github.com/getflip/swirl/commit/bb0117d6105736046997d4b84f4c7274835f5a3b)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add swirl-popover-trigger
  component; deprecate "trigger" prop of swirl-popover

### Patch Changes

- Updated dependencies
  [[`bb0117d`](https://github.com/getflip/swirl/commit/bb0117d6105736046997d4b84f4c7274835f5a3b),
  [`bb0117d`](https://github.com/getflip/swirl/commit/bb0117d6105736046997d4b84f4c7274835f5a3b)]:
  - @getflip/swirl-components@0.79.0

## 0.77.1

### Patch Changes

- Updated dependencies []:
  - @getflip/swirl-components@0.78.1

## 0.77.0

### Minor Changes

- [`ecf808a0`](https://github.com/getflip/swirl/commit/ecf808a08aceeb3968a4e18c31a39a1ae2cba9fa)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "border-radius" prop and
  remove button to swirl-chip.

### Patch Changes

- Updated dependencies
  [[`ecf808a0`](https://github.com/getflip/swirl/commit/ecf808a08aceeb3968a4e18c31a39a1ae2cba9fa)]:
  - @getflip/swirl-components@0.78.0

## 0.76.0

### Minor Changes

- [#321](https://github.com/getflip/swirl/pull/321)
  [`8304483`](https://github.com/getflip/swirl/commit/83044839e5c6e6c82fe88e59725c3035e07ff3ad)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Update design tokens

### Patch Changes

- Updated dependencies
  [[`8304483`](https://github.com/getflip/swirl/commit/83044839e5c6e6c82fe88e59725c3035e07ff3ad)]:
  - @getflip/swirl-components@0.77.0

## 0.75.0

### Minor Changes

- [`63d76c9`](https://github.com/getflip/swirl/commit/63d76c9febe96e616727b16bbfb84a3a8ef3bf3c)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add icon prop to
  swirl-image-grid-item

### Patch Changes

- Updated dependencies
  [[`63d76c9`](https://github.com/getflip/swirl/commit/63d76c9febe96e616727b16bbfb84a3a8ef3bf3c)]:
  - @getflip/swirl-components@0.76.0

## 0.74.0

### Minor Changes

- [`9d8fba3`](https://github.com/getflip/swirl/commit/9d8fba3008f017a3d4cfc7fc4e49ff50e3c0bf53)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add neutral badge color

* [`2d21f72`](https://github.com/getflip/swirl/commit/2d21f723b1654a2ab27279d81de36f7b2ca83db8)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "header-tools" slot to
  SwirlModal

### Patch Changes

- Updated dependencies
  [[`9d8fba3`](https://github.com/getflip/swirl/commit/9d8fba3008f017a3d4cfc7fc4e49ff50e3c0bf53),
  [`2d21f72`](https://github.com/getflip/swirl/commit/2d21f723b1654a2ab27279d81de36f7b2ca83db8)]:
  - @getflip/swirl-components@0.75.0

## 0.73.2

### Patch Changes

- [`6d6db79`](https://github.com/getflip/swirl/commit/6d6db79d92640146c1f2960b5abf54b79b5400d1)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-avatar image stretch

- Updated dependencies
  [[`6d6db79`](https://github.com/getflip/swirl/commit/6d6db79d92640146c1f2960b5abf54b79b5400d1)]:
  - @getflip/swirl-components@0.74.2

## 0.73.1

### Patch Changes

- [`704fe68`](https://github.com/getflip/swirl/commit/704fe68a921d894db7c70f4dac408c9a5a7234d9)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-text-input text cursor

- Updated dependencies
  [[`704fe68`](https://github.com/getflip/swirl/commit/704fe68a921d894db7c70f4dac408c9a5a7234d9)]:
  - @getflip/swirl-components@0.74.1

## 0.73.0

### Minor Changes

- [`a403436`](https://github.com/getflip/swirl/commit/a4034367b80019d1e22c7bcf99d714f26c993802)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "allow-deselect" prop to
  swirl-select

### Patch Changes

- Updated dependencies
  [[`a403436`](https://github.com/getflip/swirl/commit/a4034367b80019d1e22c7bcf99d714f26c993802)]:
  - @getflip/swirl-components@0.74.0

## 0.72.0

### Minor Changes

- [`4c68c75`](https://github.com/getflip/swirl/commit/4c68c758360b0b1f2b5eeff47824333535bfdf76)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "label-weight" prop to
  SwirlCheckbox

### Patch Changes

- Updated dependencies
  [[`4c68c75`](https://github.com/getflip/swirl/commit/4c68c758360b0b1f2b5eeff47824333535bfdf76)]:
  - @getflip/swirl-components@0.73.0

## 0.71.0

### Minor Changes

- [`2d851fc`](https://github.com/getflip/swirl/commit/2d851fc8f293042a1bae105662aa1b0bd9569af9)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add swirl-image-grid component

### Patch Changes

- Updated dependencies
  [[`2d851fc`](https://github.com/getflip/swirl/commit/2d851fc8f293042a1bae105662aa1b0bd9569af9)]:
  - @getflip/swirl-components@0.72.0

## 0.70.4

### Patch Changes

- [`d13ae5e`](https://github.com/getflip/swirl/commit/d13ae5ec50f7a06a680c20d09696560f56de271f)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-resource-list-item
  checkbox color

- Updated dependencies
  [[`d13ae5e`](https://github.com/getflip/swirl/commit/d13ae5ec50f7a06a680c20d09696560f56de271f)]:
  - @getflip/swirl-components@0.71.4

## 0.70.3

### Patch Changes

- [`ea4fa03`](https://github.com/getflip/swirl/commit/ea4fa03afc76eb39be1bd31f02e57c04a239cb4e)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix a swirl-select issue

* [`784edbb`](https://github.com/getflip/swirl/commit/784edbba7e606811821ee2f5682eb4b21e41cea6)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Tweak swirl-table empty row
  styling

* Updated dependencies
  [[`ea4fa03`](https://github.com/getflip/swirl/commit/ea4fa03afc76eb39be1bd31f02e57c04a239cb4e),
  [`784edbb`](https://github.com/getflip/swirl/commit/784edbba7e606811821ee2f5682eb4b21e41cea6)]:
  - @getflip/swirl-components@0.71.3

## 0.70.2

### Patch Changes

- [`3a0203e`](https://github.com/getflip/swirl/commit/3a0203e83676a6655ceaf3d1cf8529ab03129d37)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-date-picker range input
  colors

- Updated dependencies
  [[`3a0203e`](https://github.com/getflip/swirl/commit/3a0203e83676a6655ceaf3d1cf8529ab03129d37)]:
  - @getflip/swirl-components@0.71.2

## 0.70.1

### Patch Changes

- [`994b5b3`](https://github.com/getflip/swirl/commit/994b5b3c930a1e4ffd962417fa425e4071315b21)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix active
  swirl-tree-navigation-item border color

* [`c683026`](https://github.com/getflip/swirl/commit/c683026792ae7cc3f5b04155b5f67749b26aa2c2)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-select menu positioning

- [`437b224`](https://github.com/getflip/swirl/commit/437b224d37b627b8b4b1af4cf6afebf8710a0c6a)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix disabled
  swirl-resource-list-item background color

- Updated dependencies
  [[`994b5b3`](https://github.com/getflip/swirl/commit/994b5b3c930a1e4ffd962417fa425e4071315b21),
  [`c683026`](https://github.com/getflip/swirl/commit/c683026792ae7cc3f5b04155b5f67749b26aa2c2),
  [`437b224`](https://github.com/getflip/swirl/commit/437b224d37b627b8b4b1af4cf6afebf8710a0c6a)]:
  - @getflip/swirl-components@0.71.1

## 0.70.0

### Minor Changes

- [`814bae6`](https://github.com/getflip/swirl/commit/814bae6f726fae7f34bbab1271bfffa36fbe6c1a)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "interactive" prop to
  swirl-resource-list-item

### Patch Changes

- [`3963f56`](https://github.com/getflip/swirl/commit/3963f56ca5ffc15dece989612f973bb3cfb82496)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-progress-indicator
  color

* [`a0761d9`](https://github.com/getflip/swirl/commit/a0761d9864a523318888aec1f1e5fb8f02f62d7e)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix disabled
  swirl-resource-list-item checkbox color

- [`98941a0`](https://github.com/getflip/swirl/commit/98941a0aab8244c203020ff1f84d9544770f242c)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix text and icon color of
  swirl-button with variant outline

* [`3415232`](https://github.com/getflip/swirl/commit/3415232a9a699f054633d93dbac6c591796f2c54)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-date-picker selected
  date color

* Updated dependencies
  [[`3963f56`](https://github.com/getflip/swirl/commit/3963f56ca5ffc15dece989612f973bb3cfb82496),
  [`a0761d9`](https://github.com/getflip/swirl/commit/a0761d9864a523318888aec1f1e5fb8f02f62d7e),
  [`98941a0`](https://github.com/getflip/swirl/commit/98941a0aab8244c203020ff1f84d9544770f242c),
  [`3415232`](https://github.com/getflip/swirl/commit/3415232a9a699f054633d93dbac6c591796f2c54),
  [`814bae6`](https://github.com/getflip/swirl/commit/814bae6f726fae7f34bbab1271bfffa36fbe6c1a)]:
  - @getflip/swirl-components@0.71.0

## 0.69.1

### Patch Changes

- [`25be7d3`](https://github.com/getflip/swirl/commit/25be7d310c813ea1393578a6db072091629eeb61)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-select tag spacing

- Updated dependencies
  [[`25be7d3`](https://github.com/getflip/swirl/commit/25be7d310c813ea1393578a6db072091629eeb61)]:
  - @getflip/swirl-components@0.70.1

## 0.69.0

### Minor Changes

- [`f1f501c`](https://github.com/getflip/swirl/commit/f1f501c858caa801880c03b76178315e333db850)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Display multi select values as
  tags

### Patch Changes

- Updated dependencies
  [[`f1f501c`](https://github.com/getflip/swirl/commit/f1f501c858caa801880c03b76178315e333db850)]:
  - @getflip/swirl-components@0.70.0

## 0.68.4

### Patch Changes

- [`f86447c`](https://github.com/getflip/swirl/commit/f86447ccec81ae28788173919908307d7127804e)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "trigger-container" prop to
  swirl-popover

- Updated dependencies
  [[`f86447c`](https://github.com/getflip/swirl/commit/f86447ccec81ae28788173919908307d7127804e)]:
  - @getflip/swirl-components@0.69.4

## 0.68.3

### Patch Changes

- [`2277e9f`](https://github.com/getflip/swirl/commit/2277e9f9c2311f464e5f41c2734416c97675b19a)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Improve swirl-modal close button
  positioning

- Updated dependencies
  [[`2277e9f`](https://github.com/getflip/swirl/commit/2277e9f9c2311f464e5f41c2734416c97675b19a)]:
  - @getflip/swirl-components@0.69.3

## 0.68.2

### Patch Changes

- Updated dependencies []:
  - @getflip/swirl-components@0.69.2

## 0.68.1

### Patch Changes

- [`7e525f0`](https://github.com/getflip/swirl/commit/7e525f0aa1ff210d0ac0ea771679ca6c01867930)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Allow HTML inside swirl-radio
  description

- Updated dependencies
  [[`7e525f0`](https://github.com/getflip/swirl/commit/7e525f0aa1ff210d0ac0ea771679ca6c01867930)]:
  - @getflip/swirl-components@0.69.1

## 0.68.0

### Minor Changes

- [#297](https://github.com/getflip/swirl/pull/297)
  [`d14251d`](https://github.com/getflip/swirl/commit/d14251dc1c599000333f99c135e67c9c9d729ad4)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add swirl-symbol component(s)

### Patch Changes

- Updated dependencies
  [[`d14251d`](https://github.com/getflip/swirl/commit/d14251dc1c599000333f99c135e67c9c9d729ad4)]:
  - @getflip/swirl-components@0.69.0

## 0.67.3

### Patch Changes

- [`d31d875`](https://github.com/getflip/swirl/commit/d31d8757874bd8325ca305743a9ad6ba57ba6fd9)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Let swirl-resource-list handle
  item updates correctly

- Updated dependencies
  [[`d31d875`](https://github.com/getflip/swirl/commit/d31d8757874bd8325ca305743a9ad6ba57ba6fd9)]:
  - @getflip/swirl-components@0.68.3

## 0.67.2

### Patch Changes

- [`562f56b`](https://github.com/getflip/swirl/commit/562f56bfe1b037cf5cd39d8a27dbc7ccc6d046d5)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix drag and drop events details
  of swirl-resource-list

* [`562f56b`](https://github.com/getflip/swirl/commit/562f56bfe1b037cf5cd39d8a27dbc7ccc6d046d5)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Do not force badge size for
  swirl-avatar

* Updated dependencies
  [[`562f56b`](https://github.com/getflip/swirl/commit/562f56bfe1b037cf5cd39d8a27dbc7ccc6d046d5),
  [`562f56b`](https://github.com/getflip/swirl/commit/562f56bfe1b037cf5cd39d8a27dbc7ccc6d046d5)]:
  - @getflip/swirl-components@0.68.2

## 0.67.1

### Patch Changes

- [`80c1be1`](https://github.com/getflip/swirl/commit/80c1be19a063f1e21480c0d430df03abbc95b89c)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix design token usage for
  components used inside swirl-modal and swirl-card components
- Updated dependencies
  [[`80c1be1`](https://github.com/getflip/swirl/commit/80c1be19a063f1e21480c0d430df03abbc95b89c)]:
  - @getflip/swirl-components@0.68.1

## 0.67.0

### Minor Changes

- [`dfa79c6`](https://github.com/getflip/swirl/commit/dfa79c6fe20087340f8e1cd0d86df8a807ea8974)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add drag&drop support for
  swirl-resource-list

### Patch Changes

- Updated dependencies
  [[`dfa79c6`](https://github.com/getflip/swirl/commit/dfa79c6fe20087340f8e1cd0d86df8a807ea8974)]:
  - @getflip/swirl-components@0.68.0

## 0.66.0

### Minor Changes

- [`4ba051d`](https://github.com/getflip/swirl/commit/4ba051dc96a6eee073d618e72a06f8796067f6d2)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "allowDeselect" prop to
  swirl-option-list

### Patch Changes

- Updated dependencies
  [[`4ba051d`](https://github.com/getflip/swirl/commit/4ba051dc96a6eee073d618e72a06f8796067f6d2)]:
  - @getflip/swirl-components@0.67.0

## 0.65.0

### Minor Changes

- [#290](https://github.com/getflip/swirl/pull/290)
  [`e13c50c`](https://github.com/getflip/swirl/commit/e13c50c49b989ad68fd5f47792a3c0eadbbb7437)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add swirl-time-input component

### Patch Changes

- Updated dependencies
  [[`e13c50c`](https://github.com/getflip/swirl/commit/e13c50c49b989ad68fd5f47792a3c0eadbbb7437)]:
  - @getflip/swirl-components@0.66.0

## 0.64.1

### Patch Changes

- [`1d07048`](https://github.com/getflip/swirl/commit/1d0704827b6b465696443b6f25e10785ff105f4d)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Adjust swirl-tab-bar styling when
  used inside the swirl-app-bar

- Updated dependencies
  [[`1d07048`](https://github.com/getflip/swirl/commit/1d0704827b6b465696443b6f25e10785ff105f4d)]:
  - @getflip/swirl-components@0.65.1

## 0.64.0

### Minor Changes

- [`6d09c57`](https://github.com/getflip/swirl/commit/6d09c575dcb6c8178076f613012ef97eb1e4e5f3)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "max-content-width" prop to
  swirl-console-layout

* [`e66eb32`](https://github.com/getflip/swirl/commit/e66eb32fa536cd7d1faf5d1e4b91d2d8e5e28802)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Improve support for bundlers

### Patch Changes

- Updated dependencies
  [[`6d09c57`](https://github.com/getflip/swirl/commit/6d09c575dcb6c8178076f613012ef97eb1e4e5f3),
  [`e66eb32`](https://github.com/getflip/swirl/commit/e66eb32fa536cd7d1faf5d1e4b91d2d8e5e28802)]:
  - @getflip/swirl-components@0.65.0

## 0.63.6

### Patch Changes

- [`4ac70a8`](https://github.com/getflip/swirl/commit/4ac70a87afd9c213bbd73f187a574c5f246e8146)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix issue preventing the
  swirl-resource-list-item checkbox to be clicked

- Updated dependencies
  [[`4ac70a8`](https://github.com/getflip/swirl/commit/4ac70a87afd9c213bbd73f187a574c5f246e8146)]:
  - @getflip/swirl-components@0.64.6

## 0.63.5

### Patch Changes

- [`399ff8c`](https://github.com/getflip/swirl/commit/399ff8c1b168b9f3430cb8864e44ee486feeef1d)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Allow to pass trigger DOM element
  to swirl-popover

- Updated dependencies
  [[`399ff8c`](https://github.com/getflip/swirl/commit/399ff8c1b168b9f3430cb8864e44ee486feeef1d)]:
  - @getflip/swirl-components@0.64.5

## 0.63.4

### Patch Changes

- [`9a6eca2`](https://github.com/getflip/swirl/commit/9a6eca22aabe2064e04c53ce17b8d91c0c297e41)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix issue causing swirl-popovers
  to close unexpectedly inside swirl-modals

- Updated dependencies
  [[`9a6eca2`](https://github.com/getflip/swirl/commit/9a6eca22aabe2064e04c53ce17b8d91c0c297e41)]:
  - @getflip/swirl-components@0.64.4

## 0.63.3

### Patch Changes

- Updated dependencies []:
  - @getflip/swirl-components@0.64.3

## 0.63.2

### Patch Changes

- [`7a4a883`](https://github.com/getflip/swirl/commit/7a4a883b8c22074a1c2122631adb89e291546ee0)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix duplicate "valueChange"
  events of swirl-radio-group

- Updated dependencies
  [[`7a4a883`](https://github.com/getflip/swirl/commit/7a4a883b8c22074a1c2122631adb89e291546ee0)]:
  - @getflip/swirl-components@0.64.2

## 0.63.1

### Patch Changes

- [`77a1d41`](https://github.com/getflip/swirl/commit/77a1d418fd1de1f4bd8709e348c4841dde6774f4)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-text-input height issue

- Updated dependencies
  [[`77a1d41`](https://github.com/getflip/swirl/commit/77a1d418fd1de1f4bd8709e348c4841dde6774f4)]:
  - @getflip/swirl-components@0.64.1

## 0.63.0

### Minor Changes

- [`aec1f7b`](https://github.com/getflip/swirl/commit/aec1f7b5956bd3de3c1c25ed49b37798864cecb4)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add swirl-menu component

### Patch Changes

- Updated dependencies
  [[`aec1f7b`](https://github.com/getflip/swirl/commit/aec1f7b5956bd3de3c1c25ed49b37798864cecb4)]:
  - @getflip/swirl-components@0.64.0

## 0.62.1

### Patch Changes

- [`0adf578`](https://github.com/getflip/swirl/commit/0adf5783d89184aca4c6cd2b1a3474512a508a8f)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix issue updating
  swirl-text-input values

- Updated dependencies
  [[`0adf578`](https://github.com/getflip/swirl/commit/0adf5783d89184aca4c6cd2b1a3474512a508a8f)]:
  - @getflip/swirl-components@0.63.1

## 0.62.0

### Minor Changes

- [`7d0b582`](https://github.com/getflip/swirl/commit/7d0b5829a231ac7077b38d8d5563ec059176c018)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add swirl-status-indicator
  component

### Patch Changes

- Updated dependencies
  [[`7d0b582`](https://github.com/getflip/swirl/commit/7d0b5829a231ac7077b38d8d5563ec059176c018)]:
  - @getflip/swirl-components@0.63.0

## 0.61.0

### Minor Changes

- [`a8545ec`](https://github.com/getflip/swirl/commit/a8545ece1904c924375aa11fdcc14b07177a0647)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "heading" slot to
  swirl-console-layout

### Patch Changes

- Updated dependencies
  [[`a8545ec`](https://github.com/getflip/swirl/commit/a8545ece1904c924375aa11fdcc14b07177a0647)]:
  - @getflip/swirl-components@0.62.0

## 0.60.0

### Minor Changes

- [`16d08d6`](https://github.com/getflip/swirl/commit/16d08d6ad354282499647a29fd0dc6f8a6ece924)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Allow more sizes for swirl-text

### Patch Changes

- Updated dependencies
  [[`16d08d6`](https://github.com/getflip/swirl/commit/16d08d6ad354282499647a29fd0dc6f8a6ece924)]:
  - @getflip/swirl-components@0.61.0

## 0.59.1

### Patch Changes

- [`aff98e4`](https://github.com/getflip/swirl/commit/aff98e4b7dac59d3c2ba3a2c41edc59e272bd473)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix "plain" swirl-button bounding
  box

- Updated dependencies
  [[`aff98e4`](https://github.com/getflip/swirl/commit/aff98e4b7dac59d3c2ba3a2c41edc59e272bd473)]:
  - @getflip/swirl-components@0.60.1

## 0.59.0

### Minor Changes

- [`1e50e54`](https://github.com/getflip/swirl/commit/1e50e541c01ee61d6287e8591d164c39120d680e)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "intent" prop to swirl-card
  component

* [`807b526`](https://github.com/getflip/swirl/commit/807b5269fca44374dab507d83adc1c8b38671a74)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add swirl-inline-status component

### Patch Changes

- Updated dependencies
  [[`1e50e54`](https://github.com/getflip/swirl/commit/1e50e541c01ee61d6287e8591d164c39120d680e),
  [`807b526`](https://github.com/getflip/swirl/commit/807b5269fca44374dab507d83adc1c8b38671a74)]:
  - @getflip/swirl-components@0.60.0

## 0.58.0

### Minor Changes

- [`ff58993`](https://github.com/getflip/swirl/commit/ff58993d4500513c710e1b7a2fe5214ad2dc7d2c)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add icons

### Patch Changes

- Updated dependencies
  [[`ff58993`](https://github.com/getflip/swirl/commit/ff58993d4500513c710e1b7a2fe5214ad2dc7d2c)]:
  - @getflip/swirl-components@0.59.0

## 0.57.2

### Patch Changes

- [`25d9a94`](https://github.com/getflip/swirl/commit/25d9a94fb4f14e1e5546d9b3ec08ab7df72fd128)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-table background colors

* [`37f71ee`](https://github.com/getflip/swirl/commit/37f71ee2aabfaf6de87236a7c11a5b24590a9d1a)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Tweak swirl-pagination number
  formatting

* Updated dependencies
  [[`25d9a94`](https://github.com/getflip/swirl/commit/25d9a94fb4f14e1e5546d9b3ec08ab7df72fd128),
  [`37f71ee`](https://github.com/getflip/swirl/commit/37f71ee2aabfaf6de87236a7c11a5b24590a9d1a)]:
  - @getflip/swirl-components@0.58.2

## 0.57.1

### Patch Changes

- [`81cef75`](https://github.com/getflip/swirl/commit/81cef751231e049164c66bc1a50e2d8bb3e65f1e)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Allow swirl-select to flip
  placement

- Updated dependencies
  [[`81cef75`](https://github.com/getflip/swirl/commit/81cef751231e049164c66bc1a50e2d8bb3e65f1e)]:
  - @getflip/swirl-components@0.58.1

## 0.57.0

### Minor Changes

- [`e18725a`](https://github.com/getflip/swirl/commit/e18725aef767cee182aaa77fa21e7c83062a281a)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Allow to hide app bar of
  swirl-console-layout

### Patch Changes

- Updated dependencies
  [[`e18725a`](https://github.com/getflip/swirl/commit/e18725aef767cee182aaa77fa21e7c83062a281a)]:
  - @getflip/swirl-components@0.58.0

## 0.56.1

### Patch Changes

- [`20ab655`](https://github.com/getflip/swirl/commit/20ab6557fc48032a1ec260c65360120f38fec535)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix display issue of swirl-modal
  with custom footer

- Updated dependencies
  [[`20ab655`](https://github.com/getflip/swirl/commit/20ab6557fc48032a1ec260c65360120f38fec535)]:
  - @getflip/swirl-components@0.57.1

## 0.56.0

### Minor Changes

- [`1bd9a2d`](https://github.com/getflip/swirl/commit/1bd9a2d2e7384482929e9ebff13418038be65d69)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "hide-label" prop to
  swirl-form-control

### Patch Changes

- [`1cb04a8`](https://github.com/getflip/swirl/commit/1cb04a84062c2961e317e9603bbfbcef83fedde6)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix issue caused by multiple
  swirl-select on a page

- Updated dependencies
  [[`1bd9a2d`](https://github.com/getflip/swirl/commit/1bd9a2d2e7384482929e9ebff13418038be65d69),
  [`1cb04a8`](https://github.com/getflip/swirl/commit/1cb04a84062c2961e317e9603bbfbcef83fedde6)]:
  - @getflip/swirl-components@0.57.0

## 0.55.0

### Minor Changes

- [`8f04ce7`](https://github.com/getflip/swirl/commit/8f04ce700d0fd136352510faa0dad2d7eecb5945)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "orientation" prop to
  swirl-separator

* [`e540b91`](https://github.com/getflip/swirl/commit/e540b91adbe1b0d872409b304c1897e056121391)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "color" prop to swirl-link

### Patch Changes

- Updated dependencies
  [[`8f04ce7`](https://github.com/getflip/swirl/commit/8f04ce700d0fd136352510faa0dad2d7eecb5945),
  [`e540b91`](https://github.com/getflip/swirl/commit/e540b91adbe1b0d872409b304c1897e056121391)]:
  - @getflip/swirl-components@0.56.0

## 0.54.0

### Minor Changes

- [#255](https://github.com/getflip/swirl/pull/255)
  [`31203e0`](https://github.com/getflip/swirl/commit/31203e059b8147a1a900d6dd4c004fb349b5135f)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Tweak swirl-form-control styles
  for label position "outside"

### Patch Changes

- [`b3b6498`](https://github.com/getflip/swirl/commit/b3b649804e1cdfb75289109e771d53ee9b42e86a)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix an issue preventing popovers
  to open correctly in Safari

* [`2c496d3`](https://github.com/getflip/swirl/commit/2c496d3384a9a4916e48fc812e5d56bc178d521d)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix a focus issue of
  swirl-option-list

* Updated dependencies
  [[`31203e0`](https://github.com/getflip/swirl/commit/31203e059b8147a1a900d6dd4c004fb349b5135f),
  [`b3b6498`](https://github.com/getflip/swirl/commit/b3b649804e1cdfb75289109e771d53ee9b42e86a),
  [`2c496d3`](https://github.com/getflip/swirl/commit/2c496d3384a9a4916e48fc812e5d56bc178d521d)]:
  - @getflip/swirl-components@0.55.0

## 0.53.2

### Patch Changes

- [`746b461`](https://github.com/getflip/swirl/commit/746b46187a03d1d4d1f454c70ed5331e50ed1482)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-table layouting issue

- Updated dependencies
  [[`746b461`](https://github.com/getflip/swirl/commit/746b46187a03d1d4d1f454c70ed5331e50ed1482)]:
  - @getflip/swirl-components@0.54.2

## 0.53.1

### Patch Changes

- [`62b0206`](https://github.com/getflip/swirl/commit/62b0206b255176d9275a2be5346c48c129d61398)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Prevent swirl-table layouting
  flickers

- Updated dependencies
  [[`62b0206`](https://github.com/getflip/swirl/commit/62b0206b255176d9275a2be5346c48c129d61398)]:
  - @getflip/swirl-components@0.54.1

## 0.53.0

### Minor Changes

- [`0e42e5b`](https://github.com/getflip/swirl/commit/0e42e5ba3b1c943e1734e54fef34f3964aa5ada9)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "fullscreen-bottom-sheet"
  prop to swirl-popover

### Patch Changes

- [`b386b6a`](https://github.com/getflip/swirl/commit/b386b6a9cc87382c98af8fefb01e3595fe5caaca)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Improve swirl-table render
  performance

* [`ea7bf1b`](https://github.com/getflip/swirl/commit/ea7bf1bc615c79784bbf82928033f2320f52076a)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Adjust inactive tab label color

* Updated dependencies
  [[`b386b6a`](https://github.com/getflip/swirl/commit/b386b6a9cc87382c98af8fefb01e3595fe5caaca),
  [`0e42e5b`](https://github.com/getflip/swirl/commit/0e42e5ba3b1c943e1734e54fef34f3964aa5ada9),
  [`ea7bf1b`](https://github.com/getflip/swirl/commit/ea7bf1bc615c79784bbf82928033f2320f52076a)]:
  - @getflip/swirl-components@0.54.0

## 0.52.0

### Minor Changes

- [`c102537`](https://github.com/getflip/swirl/commit/c1025377f595c8a3fd9a9686858cdac6d9ff4e87)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "font-family" prop to
  swirl-text

### Patch Changes

- Updated dependencies
  [[`c102537`](https://github.com/getflip/swirl/commit/c1025377f595c8a3fd9a9686858cdac6d9ff4e87)]:
  - @getflip/swirl-components@0.53.0

## 0.51.0

### Minor Changes

- [`4d0fe1f`](https://github.com/getflip/swirl/commit/4d0fe1f1b8882f72679ddb482f24fb0b3b659571)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add content slot to swirl-toast;
  deprecate "content" prop

### Patch Changes

- Updated dependencies
  [[`4d0fe1f`](https://github.com/getflip/swirl/commit/4d0fe1f1b8882f72679ddb482f24fb0b3b659571)]:
  - @getflip/swirl-components@0.52.0

## 0.50.0

### Minor Changes

- [`c11c3f4`](https://github.com/getflip/swirl/commit/c11c3f4e789c1b310d1006508b77cde2701babc3)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add input event to swirl-search

* [`d5d518a`](https://github.com/getflip/swirl/commit/d5d518aa421b9230c6f36619db24cddb5ef38271)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Replace swirl-pagination select
  with input field

- [`02614e9`](https://github.com/getflip/swirl/commit/02614e919b97a799a8e81633e4b3d89e4e8b6605)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Allow HTML inside swirl-toast
  content

### Patch Changes

- Updated dependencies
  [[`c11c3f4`](https://github.com/getflip/swirl/commit/c11c3f4e789c1b310d1006508b77cde2701babc3),
  [`d5d518a`](https://github.com/getflip/swirl/commit/d5d518aa421b9230c6f36619db24cddb5ef38271),
  [`02614e9`](https://github.com/getflip/swirl/commit/02614e919b97a799a8e81633e4b3d89e4e8b6605)]:
  - @getflip/swirl-components@0.51.0

## 0.49.2

### Patch Changes

- [`95f28c6`](https://github.com/getflip/swirl/commit/95f28c6a7d2e1b3224346a1c58b7d2af11085168)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix duplicate ID issue with
  swirl-date-input

- Updated dependencies
  [[`95f28c6`](https://github.com/getflip/swirl/commit/95f28c6a7d2e1b3224346a1c58b7d2af11085168)]:
  - @getflip/swirl-components@0.50.2

## 0.49.1

### Patch Changes

- [`fb30b9c`](https://github.com/getflip/swirl/commit/fb30b9c47f6ff2940d409032202ede34b7989f68)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-popover usage inside
  swirl-modal

- Updated dependencies
  [[`fb30b9c`](https://github.com/getflip/swirl/commit/fb30b9c47f6ff2940d409032202ede34b7989f68)]:
  - @getflip/swirl-components@0.50.1

## 0.49.0

### Minor Changes

- [`ab6c43c`](https://github.com/getflip/swirl/commit/ab6c43cfe8db40e5d4a583d21d46f331fbb10059)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add user status icons

### Patch Changes

- Updated dependencies
  [[`ab6c43c`](https://github.com/getflip/swirl/commit/ab6c43cfe8db40e5d4a583d21d46f331fbb10059)]:
  - @getflip/swirl-components@0.50.0

## 0.48.2

### Patch Changes

- [`e24dad1`](https://github.com/getflip/swirl/commit/e24dad1c1ee85c326d7b84cb7c407106379cf235)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix dark mode button colors

- Updated dependencies
  [[`e24dad1`](https://github.com/getflip/swirl/commit/e24dad1c1ee85c326d7b84cb7c407106379cf235)]:
  - @getflip/swirl-components@0.49.2

## 0.48.1

### Patch Changes

- [`8ca3b24`](https://github.com/getflip/swirl/commit/8ca3b24efb57f9aa0a72d23214a97d4ee36db5aa)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Tweak swirl-description-list-item
  spacing

- Updated dependencies
  [[`8ca3b24`](https://github.com/getflip/swirl/commit/8ca3b24efb57f9aa0a72d23214a97d4ee36db5aa)]:
  - @getflip/swirl-components@0.49.1

## 0.48.0

### Minor Changes

- [`004cfbf`](https://github.com/getflip/swirl/commit/004cfbf3fa6edcefcb75f4f35f299b47927205e3)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "bordered" prop to
  swirl-description-list-item

### Patch Changes

- Updated dependencies
  [[`004cfbf`](https://github.com/getflip/swirl/commit/004cfbf3fa6edcefcb75f4f35f299b47927205e3)]:
  - @getflip/swirl-components@0.49.0

## 0.47.1

### Patch Changes

- [`bb5e1db`](https://github.com/getflip/swirl/commit/bb5e1db018893efaef8aa600eee309915ddb347c)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-icon positioning issue

- Updated dependencies
  [[`bb5e1db`](https://github.com/getflip/swirl/commit/bb5e1db018893efaef8aa600eee309915ddb347c)]:
  - @getflip/swirl-components@0.48.1

## 0.47.0

### Minor Changes

- [`eed9f56`](https://github.com/getflip/swirl/commit/eed9f568047de6bdd0f0aaf69f0a7ceb444c24ec)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add swirl-icon component with
  "glyph" property as an alternative to the usage of the swirl-icon-\*
  components

### Patch Changes

- Updated dependencies
  [[`eed9f56`](https://github.com/getflip/swirl/commit/eed9f568047de6bdd0f0aaf69f0a7ceb444c24ec)]:
  - @getflip/swirl-components@0.48.0

## 0.46.0

### Minor Changes

- [`9ec11ce`](https://github.com/getflip/swirl/commit/9ec11ce9b60d63eb2026d8a31ce85324944f68c3)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add custom footer slot to
  swirl-modal

### Patch Changes

- Updated dependencies
  [[`9ec11ce`](https://github.com/getflip/swirl/commit/9ec11ce9b60d63eb2026d8a31ce85324944f68c3)]:
  - @getflip/swirl-components@0.47.0

## 0.45.1

### Patch Changes

- [`7f66178`](https://github.com/getflip/swirl/commit/7f661784c25d184d4aa88517a46ef279aee0c732)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Tweak swirl-inline-error styles

- Updated dependencies
  [[`7f66178`](https://github.com/getflip/swirl/commit/7f661784c25d184d4aa88517a46ef279aee0c732)]:
  - @getflip/swirl-components@0.46.1

## 0.45.0

### Minor Changes

- [`ec8b4df`](https://github.com/getflip/swirl/commit/ec8b4dffb4b349350b67414591b4d898dc79b323)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Allow HTML for
  swirl-resource-list-item labels

* [`a04cc9a`](https://github.com/getflip/swirl/commit/a04cc9aec383aa57b89fbeeb70d1aa3f1eed9343)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "max-height" prop to
  swirl-popover

### Patch Changes

- Updated dependencies
  [[`ec8b4df`](https://github.com/getflip/swirl/commit/ec8b4dffb4b349350b67414591b4d898dc79b323),
  [`a04cc9a`](https://github.com/getflip/swirl/commit/a04cc9aec383aa57b89fbeeb70d1aa3f1eed9343)]:
  - @getflip/swirl-components@0.46.0

## 0.44.1

### Patch Changes

- Updated dependencies []:
  - @getflip/swirl-components@0.45.1

## 0.44.0

### Minor Changes

- [`786f761`](https://github.com/getflip/swirl/commit/786f7619a35469377c6a0ad2529af0f6226684f3)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add some icons

### Patch Changes

- Updated dependencies
  [[`786f761`](https://github.com/getflip/swirl/commit/786f7619a35469377c6a0ad2529af0f6226684f3)]:
  - @getflip/swirl-components@0.45.0

## 0.43.1

### Patch Changes

- [`62ec018`](https://github.com/getflip/swirl/commit/62ec018ee0c7b7592db4ced41db09eb6fb670af8)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-table layout update
  when column changes

- Updated dependencies
  [[`62ec018`](https://github.com/getflip/swirl/commit/62ec018ee0c7b7592db4ced41db09eb6fb670af8)]:
  - @getflip/swirl-components@0.44.1

## 0.43.0

### Minor Changes

- [`0780f06`](https://github.com/getflip/swirl/commit/0780f067c42a7f9e8ccffecd8161f0cdf6825f68)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Remove sticky column feature from
  swirl-table

* [#228](https://github.com/getflip/swirl/pull/228)
  [`ff16a69`](https://github.com/getflip/swirl/commit/ff16a692e7b8c9ea216c1a1a714b109402796b07)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "drawer" variant to
  swirl-modal

### Patch Changes

- Updated dependencies
  [[`0780f06`](https://github.com/getflip/swirl/commit/0780f067c42a7f9e8ccffecd8161f0cdf6825f68),
  [`ff16a69`](https://github.com/getflip/swirl/commit/ff16a692e7b8c9ea216c1a1a714b109402796b07)]:
  - @getflip/swirl-components@0.44.0

## 0.42.2

### Patch Changes

- [`2d195d9`](https://github.com/getflip/swirl/commit/2d195d9a34e05c628d82f41150f69a19096d72e9)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-table layout updates

- Updated dependencies
  [[`2d195d9`](https://github.com/getflip/swirl/commit/2d195d9a34e05c628d82f41150f69a19096d72e9)]:
  - @getflip/swirl-components@0.43.2

## 0.42.1

### Patch Changes

- [`e0dd39d`](https://github.com/getflip/swirl/commit/e0dd39d6ad403b2e788c25c15ac0f95576982cd5)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Improve responsiveness of
  swirl-table

- Updated dependencies
  [[`e0dd39d`](https://github.com/getflip/swirl/commit/e0dd39d6ad403b2e788c25c15ac0f95576982cd5)]:
  - @getflip/swirl-components@0.43.1

## 0.42.0

### Minor Changes

- [`cf7829e`](https://github.com/getflip/swirl/commit/cf7829e90446b2646784355ccc809486423f2065)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add content-header-tools slot to
  swirl-console-layout

### Patch Changes

- Updated dependencies
  [[`cf7829e`](https://github.com/getflip/swirl/commit/cf7829e90446b2646784355ccc809486423f2065)]:
  - @getflip/swirl-components@0.43.0

## 0.41.0

### Minor Changes

- [`b540031`](https://github.com/getflip/swirl/commit/b54003180a6dc32b8c91794d3f049d1d99afebbb)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add standalone swirl-tab-bar
  component

### Patch Changes

- Updated dependencies
  [[`b540031`](https://github.com/getflip/swirl/commit/b54003180a6dc32b8c91794d3f049d1d99afebbb)]:
  - @getflip/swirl-components@0.42.0

## 0.40.0

### Minor Changes

- [`627027d`](https://github.com/getflip/swirl/commit/627027db935a834824bf0630e93abd20d54a0cd6)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add page size select to
  swirl-pagination

### Patch Changes

- Updated dependencies
  [[`627027d`](https://github.com/getflip/swirl/commit/627027db935a834824bf0630e93abd20d54a0cd6)]:
  - @getflip/swirl-components@0.41.0

## 0.39.1

### Patch Changes

- [`cece9f6`](https://github.com/getflip/swirl/commit/cece9f6b296528c7229b82c160a38419f68407e0)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix z-index of
  swirl-console-layout app bar

- Updated dependencies
  [[`cece9f6`](https://github.com/getflip/swirl/commit/cece9f6b296528c7229b82c160a38419f68407e0)]:
  - @getflip/swirl-components@0.40.1

## 0.39.0

### Minor Changes

- [`fab1551`](https://github.com/getflip/swirl/commit/fab15513f376cab8ea5f0d6821e05507b7094831)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "auto-grow" prop to
  swirl-text-input

### Patch Changes

- Updated dependencies
  [[`fab1551`](https://github.com/getflip/swirl/commit/fab15513f376cab8ea5f0d6821e05507b7094831)]:
  - @getflip/swirl-components@0.40.0

## 0.38.1

### Patch Changes

- [`b9f32d8`](https://github.com/getflip/swirl/commit/b9f32d87df57479d980cae5640c9e03a2885b828)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-modal close button
  click

- Updated dependencies
  [[`b9f32d8`](https://github.com/getflip/swirl/commit/b9f32d87df57479d980cae5640c9e03a2885b828)]:
  - @getflip/swirl-components@0.39.1

## 0.38.0

### Minor Changes

- [`a2e37ad`](https://github.com/getflip/swirl/commit/a2e37ad1a3391ebf5f1fe02e2143973391b42998)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "label-position" prop to
  swirl-form-control

### Patch Changes

- [`2cff411`](https://github.com/getflip/swirl/commit/2cff411bdf8e70fb65c7d523de766ec5a1ca9fc9)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-modal focus trap

- Updated dependencies
  [[`2cff411`](https://github.com/getflip/swirl/commit/2cff411bdf8e70fb65c7d523de766ec5a1ca9fc9),
  [`a2e37ad`](https://github.com/getflip/swirl/commit/a2e37ad1a3391ebf5f1fe02e2143973391b42998)]:
  - @getflip/swirl-components@0.39.0

## 0.37.3

### Patch Changes

- [`caf8d1e`](https://github.com/getflip/swirl/commit/caf8d1ea2b080f3157053d10acd5eaf7abda145f)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-option-list overwriting
  swirl-option-list-item's disabled state

- Updated dependencies
  [[`caf8d1e`](https://github.com/getflip/swirl/commit/caf8d1ea2b080f3157053d10acd5eaf7abda145f)]:
  - @getflip/swirl-components@0.38.3

## 0.37.2

### Patch Changes

- [`de57451`](https://github.com/getflip/swirl/commit/de57451b22bf1e5c3187b9ff24856eb59bdb1969)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix column width update of
  swirl-table component

- Updated dependencies
  [[`de57451`](https://github.com/getflip/swirl/commit/de57451b22bf1e5c3187b9ff24856eb59bdb1969)]:
  - @getflip/swirl-components@0.38.2

## 0.37.1

### Patch Changes

- [`6e42012`](https://github.com/getflip/swirl/commit/6e420126e5b154d5d43d1435fb93517457ac5f97)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add missing item reference to
  swirl-option-list "itemDrop" event

* [`85abdb9`](https://github.com/getflip/swirl/commit/85abdb9e9362e4f25e475af909ee8e22a6898fad)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-table layout update
  after slot contents change

* Updated dependencies
  [[`6e42012`](https://github.com/getflip/swirl/commit/6e420126e5b154d5d43d1435fb93517457ac5f97),
  [`85abdb9`](https://github.com/getflip/swirl/commit/85abdb9e9362e4f25e475af909ee8e22a6898fad)]:
  - @getflip/swirl-components@0.38.1

## 0.37.0

### Minor Changes

- [`73cd994`](https://github.com/getflip/swirl/commit/73cd994ce037bde1758cc177df70f1f347c76bba)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add first and last page buttons
  to swirl-pagination

* [`72f1b98`](https://github.com/getflip/swirl/commit/72f1b9844e3a9ca3218a66cdfaa9fad5a6450376)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add padding props to swirl-box

- [`d972ec8`](https://github.com/getflip/swirl/commit/d972ec815d3bbff4c6871e618888b46dd9d57946)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "variant" prop to
  swirl-search

### Patch Changes

- Updated dependencies
  [[`73cd994`](https://github.com/getflip/swirl/commit/73cd994ce037bde1758cc177df70f1f347c76bba),
  [`72f1b98`](https://github.com/getflip/swirl/commit/72f1b9844e3a9ca3218a66cdfaa9fad5a6450376),
  [`d972ec8`](https://github.com/getflip/swirl/commit/d972ec815d3bbff4c6871e618888b46dd9d57946)]:
  - @getflip/swirl-components@0.38.0

## 0.36.0

### Minor Changes

- [`cfeee86`](https://github.com/getflip/swirl/commit/cfeee869c7601406531d070841307bc3381838e1)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Remove default border around
  swirl-table

* [`3c2395d`](https://github.com/getflip/swirl/commit/3c2395d4dd08962fbfd2690f1cd7ffde96149186)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "spacing" prop to
  swirl-separator

### Patch Changes

- [`cfeee86`](https://github.com/getflip/swirl/commit/cfeee869c7601406531d070841307bc3381838e1)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Allow swirl-console-layout
  content area to shrink

- Updated dependencies
  [[`cfeee86`](https://github.com/getflip/swirl/commit/cfeee869c7601406531d070841307bc3381838e1),
  [`cfeee86`](https://github.com/getflip/swirl/commit/cfeee869c7601406531d070841307bc3381838e1),
  [`3c2395d`](https://github.com/getflip/swirl/commit/3c2395d4dd08962fbfd2690f1cd7ffde96149186)]:
  - @getflip/swirl-components@0.37.0

## 0.35.0

### Minor Changes

- [#216](https://github.com/getflip/swirl/pull/216)
  [`85f0c9c`](https://github.com/getflip/swirl/commit/85f0c9c29e543436988e3d49d4563a63c3788593)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add swirl-inline-notification
  component

### Patch Changes

- Updated dependencies
  [[`85f0c9c`](https://github.com/getflip/swirl/commit/85f0c9c29e543436988e3d49d4563a63c3788593)]:
  - @getflip/swirl-components@0.36.0

## 0.34.0

### Minor Changes

- [`d59d273`](https://github.com/getflip/swirl/commit/d59d273d7fd4e40697f6e6ebc00a62ffb585dea7)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add padding props to swirl-card
  component

### Patch Changes

- Updated dependencies
  [[`d59d273`](https://github.com/getflip/swirl/commit/d59d273d7fd4e40697f6e6ebc00a62ffb585dea7)]:
  - @getflip/swirl-components@0.35.0

## 0.33.3

### Patch Changes

- [`9caddb5`](https://github.com/getflip/swirl/commit/9caddb536daa62a3df7ab9ac3e5ff75d4c171148)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-text multi-line
  truncation in iOS Safari

- Updated dependencies
  [[`9caddb5`](https://github.com/getflip/swirl/commit/9caddb536daa62a3df7ab9ac3e5ff75d4c171148)]:
  - @getflip/swirl-components@0.34.3

## 0.33.2

### Patch Changes

- [`86228a6`](https://github.com/getflip/swirl/commit/86228a635cac36a60e244f52d2058a3c17538d54)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Prevent disabled swirl-button
  from firing click event

- Updated dependencies
  [[`86228a6`](https://github.com/getflip/swirl/commit/86228a635cac36a60e244f52d2058a3c17538d54)]:
  - @getflip/swirl-components@0.34.2

## 0.33.1

### Patch Changes

- [#211](https://github.com/getflip/swirl/pull/211)
  [`84e5345`](https://github.com/getflip/swirl/commit/84e5345032c7391a11b3afba2e252aa3bea9bcf9)
  Thanks [@martinneumann](https://github.com/martinneumann)! - Add a prop for
  borderless cards; fix visibility of carousel buttons on iOS

- Updated dependencies
  [[`84e5345`](https://github.com/getflip/swirl/commit/84e5345032c7391a11b3afba2e252aa3bea9bcf9)]:
  - @getflip/swirl-components@0.34.1

## 0.33.0

### Minor Changes

- [`e4158a5`](https://github.com/getflip/swirl/commit/e4158a5530814e7a0acee54451bdecf86cd558a7)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "activeSlidesChange" event to
  swirl-carousel

### Patch Changes

- [`89094cc`](https://github.com/getflip/swirl/commit/89094cce0d6c464b403f27461179d93366c540c0)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Restore swirl-carousel scroll
  position to active slide when slides are removed or added after first render
- Updated dependencies
  [[`e4158a5`](https://github.com/getflip/swirl/commit/e4158a5530814e7a0acee54451bdecf86cd558a7),
  [`89094cc`](https://github.com/getflip/swirl/commit/89094cce0d6c464b403f27461179d93366c540c0)]:
  - @getflip/swirl-components@0.34.0

## 0.32.2

### Patch Changes

- [`3c9d8c4`](https://github.com/getflip/swirl/commit/3c9d8c48ab6957c845be738bac44c26fb0dba059)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Tweak swirl-app-layout padding

- Updated dependencies
  [[`3c9d8c4`](https://github.com/getflip/swirl/commit/3c9d8c48ab6957c845be738bac44c26fb0dba059)]:
  - @getflip/swirl-components@0.33.2

## 0.32.1

### Patch Changes

- [`fcef9df`](https://github.com/getflip/swirl/commit/fcef9df9c0e146dd3235dab85d7f2588daad2667)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Revert scroll snap align of
  swirl-carousel back to "start"

- Updated dependencies
  [[`fcef9df`](https://github.com/getflip/swirl/commit/fcef9df9c0e146dd3235dab85d7f2588daad2667)]:
  - @getflip/swirl-components@0.33.1

## 0.32.0

### Minor Changes

- [`aaaffb0`](https://github.com/getflip/swirl/commit/aaaffb07bc53fca8f41bc1040437368041fb724f)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Tweak swirl-carousel behavior:

  - fix padding in Safari browser
  - snap scrolling to center on mobile viewports
  - hide navigation buttons on mobile and if disabled
  - add "scrolltoSlide" method

### Patch Changes

- Updated dependencies
  [[`aaaffb0`](https://github.com/getflip/swirl/commit/aaaffb07bc53fca8f41bc1040437368041fb724f)]:
  - @getflip/swirl-components@0.33.0

## 0.31.0

### Minor Changes

- [`656fed5`](https://github.com/getflip/swirl/commit/656fed50fd3a45f25dd7895f290b7d7ea3f7555d)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "hide-sidebar" prop to
  swirl-shell-layout

### Patch Changes

- Updated dependencies
  [[`656fed5`](https://github.com/getflip/swirl/commit/656fed50fd3a45f25dd7895f290b7d7ea3f7555d)]:
  - @getflip/swirl-components@0.32.0

## 0.30.2

### Patch Changes

- [`d57bc28`](https://github.com/getflip/swirl/commit/d57bc28a59b9b07fcde67b6ab14438d373003610)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix a swirl-card issue not
  displaying images correctly in Safari

- Updated dependencies
  [[`d57bc28`](https://github.com/getflip/swirl/commit/d57bc28a59b9b07fcde67b6ab14438d373003610)]:
  - @getflip/swirl-components@0.31.2

## 0.30.1

### Patch Changes

- [`e16f9bf`](https://github.com/getflip/swirl/commit/e16f9bf0f8bf9e4191c88e637a92b8c48138148b)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix padding and width
  distribution of swirl-carousel-slide components

- Updated dependencies
  [[`e16f9bf`](https://github.com/getflip/swirl/commit/e16f9bf0f8bf9e4191c88e637a92b8c48138148b)]:
  - @getflip/swirl-components@0.31.1

## 0.30.0

### Minor Changes

- [`ab397dd`](https://github.com/getflip/swirl/commit/ab397dddb936f18631cde6eaa7e32db1895a2569)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "justify-content" prop to
  swirl-card

### Patch Changes

- Updated dependencies
  [[`ab397dd`](https://github.com/getflip/swirl/commit/ab397dddb936f18631cde6eaa7e32db1895a2569)]:
  - @getflip/swirl-components@0.31.0

## 0.29.2

### Patch Changes

- [`73cb97f`](https://github.com/getflip/swirl/commit/73cb97f4cd5808589cb47c6825623e6768efe37e)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Tweak swirl-carousel desktop
  styling

- Updated dependencies
  [[`73cb97f`](https://github.com/getflip/swirl/commit/73cb97f4cd5808589cb47c6825623e6768efe37e)]:
  - @getflip/swirl-components@0.30.2

## 0.29.1

### Patch Changes

- [`40ca969`](https://github.com/getflip/swirl/commit/40ca9697f6b465afef9d08c307027f3ad5f75dba)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix an issue throwing an
  exception when swirl-file-viewer-pdf rendering gets cancelled
- Updated dependencies
  [[`40ca969`](https://github.com/getflip/swirl/commit/40ca9697f6b465afef9d08c307027f3ad5f75dba)]:
  - @getflip/swirl-components@0.30.1

## 0.29.0

### Minor Changes

- [`bbb1b6d`](https://github.com/getflip/swirl/commit/bbb1b6db8fcf7adad85ff0f66ec977de0253d885)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "lines" prop to swirl-text
  and swirl-heading to enable line-based truncation

* [`86e63c1`](https://github.com/getflip/swirl/commit/86e63c171a895c4d2927d5708229bfcd55c35a1b)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "min-height" support for
  swirl-carousel-slides

### Patch Changes

- Updated dependencies
  [[`bbb1b6d`](https://github.com/getflip/swirl/commit/bbb1b6db8fcf7adad85ff0f66ec977de0253d885),
  [`86e63c1`](https://github.com/getflip/swirl/commit/86e63c171a895c4d2927d5708229bfcd55c35a1b)]:
  - @getflip/swirl-components@0.30.0

## 0.28.0

### Minor Changes

- [#197](https://github.com/getflip/swirl/pull/197)
  [`3b134d1`](https://github.com/getflip/swirl/commit/3b134d16b0902893b64d51b3e8317432d74f2091)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "variant" prop to swirl-chip

* [#197](https://github.com/getflip/swirl/pull/197)
  [`3b134d1`](https://github.com/getflip/swirl/commit/3b134d16b0902893b64d51b3e8317432d74f2091)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Breaking: Replace "avatar" prop
  of SwirlChip with slot

- [#197](https://github.com/getflip/swirl/pull/197)
  [`3b134d1`](https://github.com/getflip/swirl/commit/3b134d16b0902893b64d51b3e8317432d74f2091)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "border-radius" prop to
  swirl-card component

### Patch Changes

- [`fe56d90`](https://github.com/getflip/swirl/commit/fe56d909fd21139df9847877df1485aa146bbff2)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Adjust
  swirl-shell-navigation-item background colors

- Updated dependencies
  [[`3b134d1`](https://github.com/getflip/swirl/commit/3b134d16b0902893b64d51b3e8317432d74f2091),
  [`fe56d90`](https://github.com/getflip/swirl/commit/fe56d909fd21139df9847877df1485aa146bbff2),
  [`3b134d1`](https://github.com/getflip/swirl/commit/3b134d16b0902893b64d51b3e8317432d74f2091),
  [`3b134d1`](https://github.com/getflip/swirl/commit/3b134d16b0902893b64d51b3e8317432d74f2091)]:
  - @getflip/swirl-components@0.29.0

## 0.27.0

### Minor Changes

- [#193](https://github.com/getflip/swirl/pull/193)
  [`c46c1c3`](https://github.com/getflip/swirl/commit/c46c1c3b86264e9ce868e088b006be8614ce76e4)
  Thanks [@martinneumann](https://github.com/martinneumann)! - Add
  swirl-carousel component

### Patch Changes

- Updated dependencies
  [[`c46c1c3`](https://github.com/getflip/swirl/commit/c46c1c3b86264e9ce868e088b006be8614ce76e4)]:
  - @getflip/swirl-components@0.28.0

## 0.26.0

### Minor Changes

- [#190](https://github.com/getflip/swirl/pull/190)
  [`798e005`](https://github.com/getflip/swirl/commit/798e00542af5c5b7d3b09c5aec981e4efc314339)
  Thanks [@martinneumann](https://github.com/martinneumann)! - Breaking: Extend
  swirl-card component. Added image and content slots.

### Patch Changes

- Updated dependencies
  [[`798e005`](https://github.com/getflip/swirl/commit/798e00542af5c5b7d3b09c5aec981e4efc314339)]:
  - @getflip/swirl-components@0.27.0

## 0.25.2

### Patch Changes

- [`d9eebea`](https://github.com/getflip/swirl/commit/d9eebea97bcfaf16c631b6de756ce30e68f6e1b0)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-app-icon background
  color

- Updated dependencies
  [[`d9eebea`](https://github.com/getflip/swirl/commit/d9eebea97bcfaf16c631b6de756ce30e68f6e1b0)]:
  - @getflip/swirl-components@0.26.2

## 0.25.1

### Patch Changes

- [`bf49c59`](https://github.com/getflip/swirl/commit/bf49c5951586e39b95112ea278210a5a5304e076)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Tweak swirl-app-icon background
  color

- Updated dependencies
  [[`bf49c59`](https://github.com/getflip/swirl/commit/bf49c5951586e39b95112ea278210a5a5304e076)]:
  - @getflip/swirl-components@0.26.1

## 0.25.0

### Minor Changes

- [#184](https://github.com/getflip/swirl/pull/184)
  [`44954f3`](https://github.com/getflip/swirl/commit/44954f32b74260ac41e033f72b7c47bc6f51eb4a)
  Thanks [@webspaceadam](https://github.com/webspaceadam)! - Added App-Icon
  Component and refactored Shell Navigation Item

### Patch Changes

- Updated dependencies
  [[`44954f3`](https://github.com/getflip/swirl/commit/44954f32b74260ac41e033f72b7c47bc6f51eb4a)]:
  - @getflip/swirl-components@0.26.0

## 0.24.1

### Patch Changes

- [`41e192a`](https://github.com/getflip/swirl/commit/41e192a28374f3ce7979587663c063fd89bd6973)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fire change event when
  swirl-search is cleared

- Updated dependencies
  [[`41e192a`](https://github.com/getflip/swirl/commit/41e192a28374f3ce7979587663c063fd89bd6973)]:
  - @getflip/swirl-components@0.25.1

## 0.24.0

### Minor Changes

- [`1dc4000`](https://github.com/getflip/swirl/commit/1dc40004e4adf3bdd525bc2bb0e48bb417a04abd)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "banner" slot to
  swirl-app-layout

* [`4b6dc34`](https://github.com/getflip/swirl/commit/4b6dc34baa50a7a0ff06aeb1f0b00dcddf98bf1a)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "size" prop to swirl-banner

- [`cfebb9e`](https://github.com/getflip/swirl/commit/cfebb9eb209ebb082fa98e37d28ace9a1f4eafdb)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "banner" slot to
  swirl-shell-layout

### Patch Changes

- Updated dependencies
  [[`1dc4000`](https://github.com/getflip/swirl/commit/1dc40004e4adf3bdd525bc2bb0e48bb417a04abd),
  [`4b6dc34`](https://github.com/getflip/swirl/commit/4b6dc34baa50a7a0ff06aeb1f0b00dcddf98bf1a),
  [`cfebb9e`](https://github.com/getflip/swirl/commit/cfebb9eb209ebb082fa98e37d28ace9a1f4eafdb)]:
  - @getflip/swirl-components@0.25.0

## 0.23.2

### Patch Changes

- [`eab7cec`](https://github.com/getflip/swirl/commit/eab7cec006f01043a5b24a308892d045fb7bfdcd)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-resource-list focus
  behavior in Safari

- Updated dependencies
  [[`eab7cec`](https://github.com/getflip/swirl/commit/eab7cec006f01043a5b24a308892d045fb7bfdcd)]:
  - @getflip/swirl-components@0.24.2

## 0.23.1

### Patch Changes

- [`230ecae`](https://github.com/getflip/swirl/commit/230ecae058fedcf0a5845c70c1826ed5413f9999)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-resource-list focus
  handling

- Updated dependencies
  [[`230ecae`](https://github.com/getflip/swirl/commit/230ecae058fedcf0a5845c70c1826ed5413f9999)]:
  - @getflip/swirl-components@0.24.1

## 0.23.0

### Minor Changes

- [`328e9f7`](https://github.com/getflip/swirl/commit/328e9f7ee1db98e54c897a67a5bf3317931d5a2a)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "custom-header" slot to
  swirl-modal

### Patch Changes

- Updated dependencies
  [[`328e9f7`](https://github.com/getflip/swirl/commit/328e9f7ee1db98e54c897a67a5bf3317931d5a2a)]:
  - @getflip/swirl-components@0.24.0

## 0.22.1

### Patch Changes

- [`c70da87`](https://github.com/getflip/swirl/commit/c70da8777f9cab93e8146edbf7bdda418a4df586)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix focus handling for updating
  swirl-resource-list

- Updated dependencies
  [[`c70da87`](https://github.com/getflip/swirl/commit/c70da8777f9cab93e8146edbf7bdda418a4df586)]:
  - @getflip/swirl-components@0.23.1

## 0.22.0

### Minor Changes

- [#178](https://github.com/getflip/swirl/pull/178)
  [`ce4686a`](https://github.com/getflip/swirl/commit/ce4686a40c1fa3c21d4d3d58b15b7ab4d6d11405)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "max-width" prop to
  swirl-modal

* [#178](https://github.com/getflip/swirl/pull/178)
  [`ce4686a`](https://github.com/getflip/swirl/commit/ce4686a40c1fa3c21d4d3d58b15b7ab4d6d11405)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add swirl-app-bar component

- [#178](https://github.com/getflip/swirl/pull/178)
  [`ce4686a`](https://github.com/getflip/swirl/commit/ce4686a40c1fa3c21d4d3d58b15b7ab4d6d11405)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "truncate" prop to
  swirl-heading

### Patch Changes

- Updated dependencies
  [[`ce4686a`](https://github.com/getflip/swirl/commit/ce4686a40c1fa3c21d4d3d58b15b7ab4d6d11405),
  [`ce4686a`](https://github.com/getflip/swirl/commit/ce4686a40c1fa3c21d4d3d58b15b7ab4d6d11405),
  [`ce4686a`](https://github.com/getflip/swirl/commit/ce4686a40c1fa3c21d4d3d58b15b7ab4d6d11405)]:
  - @getflip/swirl-components@0.23.0

## 0.21.0

### Minor Changes

- [`212c5e8`](https://github.com/getflip/swirl/commit/212c5e8935bea1ecb1f153dedcfb14a599140b66)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "orientation" prop to
  swirl-description-list-item

### Patch Changes

- Updated dependencies
  [[`212c5e8`](https://github.com/getflip/swirl/commit/212c5e8935bea1ecb1f153dedcfb14a599140b66)]:
  - @getflip/swirl-components@0.22.0

## 0.20.1

### Patch Changes

- [`ee2d71c`](https://github.com/getflip/swirl/commit/ee2d71c5a5f8293c17fc1ca9191442f0e2ce19b2)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix swirl-app-layout header width
  on mobile viewports

- Updated dependencies
  [[`ee2d71c`](https://github.com/getflip/swirl/commit/ee2d71c5a5f8293c17fc1ca9191442f0e2ce19b2)]:
  - @getflip/swirl-components@0.21.1

## 0.20.0

### Minor Changes

- [`051b72c`](https://github.com/getflip/swirl/commit/051b72c129722be65bb8f780a35de215ced530ef)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Breaking: Make swirl-app-layout
  app bar more flexible by adding a slot

### Patch Changes

- Updated dependencies
  [[`051b72c`](https://github.com/getflip/swirl/commit/051b72c129722be65bb8f780a35de215ced530ef)]:
  - @getflip/swirl-components@0.21.0

## 0.19.1

### Patch Changes

- [`90be1e6`](https://github.com/getflip/swirl/commit/90be1e68c3591cd57e4aab75d178c015800657dd)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Remove inner wrapper of swirl-box

- Updated dependencies
  [[`90be1e6`](https://github.com/getflip/swirl/commit/90be1e68c3591cd57e4aab75d178c015800657dd)]:
  - @getflip/swirl-components@0.20.1

## 0.19.0

### Minor Changes

- [#169](https://github.com/getflip/swirl/pull/169)
  [`4a37f3b`](https://github.com/getflip/swirl/commit/4a37f3bc6c8cb87c033d4082cc50606ae0c33e72)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add swirl-columns component

### Patch Changes

- [#151](https://github.com/getflip/swirl/pull/151)
  [`f69b18e`](https://github.com/getflip/swirl/commit/f69b18e2b3e8a8243b8b26bc93edb97032cb5416)
  Thanks [@lschiffers](https://github.com/lschiffers)! - Improve dark mode
  design token values

- Updated dependencies
  [[`f69b18e`](https://github.com/getflip/swirl/commit/f69b18e2b3e8a8243b8b26bc93edb97032cb5416),
  [`4a37f3b`](https://github.com/getflip/swirl/commit/4a37f3bc6c8cb87c033d4082cc50606ae0c33e72)]:
  - @getflip/swirl-components@0.20.0

## 0.18.0

### Minor Changes

- [`67c8308`](https://github.com/getflip/swirl/commit/67c83088b019506d873a0c26c45834fbacc8681c)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Breaking change: Replace
  swirl-resource-list-item "media" prop with slot

### Patch Changes

- Updated dependencies
  [[`67c8308`](https://github.com/getflip/swirl/commit/67c83088b019506d873a0c26c45834fbacc8681c)]:
  - @getflip/swirl-components@0.19.0

## 0.17.0

### Minor Changes

- [`bd09b89`](https://github.com/getflip/swirl/commit/bd09b89ca98cec40c0affed271703a83abf89be3)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add props "hide-label",
  "hide-close-button" and "padded" to swirl-modal

### Patch Changes

- [`d518f12`](https://github.com/getflip/swirl/commit/d518f121fff6108b128b40c3aff01a20e37ed3ee)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Minor style adjustments

- Updated dependencies
  [[`bd09b89`](https://github.com/getflip/swirl/commit/bd09b89ca98cec40c0affed271703a83abf89be3),
  [`d518f12`](https://github.com/getflip/swirl/commit/d518f121fff6108b128b40c3aff01a20e37ed3ee)]:
  - @getflip/swirl-components@0.18.0

## 0.16.0

### Minor Changes

- [#166](https://github.com/getflip/swirl/pull/166)
  [`aae9d45`](https://github.com/getflip/swirl/commit/aae9d45ec808ea8c5df42eea8ff877774d07b719)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add icons

* [#166](https://github.com/getflip/swirl/pull/166)
  [`aae9d45`](https://github.com/getflip/swirl/commit/aae9d45ec808ea8c5df42eea8ff877774d07b719)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add side-by-side view to
  swirl-pdf-reader and swirl-file-viewer

- [#166](https://github.com/getflip/swirl/pull/166)
  [`aae9d45`](https://github.com/getflip/swirl/commit/aae9d45ec808ea8c5df42eea8ff877774d07b719)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add swirl-pdf-reader thumbnail
  navigation

### Patch Changes

- Updated dependencies
  [[`aae9d45`](https://github.com/getflip/swirl/commit/aae9d45ec808ea8c5df42eea8ff877774d07b719),
  [`aae9d45`](https://github.com/getflip/swirl/commit/aae9d45ec808ea8c5df42eea8ff877774d07b719),
  [`aae9d45`](https://github.com/getflip/swirl/commit/aae9d45ec808ea8c5df42eea8ff877774d07b719)]:
  - @getflip/swirl-components@0.17.0

## 0.15.0

### Minor Changes

- [#164](https://github.com/getflip/swirl/pull/164)
  [`b2fb909`](https://github.com/getflip/swirl/commit/b2fb909973efa363d9529be76199a0125a355eb4)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add swirl-shell-layout component

* [#164](https://github.com/getflip/swirl/pull/164)
  [`b2fb909`](https://github.com/getflip/swirl/commit/b2fb909973efa363d9529be76199a0125a355eb4)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add swirl-shell-navigation-item
  component

- [#164](https://github.com/getflip/swirl/pull/164)
  [`b2fb909`](https://github.com/getflip/swirl/commit/b2fb909973efa363d9529be76199a0125a355eb4)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add icons

* [#154](https://github.com/getflip/swirl/pull/154)
  [`681b0e2`](https://github.com/getflip/swirl/commit/681b0e20751f1673da154f1970433f2980c24349)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add a file info menu to
  swirl-pdf-reader

- [#154](https://github.com/getflip/swirl/pull/154)
  [`681b0e2`](https://github.com/getflip/swirl/commit/681b0e20751f1673da154f1970433f2980c24349)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add a file info menu to
  swirl-lightbox

### Patch Changes

- Updated dependencies
  [[`b2fb909`](https://github.com/getflip/swirl/commit/b2fb909973efa363d9529be76199a0125a355eb4),
  [`b2fb909`](https://github.com/getflip/swirl/commit/b2fb909973efa363d9529be76199a0125a355eb4),
  [`b2fb909`](https://github.com/getflip/swirl/commit/b2fb909973efa363d9529be76199a0125a355eb4),
  [`681b0e2`](https://github.com/getflip/swirl/commit/681b0e20751f1673da154f1970433f2980c24349),
  [`681b0e2`](https://github.com/getflip/swirl/commit/681b0e20751f1673da154f1970433f2980c24349)]:
  - @getflip/swirl-components@0.16.0

## 0.14.0

### Minor Changes

- [#158](https://github.com/getflip/swirl/pull/158)
  [`b148a43`](https://github.com/getflip/swirl/commit/b148a43e8810f3b0eb332175f51d69852c58a660)
  Thanks [@konnic](https://github.com/konnic)! - Added bookmark icon components.

### Patch Changes

- Updated dependencies
  [[`b148a43`](https://github.com/getflip/swirl/commit/b148a43e8810f3b0eb332175f51d69852c58a660)]:
  - @getflip/swirl-components@0.15.0

## 0.13.1

### Patch Changes

- [`5667bf7`](https://github.com/getflip/swirl/commit/5667bf7fb235a77cb9aa681929bdf2efb2670f2a)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix skeleton component width when
  used inside flex containers

- Updated dependencies
  [[`5667bf7`](https://github.com/getflip/swirl/commit/5667bf7fb235a77cb9aa681929bdf2efb2670f2a)]:
  - @getflip/swirl-components@0.14.1

## 0.13.0

### Minor Changes

- [#150](https://github.com/getflip/swirl/pull/150)
  [`3afef39`](https://github.com/getflip/swirl/commit/3afef3969b0a7c675e50098dc74e7d3599ad8280)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add swirl-skeleton-box component

* [#150](https://github.com/getflip/swirl/pull/150)
  [`3afef39`](https://github.com/getflip/swirl/commit/3afef3969b0a7c675e50098dc74e7d3599ad8280)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add swirl-skeleton-text component

### Patch Changes

- Updated dependencies
  [[`3afef39`](https://github.com/getflip/swirl/commit/3afef3969b0a7c675e50098dc74e7d3599ad8280),
  [`3afef39`](https://github.com/getflip/swirl/commit/3afef3969b0a7c675e50098dc74e7d3599ad8280)]:
  - @getflip/swirl-components@0.14.0

## 0.12.0

### Minor Changes

- [#144](https://github.com/getflip/swirl/pull/144)
  [`6496003`](https://github.com/getflip/swirl/commit/6496003bfc9ddeef88c4c58b50db792f07e5ced3)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add a more accessible date picker

* [#138](https://github.com/getflip/swirl/pull/138)
  [`ea6016f`](https://github.com/getflip/swirl/commit/ea6016f8a9c4ffb54a167f99d134af6a7933b066)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add drag handle icon

- [#141](https://github.com/getflip/swirl/pull/141)
  [`19daaad`](https://github.com/getflip/swirl/commit/19daaada6222c7c979ff3d2645298d64fb4364d6)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "inline" prop to
  swirl-form-control component

* [#140](https://github.com/getflip/swirl/pull/140)
  [`c16668d`](https://github.com/getflip/swirl/commit/c16668d1c3b0e8d3f4861503d34cfee9e4aa134c)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "balance" prop to
  flip-heading and flip-text components.

- [#138](https://github.com/getflip/swirl/pull/138)
  [`ea6016f`](https://github.com/getflip/swirl/commit/ea6016f8a9c4ffb54a167f99d134af6a7933b066)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add drag and drop support for
  flip-option-list

### Patch Changes

- [`7a9d7f2`](https://github.com/getflip/swirl/commit/7a9d7f2335d4d6b2326421e91389cff88a853439)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix a timezone issue of
  flip-datepicker

- Updated dependencies
  [[`6496003`](https://github.com/getflip/swirl/commit/6496003bfc9ddeef88c4c58b50db792f07e5ced3),
  [`7a9d7f2`](https://github.com/getflip/swirl/commit/7a9d7f2335d4d6b2326421e91389cff88a853439),
  [`ea6016f`](https://github.com/getflip/swirl/commit/ea6016f8a9c4ffb54a167f99d134af6a7933b066),
  [`19daaad`](https://github.com/getflip/swirl/commit/19daaada6222c7c979ff3d2645298d64fb4364d6),
  [`c16668d`](https://github.com/getflip/swirl/commit/c16668d1c3b0e8d3f4861503d34cfee9e4aa134c),
  [`ea6016f`](https://github.com/getflip/swirl/commit/ea6016f8a9c4ffb54a167f99d134af6a7933b066)]:
  - @getflip/swirl-components@0.13.0

## 0.11.0

### Minor Changes

- [#139](https://github.com/getflip/swirl/pull/139)
  [`5db6ca6`](https://github.com/getflip/swirl/commit/5db6ca689180a68130b682d7f96af8a2e667904d)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Breaking: Change component prefix
  from flip- to swirl-

* [#117](https://github.com/getflip/swirl/pull/117)
  [`40781c1`](https://github.com/getflip/swirl/commit/40781c19365963abbbaed2b0925817af4d5be6a2)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add flip-table component

- [#117](https://github.com/getflip/swirl/pull/117)
  [`40781c1`](https://github.com/getflip/swirl/commit/40781c19365963abbbaed2b0925817af4d5be6a2)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add new icons

* [#117](https://github.com/getflip/swirl/pull/117)
  [`40781c1`](https://github.com/getflip/swirl/commit/40781c19365963abbbaed2b0925817af4d5be6a2)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add flip-icon size "20"

- [#132](https://github.com/getflip/swirl/pull/132)
  [`e26334f`](https://github.com/getflip/swirl/commit/e26334f5b0be8d677bccd4d91167ea3130549a41)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add desktop viewport style tweaks

* [#132](https://github.com/getflip/swirl/pull/132)
  [`e26334f`](https://github.com/getflip/swirl/commit/e26334f5b0be8d677bccd4d91167ea3130549a41)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "outline" variant to
  flip-button

- [#134](https://github.com/getflip/swirl/pull/134)
  [`7096869`](https://github.com/getflip/swirl/commit/709686962a145d060cf8bbdcb5601ad23fee55c6)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add flip-separator component

### Patch Changes

- Updated dependencies
  [[`5db6ca6`](https://github.com/getflip/swirl/commit/5db6ca689180a68130b682d7f96af8a2e667904d),
  [`40781c1`](https://github.com/getflip/swirl/commit/40781c19365963abbbaed2b0925817af4d5be6a2),
  [`40781c1`](https://github.com/getflip/swirl/commit/40781c19365963abbbaed2b0925817af4d5be6a2),
  [`40781c1`](https://github.com/getflip/swirl/commit/40781c19365963abbbaed2b0925817af4d5be6a2),
  [`e26334f`](https://github.com/getflip/swirl/commit/e26334f5b0be8d677bccd4d91167ea3130549a41),
  [`e26334f`](https://github.com/getflip/swirl/commit/e26334f5b0be8d677bccd4d91167ea3130549a41),
  [`7096869`](https://github.com/getflip/swirl/commit/709686962a145d060cf8bbdcb5601ad23fee55c6)]:
  - @getflip/swirl-components@0.12.0

## 0.10.0

### Minor Changes

- [`47c247a`](https://github.com/getflip/swirl/commit/47c247a179688c453765dc4d0c3fdea6902beb6d)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add new icons

### Patch Changes

- Updated dependencies
  [[`47c247a`](https://github.com/getflip/swirl/commit/47c247a179688c453765dc4d0c3fdea6902beb6d)]:
  - @getflip/swirl-components@0.11.0

## 0.9.0

### Minor Changes

- [`1aa5224`](https://github.com/getflip/swirl/commit/1aa5224a9040d226eda9edfc3d3ce059ef728e04)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add themeChange event to
  flip-theme-provider

### Patch Changes

- Updated dependencies
  [[`1aa5224`](https://github.com/getflip/swirl/commit/1aa5224a9040d226eda9edfc3d3ce059ef728e04)]:
  - @getflip/swirl-components@0.10.0

## 0.8.1

### Patch Changes

- Updated dependencies []:
  - @getflip/swirl-components@0.9.1

## 0.8.0

### Minor Changes

- [#97](https://github.com/getflip/swirl/pull/97)
  [`a241f77`](https://github.com/getflip/swirl/commit/a241f778d415d44cf116af0cf671c278384e1c2b)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Introduce shadow design tokens

### Patch Changes

- [#108](https://github.com/getflip/swirl/pull/108)
  [`1fcca44`](https://github.com/getflip/swirl/commit/1fcca448df5bf8f2cbc03d12f6feccaa830b01f5)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Tweak component focus styles

- Updated dependencies
  [[`a241f77`](https://github.com/getflip/swirl/commit/a241f778d415d44cf116af0cf671c278384e1c2b),
  [`1fcca44`](https://github.com/getflip/swirl/commit/1fcca448df5bf8f2cbc03d12f6feccaa830b01f5)]:
  - @getflip/swirl-components@0.9.0

## 0.7.6

### Patch Changes

- [#114](https://github.com/getflip/swirl/pull/114)
  [`29b5403`](https://github.com/getflip/swirl/commit/29b540347f19e8e0686794e6fcff42c050f367cf)
  Thanks [@webspaceadam](https://github.com/webspaceadam)! - Added
  component.json to the package.json files section

- Updated dependencies
  [[`29b5403`](https://github.com/getflip/swirl/commit/29b540347f19e8e0686794e6fcff42c050f367cf)]:
  - @getflip/swirl-components@0.8.6

## 0.7.5

### Patch Changes

- [`574a57b`](https://github.com/getflip/swirl/commit/574a57b2e3b3b3c7700db3a9720051629ec09c7b)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix an issue resulting in a 1px
  jump of the flip-modal header

- Updated dependencies
  [[`574a57b`](https://github.com/getflip/swirl/commit/574a57b2e3b3b3c7700db3a9720051629ec09c7b)]:
  - @getflip/swirl-components@0.8.5

## 0.7.4

### Patch Changes

- [`135bfc1`](https://github.com/getflip/swirl/commit/135bfc18ebd6a2ec96f23640022dd7c14afd912c)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Tweak flip-tree-navigation-item
  focus styles

- Updated dependencies
  [[`135bfc1`](https://github.com/getflip/swirl/commit/135bfc18ebd6a2ec96f23640022dd7c14afd912c)]:
  - @getflip/swirl-components@0.8.4

## 0.7.3

### Patch Changes

- [`70ac260`](https://github.com/getflip/swirl/commit/70ac26064db99e7dbbd59631ca3218c55e8d779b)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Change flip-tree-navigation-item
  semantics to be a link

- Updated dependencies
  [[`70ac260`](https://github.com/getflip/swirl/commit/70ac26064db99e7dbbd59631ca3218c55e8d779b)]:
  - @getflip/swirl-components@0.8.3

## 0.7.2

### Patch Changes

- [`3c6b9d5`](https://github.com/getflip/swirl/commit/3c6b9d50e23f8aba993966f9950ad7ff216cb712)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add overlays slot to
  flip-console-layout

- Updated dependencies
  [[`3c6b9d5`](https://github.com/getflip/swirl/commit/3c6b9d50e23f8aba993966f9950ad7ff216cb712)]:
  - @getflip/swirl-components@0.8.2

## 0.7.1

### Patch Changes

- [`9c829c6`](https://github.com/getflip/swirl/commit/9c829c61630d2bc8d834aea9f721d3e3ac871e0e)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add show/hide sidebar methods to
  flip-console-layout

- Updated dependencies
  [[`9c829c6`](https://github.com/getflip/swirl/commit/9c829c61630d2bc8d834aea9f721d3e3ac871e0e)]:
  - @getflip/swirl-components@0.8.1

## 0.7.0

### Minor Changes

- [`2408837`](https://github.com/getflip/swirl/commit/2408837591c961769281e91f6999064dbecd4989)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add flip-card component

### Patch Changes

- [`3d681fb`](https://github.com/getflip/swirl/commit/3d681fb774de57d52cbd5868d51509b9b50371fc)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix disabled sidebar issue of
  flip-console-layout

- Updated dependencies
  [[`3d681fb`](https://github.com/getflip/swirl/commit/3d681fb774de57d52cbd5868d51509b9b50371fc),
  [`52e9ffb`](https://github.com/getflip/swirl/commit/52e9ffb121b40fb9d4309c7f5f3459b4e00aa254)]:
  - @getflip/swirl-components@0.8.0

## 0.6.1

### Patch Changes

- [`ca480a4`](https://github.com/getflip/swirl/commit/ca480a44b5da43f83597393c36dcadc60d1f295c)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix mobile style issue of
  flip-console-layout

- Updated dependencies
  [[`ca480a4`](https://github.com/getflip/swirl/commit/ca480a44b5da43f83597393c36dcadc60d1f295c)]:
  - @getflip/swirl-components@0.7.1

## 0.6.0

### Minor Changes

- [`c0dc8ce`](https://github.com/getflip/swirl/commit/c0dc8cedfebf3b3063b7bb3e39c48a58050a1679)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add "block" and "menu" icons

### Patch Changes

- [`edc8de9`](https://github.com/getflip/swirl/commit/edc8de98e9cb81395cceb189a09eeaed8fddf05f)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add responsive sidebar to
  flip-console-layout component

* [`925c653`](https://github.com/getflip/swirl/commit/925c6538ed16a9c4fa0ef179cd33aeba3630d9fe)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add flip-aria-expanded property
  to flip-button component

* Updated dependencies
  [[`edc8de9`](https://github.com/getflip/swirl/commit/edc8de98e9cb81395cceb189a09eeaed8fddf05f),
  [`925c653`](https://github.com/getflip/swirl/commit/925c6538ed16a9c4fa0ef179cd33aeba3630d9fe),
  [`c0dc8ce`](https://github.com/getflip/swirl/commit/c0dc8cedfebf3b3063b7bb3e39c48a58050a1679)]:
  - @getflip/swirl-components@0.7.0

## 0.5.5

### Patch Changes

- [`d734759`](https://github.com/getflip/swirl/commit/d7347591ff2730e92846180440623cbd8b3b25e3)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Make flip-tree-navigation-item
  work more nicely with Angular routerLink

- Updated dependencies
  [[`d734759`](https://github.com/getflip/swirl/commit/d7347591ff2730e92846180440623cbd8b3b25e3)]:
  - @getflip/swirl-components@0.6.5

## 0.5.4

### Patch Changes

- [`cea8c3d`](https://github.com/getflip/swirl/commit/cea8c3dbd682f1fff87bba58e6c2fa6ad35ef8f0)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Tweak flip-console-layout styles

- Updated dependencies
  [[`cea8c3d`](https://github.com/getflip/swirl/commit/cea8c3dbd682f1fff87bba58e6c2fa6ad35ef8f0)]:
  - @getflip/swirl-components@0.6.4

## 0.5.3

### Patch Changes

- [`2e3b247`](https://github.com/getflip/swirl/commit/2e3b247477ecd6a79b84589c14dec1dafce29081)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Integrate new Web Component(s)

- Updated dependencies
  [[`2e3b247`](https://github.com/getflip/swirl/commit/2e3b247477ecd6a79b84589c14dec1dafce29081)]:
  - @getflip/swirl-components@0.6.3

## 0.5.2

### Patch Changes

- [`cd48a4d`](https://github.com/getflip/swirl/commit/cd48a4da83285a5acd5458d0bada91dddd5569f1)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Integrate Web Component fixes

- Updated dependencies
  [[`b617944`](https://github.com/getflip/swirl/commit/b617944e53302c3debcb14d0ce88b7662ebcc341),
  [`be00063`](https://github.com/getflip/swirl/commit/be00063b5d2287e2fa0b06cea2703cc6df048570)]:
  - @getflip/swirl-components@0.6.2

## 0.5.1

### Patch Changes

- [`17b4860`](https://github.com/getflip/swirl/commit/17b4860e6c59fe977aec5d99c46033bf593768e0)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Integrate Web Component fixes

- Updated dependencies
  [[`2fc8d22`](https://github.com/getflip/swirl/commit/2fc8d22ec83a533cb83607695ba3fc3530b3f71f),
  [`c9a915c`](https://github.com/getflip/swirl/commit/c9a915c340779878ca2ebd6fc0303b7bcb4cb761),
  [`819b199`](https://github.com/getflip/swirl/commit/819b1991e0bc955a2d794bcabb88a6a3b05213d6)]:
  - @getflip/swirl-components@0.6.1

## 0.5.0

### Minor Changes

- [#90](https://github.com/getflip/swirl/pull/90)
  [`fa49029`](https://github.com/getflip/swirl/commit/fa49029c5295ab3addeba4b5387c94ad90d66413)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Integrate new Web Components and
  changes

### Patch Changes

- Updated dependencies
  [[`39293b3`](https://github.com/getflip/swirl/commit/39293b3ef6bc543dc41a9e87eded489624a18118),
  [`39293b3`](https://github.com/getflip/swirl/commit/39293b3ef6bc543dc41a9e87eded489624a18118),
  [`39293b3`](https://github.com/getflip/swirl/commit/39293b3ef6bc543dc41a9e87eded489624a18118),
  [`fa49029`](https://github.com/getflip/swirl/commit/fa49029c5295ab3addeba4b5387c94ad90d66413),
  [`39293b3`](https://github.com/getflip/swirl/commit/39293b3ef6bc543dc41a9e87eded489624a18118)]:
  - @getflip/swirl-components@0.6.0

## 0.4.0

### Minor Changes

- [`876ea86`](https://github.com/getflip/swirl/commit/876ea867b1c9cc7c0345b5e9d0526e1953f1a0b5)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Integrate new Web Components and
  changes

### Patch Changes

- Updated dependencies
  [[`e78912d`](https://github.com/getflip/swirl/commit/e78912d48c46f9946664fca0856a89ffd6f53748),
  [`db12ab7`](https://github.com/getflip/swirl/commit/db12ab70210020b253017b668ae2b4f51714c384),
  [`b72f021`](https://github.com/getflip/swirl/commit/b72f021d6db18b9d15d0643da524bf9ab7831326),
  [`879eeea`](https://github.com/getflip/swirl/commit/879eeeae5ba2ec0622918ed925ddab4d70ea9d97),
  [`5e46815`](https://github.com/getflip/swirl/commit/5e468151aeb4714a300cf3fee6ef484f3d230d73),
  [`b9a50d8`](https://github.com/getflip/swirl/commit/b9a50d80be9132f0279a2e79371dcf592859f05a),
  [`1233d37`](https://github.com/getflip/swirl/commit/1233d37822adf67fa839d8beb172282cfc48e74e)]:
  - @getflip/swirl-components@0.5.0

## 0.3.0

### Minor Changes

- [`ceb8f14`](https://github.com/getflip/swirl/commit/ceb8f14445efa9d141070e719163bf6e2b902773)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Integrate new Web Components and
  changes

### Patch Changes

- Updated dependencies
  [[`69607f0`](https://github.com/getflip/swirl/commit/69607f061d62174d81a0d3c8c599709700ab14ac),
  [`c9431e8`](https://github.com/getflip/swirl/commit/c9431e81d9cde86b5e8d760bca04bb61a7769b21),
  [`1ade4b8`](https://github.com/getflip/swirl/commit/1ade4b8904cc8f0e88a89f20b434c549c7dea477),
  [`3a35e6f`](https://github.com/getflip/swirl/commit/3a35e6f3e5cf5f13316fc5c30de8f7c94bb3cdbd)]:
  - @getflip/swirl-components@0.4.0

## 0.2.1

### Patch Changes

- [`df216dc`](https://github.com/getflip/swirl/commit/df216dcea298fe88dc7bebef30de6b5a155fb791)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Fix flip-popover backdrop click

- Updated dependencies
  [[`2e0dfc5`](https://github.com/getflip/swirl/commit/2e0dfc5b282eaac27e0bd353987eb3da92438f08)]:
  - @getflip/swirl-components@0.3.1

## 0.2.0

### Minor Changes

- [`bd9b71b`](https://github.com/getflip/swirl/commit/bd9b71bd644909426abd0b00cf71fe1991dbf921)
  Thanks [@Sqrrl](https://github.com/Sqrrl)! - Add new component wrappers

### Patch Changes

- Updated dependencies
  [[`8d8ca6e`](https://github.com/getflip/swirl/commit/8d8ca6edbf0c5b6563272623f9f939d190767042),
  [`6cab655`](https://github.com/getflip/swirl/commit/6cab655ca05ed176c9d2c150e1dbe23a60b6018b),
  [`6cab655`](https://github.com/getflip/swirl/commit/6cab655ca05ed176c9d2c150e1dbe23a60b6018b),
  [`95106b9`](https://github.com/getflip/swirl/commit/95106b9961b4f1b579a75cbbec0fd925354ebf34),
  [`bac7373`](https://github.com/getflip/swirl/commit/bac73733ad8fe78b931391d6e693194f94f70e3a),
  [`c8cd99d`](https://github.com/getflip/swirl/commit/c8cd99d7dc7cb88f6d77fb3f2306ffc4d3eb593e),
  [`6aa8e9d`](https://github.com/getflip/swirl/commit/6aa8e9d7d4e8605120b5f983807caded8513024d),
  [`e2a82fd`](https://github.com/getflip/swirl/commit/e2a82fd35b155273df3de9399ee24f3b1d9f765e),
  [`9a8ec54`](https://github.com/getflip/swirl/commit/9a8ec5463b068ab59f9587370900fad2e22b7825),
  [`2d1ad6f`](https://github.com/getflip/swirl/commit/2d1ad6f63645e2d89aceef2c8188f42e5e67bd1f),
  [`6cab655`](https://github.com/getflip/swirl/commit/6cab655ca05ed176c9d2c150e1dbe23a60b6018b),
  [`0b0b52c`](https://github.com/getflip/swirl/commit/0b0b52c012fd99cdd34f74c9f9eee60e30099fda),
  [`ce579a1`](https://github.com/getflip/swirl/commit/ce579a16de416fa0a417d39a33e0705cbffc25cb),
  [`95106b9`](https://github.com/getflip/swirl/commit/95106b9961b4f1b579a75cbbec0fd925354ebf34),
  [`6aa8e9d`](https://github.com/getflip/swirl/commit/6aa8e9d7d4e8605120b5f983807caded8513024d),
  [`f67ac16`](https://github.com/getflip/swirl/commit/f67ac166fc4eb429fef411fc0f43c8d436cd05ca),
  [`95106b9`](https://github.com/getflip/swirl/commit/95106b9961b4f1b579a75cbbec0fd925354ebf34),
  [`8d8ca6e`](https://github.com/getflip/swirl/commit/8d8ca6edbf0c5b6563272623f9f939d190767042),
  [`5f21bb4`](https://github.com/getflip/swirl/commit/5f21bb42467c0b32e4311db6ef46ff199b4068f0),
  [`95106b9`](https://github.com/getflip/swirl/commit/95106b9961b4f1b579a75cbbec0fd925354ebf34),
  [`e3f116b`](https://github.com/getflip/swirl/commit/e3f116b329fbfba740473158ba4fcac0a8a69c41),
  [`1601293`](https://github.com/getflip/swirl/commit/1601293635db5c1d54d53195d9cd46289578ba75),
  [`a63bcef`](https://github.com/getflip/swirl/commit/a63bcef66d5a4f71d941beabed58dbed7fa66f27)]:
  - @getflip/swirl-components@0.3.0

## 0.1.1

### Patch Changes

- Updated dependencies
  [[`0a0e632`](https://github.com/getflip/swirl/commit/0a0e63204f1e29aec56cf6e1466a2f0d79a4f8f0),
  [`388dc25`](https://github.com/getflip/swirl/commit/388dc25a0bec10cf984e888c8ad84180719587c1),
  [`388dc25`](https://github.com/getflip/swirl/commit/388dc25a0bec10cf984e888c8ad84180719587c1),
  [`3ff5680`](https://github.com/getflip/swirl/commit/3ff568005639c0a016b55eff5042fb75ca606907),
  [`388dc25`](https://github.com/getflip/swirl/commit/388dc25a0bec10cf984e888c8ad84180719587c1)]:
  - @getflip/swirl-components@0.2.0

## 0.1.0

### Minor Changes

- [`dd8a8da`](https://github.com/getflip/swirl/commit/dd8a8dac1330b90f2e5d5bf4f5c620567ae20652) -
  Initial release of the Angular Web Component bindings

### Patch Changes

- Updated dependencies
  [[`517b798`](https://github.com/getflip/swirl/commit/517b798c855e846fc1eec00c10065657b0f783d0),
  [`302b317`](https://github.com/getflip/swirl/commit/302b3170193e120f77fc521c55cdee2eb4a66afc),
  [`4b2154c`](https://github.com/getflip/swirl/commit/4b2154c0d9b2be2103af2653e9af819f2ca177aa),
  [`ac04694`](https://github.com/getflip/swirl/commit/ac04694410f92cc4565044608b2aba2499b497a3),
  [`9f2745f`](https://github.com/getflip/swirl/commit/9f2745f6e5704b307b80c2336f5cc735fd1e7ca4),
  [`18755a0`](https://github.com/getflip/swirl/commit/18755a037a91aeb7955c34f3d49761f9936d3719),
  [`517b798`](https://github.com/getflip/swirl/commit/517b798c855e846fc1eec00c10065657b0f783d0),
  [`ac04694`](https://github.com/getflip/swirl/commit/ac04694410f92cc4565044608b2aba2499b497a3),
  [`7a52331`](https://github.com/getflip/swirl/commit/7a5233194c414b39f4d6cc0b8fdcb9a73043e5a4),
  [`9faca31`](https://github.com/getflip/swirl/commit/9faca31ca4a30ac8c8d73fa4200c002b538bc4f7),
  [`aa792f6`](https://github.com/getflip/swirl/commit/aa792f60ba061e34ae3be2fc1adc054b91baf2b5),
  [`25a783f`](https://github.com/getflip/swirl/commit/25a783fc16548fdb4e1e05f06370b1ebb8e9c270),
  [`28b4b39`](https://github.com/getflip/swirl/commit/28b4b39d61519500e7b0b031115b205ede57944c),
  [`985d8ef`](https://github.com/getflip/swirl/commit/985d8ef9b8d37801541d97289eb7da7e7efecba5),
  [`887460b`](https://github.com/getflip/swirl/commit/887460b7bd369c947c5791e41419889f19762ea7),
  [`517b798`](https://github.com/getflip/swirl/commit/517b798c855e846fc1eec00c10065657b0f783d0),
  [`a0c0062`](https://github.com/getflip/swirl/commit/a0c00620bf8192251193e2553420b6feb553e360),
  [`ac04694`](https://github.com/getflip/swirl/commit/ac04694410f92cc4565044608b2aba2499b497a3),
  [`ac04694`](https://github.com/getflip/swirl/commit/ac04694410f92cc4565044608b2aba2499b497a3),
  [`aa14b4c`](https://github.com/getflip/swirl/commit/aa14b4c0088413939e393e8acfe8a46bbec6f181),
  [`85d5008`](https://github.com/getflip/swirl/commit/85d50080c01ee3a3c54677d3ba50fbfbd4c5a487),
  [`55bc104`](https://github.com/getflip/swirl/commit/55bc104729845bbe529e22709935e9bb79368c77),
  [`9508971`](https://github.com/getflip/swirl/commit/9508971eb38f0f2be283b413db1eeda7fd5ce466),
  [`20e2d9b`](https://github.com/getflip/swirl/commit/20e2d9bb7a94e7e0a1844edd2f6715bd40d10a65),
  [`2d5459b`](https://github.com/getflip/swirl/commit/2d5459b566a4c1d4d1eaf5ccec89461ff00b8101),
  [`bcbb1d4`](https://github.com/getflip/swirl/commit/bcbb1d4e491cfe9e428b67ca85e9a33741e9eac6),
  [`2eaedb2`](https://github.com/getflip/swirl/commit/2eaedb2487dacd2d914c0543f313103c9de55f9e),
  [`d757d9e`](https://github.com/getflip/swirl/commit/d757d9e814d88fa58f7359170ef025985d9d08c9)]:
  - @getflip/swirl-components@0.1.0
