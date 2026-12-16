---
"@getflip/swirl-components": patch
"@getflip/swirl-components-angular": patch
"@getflip/swirl-components-react": patch
---

Upgrade pdfjs-dist to 6.4.299 to fix security vulnerabilities. Apps that serve
the PDF worker and wasm files themselves must deploy the new files from
`dist/components/assets/pdfjs`.
