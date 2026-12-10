import { newSpecPage } from "@stencil/core/testing";

import { SwirlButton } from "../swirl-button/swirl-button";
import { SwirlTooltip } from "./swirl-tooltip";

const expectedVisible = `
<span class="tooltip tooltip--actual-placement-undefined tooltip--intent-default tooltip--visible">
  <span class="tooltip__reference">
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
  <span class="tooltip__reference">
    <slot></slot>
  </span>
  <span class="tooltip__popper" popover="manual" style="max-width: 17.5rem; top: 0px; left: NaNpx;">
    <span class="tooltip__arrow" style="visibility: hidden;"></span>
  </span>
</span>`;

const mutationCallbacks: MutationCallback[] = [];

(global as any).MutationObserver = class {
  constructor(callback: MutationCallback) {
    mutationCallbacks.push(callback);
  }
  disconnect() {}
  observe() {}
};

const notifyMutationObservers = () =>
  mutationCallbacks.forEach((callback) => callback([], undefined));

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

    const descriptionId = page.root.lastElementChild.id;

    expect(page.root.children[0]).toEqualHtml(
      `<swirl-button aria-describedby="${descriptionId}" label="Trigger"></swirl-button>`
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

  describe("description", () => {
    it("describes a wrapped swirl-button with the content", async () => {
      const page = await newSpecPage({
        components: [SwirlTooltip, SwirlButton],
        html: `<swirl-tooltip content="You don't have permission"><swirl-button label="Edit" swirl-aria-disabled="true"></swirl-button></swirl-tooltip>`,
      });

      await page.waitForChanges();

      const descriptionEl = page.root.lastElementChild as HTMLElement;

      expect(descriptionEl.hidden).toBe(true);
      expect(descriptionEl.textContent).toBe("You don't have permission");
      expect(
        page.root.querySelector("button").getAttribute("aria-describedby")
      ).toBe(descriptionEl.id);
    });

    it("keeps own descriptions and follows content and active", async () => {
      const page = await newSpecPage({
        components: [SwirlTooltip],
        html: `<swirl-tooltip content="Reason"><button aria-describedby="hint">Edit</button></swirl-tooltip>`,
      });

      const buttonEl = page.root.querySelector("button");
      const descriptionEl = page.root.lastElementChild as HTMLElement;

      expect(buttonEl.getAttribute("aria-describedby")).toBe(
        `hint ${descriptionEl.id}`
      );

      page.root.content = "New reason";
      await page.waitForChanges();

      expect(descriptionEl.textContent).toBe("New reason");

      page.root.active = false;
      await page.waitForChanges();

      expect(buttonEl.getAttribute("aria-describedby")).toBe("hint");
      expect(descriptionEl.isConnected).toBe(false);
    });

    it("uses the text of HTML content", async () => {
      const page = await newSpecPage({
        components: [SwirlTooltip],
        html: `<swirl-tooltip allow-html="true"><button>Edit</button></swirl-tooltip>`,
      });

      page.root.content = "<b>NEW:</b> Reason";
      await page.waitForChanges();

      expect(page.root.lastElementChild.textContent).toBe("NEW: Reason");
    });

    it("separates lines of HTML content", async () => {
      const page = await newSpecPage({
        components: [SwirlTooltip],
        html: `<swirl-tooltip allow-html="true"><button>Edit</button></swirl-tooltip>`,
      });

      page.root.content = "Line one<br>Line two<p>Line three</p>";
      await page.waitForChanges();

      expect(page.root.lastElementChild.textContent).toBe(
        "Line one Line two Line three"
      );
    });

    it("compares the content with the name after both changed", async () => {
      const page = await newSpecPage({
        components: [SwirlTooltip],
        html: `<swirl-tooltip content="Collapse"><button>Collapse</button></swirl-tooltip>`,
      });

      const buttonEl = page.root.querySelector("button");

      page.root.content = "Expand";
      buttonEl.textContent = "Expand";
      await page.waitForChanges();

      expect(page.root.children.length).toBe(1);
      expect(buttonEl.hasAttribute("aria-describedby")).toBe(false);
    });

    it("restores the description after swirlAriaDescribedby is overwritten", async () => {
      const page = await newSpecPage({
        components: [SwirlTooltip, SwirlButton],
        html: `<swirl-tooltip content="Reason"><swirl-button label="Edit"></swirl-button></swirl-tooltip>`,
      });

      await page.waitForChanges();

      const swirlButtonEl = page.root.querySelector("swirl-button");
      const descriptionId = page.root.lastElementChild.id;

      swirlButtonEl.swirlAriaDescribedby = "hint";
      await page.waitForChanges();
      notifyMutationObservers();
      await page.waitForChanges();

      expect(
        page.root.querySelector("button").getAttribute("aria-describedby")
      ).toBe(`hint ${descriptionId}`);
    });

    it("does not repeat the name of the wrapped element", async () => {
      const page = await newSpecPage({
        components: [SwirlTooltip, SwirlButton],
        html: `<swirl-tooltip content="Edit"><swirl-button hide-label="true" icon="<swirl-icon-edit></swirl-icon-edit>" label="Edit"></swirl-button></swirl-tooltip>`,
      });

      await page.waitForChanges();

      expect(page.root.children.length).toBe(1);
      expect(
        page.root.querySelector("button").hasAttribute("aria-describedby")
      ).toBe(false);
    });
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
