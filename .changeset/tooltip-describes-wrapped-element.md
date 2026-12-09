---
"@getflip/swirl-components": patch
"@getflip/swirl-components-angular": patch
"@getflip/swirl-components-react": patch
---

Fix swirl-tooltip content not being read out by screen readers for the element
it wraps. Remove workarounds that point `swirlAriaDescribedby` at a copy of the
tooltip text, or screen readers read it twice.
