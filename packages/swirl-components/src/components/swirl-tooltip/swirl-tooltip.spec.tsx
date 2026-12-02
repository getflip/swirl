import { newSpecPage } from "@stencil/core/testing";

import { SwirlTooltip } from "./swirl-tooltip";

const expectedVisible = `
<span class="tooltip tooltip--actual-placement-undefined tooltip--intent-default tooltip--visible">
  <span aria-describedby="tooltip" class="tooltip__reference">
    <slot></slot>
  </span>
  <span class="tooltip__popper" popover="manual" style="max-width: 17.5rem;">
    <span class="tooltip__bubble" id="tooltip" part="tooltip__bubble" role="tooltip">
      <span class="tooltip__content">
        Tooltip
      </span>
    </span>
    <span class="tooltip__arrow" style="visibility: visible;"></span>
  </span>
</span>`;

const expectedHidden = `
<span class="tooltip tooltip--actual-placement-bottom tooltip--intent-default">
  <span aria-describedby="tooltip" class="tooltip__reference">
    <slot></slot>
  </span>
  <span class="tooltip__popper" popover="manual" style="max-width: 17.5rem; top: 0px; left: NaNpx;">
    <span class="tooltip__arrow" style="visibility: hidden;"></span>
  </span>
</span>`;

describe("swirl-tooltip", () => {
  beforeAll(() => {
    class ResizeObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
    }

    global.ResizeObserver = ResizeObserver;
  });

  it("renders the reference", async () => {
    const page = await newSpecPage({
      components: [SwirlTooltip],
      html: `<swirl-tooltip content="Tooltip" position="top"><swirl-button label="Trigger"></swirl-button></swirl-tooltip>`,
    });

    expect(page.root.children[0]).toEqualHtml(
      '<swirl-button label="Trigger"></swirl-button>'
    );
  });

  it("shows/hides the positioned popper on focus/blur", async () => {
    const page = await newSpecPage({
      components: [SwirlTooltip],
      html: `<swirl-tooltip content="Tooltip" delay="0" position="bottom"><swirl-button label="Trigger"></swirl-button></swirl-tooltip>`,
    });

    const referenceEl = page.root.shadowRoot.querySelector(
      ".tooltip__reference"
    ) as HTMLElement;

    referenceEl.matches = jest.fn(() => true);
    referenceEl.dispatchEvent(new FocusEvent("focusin"));

    page.waitForChanges();
    await new Promise((resolve) => setTimeout(resolve));

    expect(page.root.shadowRoot.innerHTML).toEqualHtml(expectedVisible);

    referenceEl.dispatchEvent(new FocusEvent("focusout"));

    page.waitForChanges();
    await new Promise((resolve) => setTimeout(resolve));

    expect(page.root.shadowRoot.innerHTML).toEqualHtml(expectedHidden);
  });

  it("does not show the tooltip on focus without :focus-visible", async () => {
    const page = await newSpecPage({
      components: [SwirlTooltip],
      html: `<swirl-tooltip content="Tooltip" delay="0" position="bottom"><swirl-button label="Trigger"></swirl-button></swirl-tooltip>`,
    });

    const referenceEl = page.root.shadowRoot.querySelector(
      ".tooltip__reference"
    ) as HTMLElement;

    referenceEl.matches = jest.fn(() => false);
    referenceEl.dispatchEvent(new FocusEvent("focusin"));

    page.waitForChanges();
    await new Promise((resolve) => setTimeout(resolve));

    expect(page.root.shadowRoot.querySelector(".tooltip--visible")).toBeNull();
  });

  it("shows/hides the positioned popper on mouseenter/mouseleave", async () => {
    const page = await newSpecPage({
      components: [SwirlTooltip],
      html: `<swirl-tooltip content="Tooltip" delay="0" position="bottom"><swirl-button label="Trigger"></swirl-button></swirl-tooltip>`,
    });

    page.root.dispatchEvent(new MouseEvent("mouseenter"));

    // wait for delay
    await new Promise((resolve) => setTimeout(resolve));

    page.waitForChanges();
    await new Promise((resolve) => setTimeout(resolve));

    expect(page.root.shadowRoot.innerHTML).toEqualHtml(expectedVisible);

    page.root.dispatchEvent(new MouseEvent("mouseleave"));

    page.waitForChanges();
    await new Promise((resolve) => setTimeout(resolve));

    expect(page.root.shadowRoot.innerHTML).toEqualHtml(expectedHidden);
  });

  it("should not show tooltip on hover when trigger doesn't include 'hover'", async () => {
    const page = await newSpecPage({
      components: [SwirlTooltip],
      html: `<swirl-tooltip content="Tooltip" delay="0" position="bottom"><swirl-button label="Trigger"></swirl-button></swirl-tooltip>`,
    });

    page.root.trigger = ["focus"];
    await page.waitForChanges();

    page.root.dispatchEvent(new MouseEvent("mouseenter"));

    page.waitForChanges();
    await new Promise((resolve) => setTimeout(resolve));

    expect(page.root.shadowRoot.querySelector(".tooltip--visible")).toBeNull();
  });

  it("should not show tooltip on focus when trigger doesn't include 'focus'", async () => {
    const page = await newSpecPage({
      components: [SwirlTooltip],
      html: `<swirl-tooltip content="Tooltip" delay="0" position="bottom"><swirl-button label="Trigger"></swirl-button></swirl-tooltip>`,
    });

    page.root.trigger = ["hover"];
    await page.waitForChanges();

    const referenceEl = page.root.shadowRoot.querySelector(
      ".tooltip__reference"
    ) as HTMLElement;

    referenceEl.dispatchEvent(new FocusEvent("focusin"));

    page.waitForChanges();
    await new Promise((resolve) => setTimeout(resolve));

    expect(page.root.shadowRoot.querySelector(".tooltip--visible")).toBeNull();
  });

  it("respects the max-width setting", async () => {
    const page = await newSpecPage({
      components: [SwirlTooltip],
      html: `<swirl-tooltip content="Tooltip"><swirl-button label="Trigger"></swirl-button></swirl-tooltip>`,
    });

    expect(
      page.root.shadowRoot.querySelector<HTMLElement>(".tooltip__popper").style
        .maxWidth
    ).toBe("17.5rem");

    page.root.setAttribute("max-width", "10rem");
    await page.waitForChanges();

    expect(
      page.root.shadowRoot.querySelector<HTMLElement>(".tooltip__popper").style
        .maxWidth
    ).toBe("10rem");
  });

  it("renders with intent", async () => {
    const page = await newSpecPage({
      components: [SwirlTooltip],
      html: `<swirl-tooltip content="Tooltip" intent="default"><swirl-button label="Trigger"></swirl-button></swirl-tooltip>`,
    });

    expect(
      page.root.shadowRoot.querySelector("tooltip--intent-default")
    ).toBeDefined();

    page.root.intent = "primary";
    await page.waitForChanges();

    expect(
      page.root.shadowRoot.querySelector("tooltip--intent-primary")
    ).toBeDefined();
  });

  describe("content rendering", () => {
    const markup = `<b>x</b><img src="x" onerror="window.__swirlTooltipXss = 1">`;

    const showTooltip = async (page) => {
      const referenceEl = page.root.shadowRoot.querySelector(
        ".tooltip__reference"
      ) as HTMLElement;

      referenceEl.matches = jest.fn(() => true);
      referenceEl.dispatchEvent(new FocusEvent("focusin"));

      await page.waitForChanges();
      await new Promise((resolve) => setTimeout(resolve));
      await page.waitForChanges();

      return page.root.shadowRoot.querySelector(
        ".tooltip__content"
      ) as HTMLElement;
    };

    afterEach(() => {
      delete (window as any).__swirlTooltipXss;
    });

    it("renders content as plain text by default", async () => {
      const page = await newSpecPage({
        components: [SwirlTooltip],
        html: `<swirl-tooltip delay="0"><swirl-button label="Trigger"></swirl-button></swirl-tooltip>`,
      });

      page.root.content = markup;
      await page.waitForChanges();

      const contentEl = await showTooltip(page);

      expect(contentEl.querySelector("b")).toBeNull();
      expect(contentEl.querySelector("img")).toBeNull();
      expect(contentEl.textContent).toBe(markup);
      expect((window as any).__swirlTooltipXss).toBeUndefined();
    });

    it("renders content as HTML with allowHtml", async () => {
      const page = await newSpecPage({
        components: [SwirlTooltip],
        html: `<swirl-tooltip allow-html="true" delay="0"><swirl-button label="Trigger"></swirl-button></swirl-tooltip>`,
      });

      page.root.content = "<b>x</b> text";
      await page.waitForChanges();

      const contentEl = await showTooltip(page);

      expect(contentEl.querySelector("b")?.textContent).toBe("x");
      expect(contentEl.textContent).toBe("x text");
    });
  });
});
