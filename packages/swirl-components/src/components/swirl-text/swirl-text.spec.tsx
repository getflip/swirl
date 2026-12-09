import { newSpecPage } from "@stencil/core/testing";

import { SwirlText } from "./swirl-text";

describe("swirl-text", () => {
  it("renders text with props", async () => {
    const page = await newSpecPage({
      components: [SwirlText],
      html: `
        <swirl-text align="center" color="critical" font-style="italic" size="lg" weight="medium">
          Est, odio dis scelerisque risus sagittis lorem rhoncus. Vivamus tristique
          habitant vitae cursus nisl. Sed adipiscing proin suspendisse aliquam
          maecenas faucibus mauris purus. Tortor ut habitant erat adipiscing nulla
          pretium, cursus tortor. Amet viverra et platea lacus, nec molestie
          tincidunt.
        </swirl-text>
      `,
    });

    expect(page.root).toEqualHtml(`
      <swirl-text align="center" color="critical" font-style="italic" size="lg" weight="medium">
        <p class="text text--align-center text--color-critical text--font-family-text text--font-style-italic text--responsive text--size-lg text--truncate-direction-end text--weight-medium" style="white-space: normal;">
          Est, odio dis scelerisque risus sagittis lorem rhoncus. Vivamus tristique habitant vitae cursus nisl. Sed adipiscing proin suspendisse aliquam maecenas faucibus mauris purus. Tortor ut habitant erat adipiscing nulla pretium, cursus tortor. Amet viverra et platea lacus, nec molestie tincidunt.
        </p>
      </swirl-text>
    `);
  });

  it("renders with passes tag", async () => {
    const page = await newSpecPage({
      components: [SwirlText],
      html: `
        <swirl-text as="span">
          Est, odio dis scelerisque risus sagittis lorem rhoncus. Vivamus tristique
          habitant vitae cursus nisl. Sed adipiscing proin suspendisse aliquam
          maecenas faucibus mauris purus. Tortor ut habitant erat adipiscing nulla
          pretium, cursus tortor. Amet viverra et platea lacus, nec molestie
          tincidunt.
        </swirl-text>
      `,
    });

    expect(page.root).toEqualHtml(`
      <swirl-text as="span">
        <span class="text text--align-start text--color-default text--font-family-text text--font-style-normal text--responsive text--size-base text--truncate-direction-end text--weight-normal" style="white-space: normal;">
          Est, odio dis scelerisque risus sagittis lorem rhoncus. Vivamus tristique habitant vitae cursus nisl. Sed adipiscing proin suspendisse aliquam maecenas faucibus mauris purus. Tortor ut habitant erat adipiscing nulla pretium, cursus tortor. Amet viverra et platea lacus, nec molestie tincidunt.
        </span>
      </swirl-text>
    `);
  });

  it("renders with info color", async () => {
    const page = await newSpecPage({
      components: [SwirlText],
      html: `<swirl-text color="info">Info text</swirl-text>`,
    });

    expect(page.root).toEqualHtml(`
      <swirl-text color="info">
        <p class="text text--align-start text--color-info text--font-family-text text--font-style-normal text--responsive text--size-base text--truncate-direction-end text--weight-normal" style="white-space: normal;">
          Info text
        </p>
      </swirl-text>
    `);
  });
});
