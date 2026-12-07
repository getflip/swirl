import { newSpecPage } from "@stencil/core/testing";
import { SwirlDataCell } from "../swirl-data-cell/swirl-data-cell";
import { SwirlDataCellStack } from "./swirl-data-cell-stack";

let mutationCallbacks: MutationCallback[] = [];

(global as any).MutationObserver = class {
  constructor(private callback: MutationCallback) {}
  disconnect() {
    mutationCallbacks = mutationCallbacks.filter((cb) => cb !== this.callback);
  }
  observe() {
    mutationCallbacks.push(this.callback);
  }
};

const notifyMutationObservers = () =>
  mutationCallbacks.forEach((callback) => callback([], undefined));

describe("swirl-data-cell-stack", () => {
  it("renders with label and description", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCellStack],
      html: `<swirl-data-cell-stack label="User Information" description="Basic user details"></swirl-data-cell-stack>`,
    });

    const stack = page.root.shadowRoot.querySelector(".data-cell-stack");
    expect(stack?.getAttribute("role")).toBe("group");

    const header = page.root.shadowRoot.querySelector(
      "header.data-cell-stack__header"
    );
    expect(header).toBeTruthy();
    expect(header?.getAttribute("id")).toMatch(/^data-cell-stack-header-/);

    const label = page.root.shadowRoot.querySelector(
      "h3.data-cell-stack__label"
    );
    expect(label?.textContent).toBe("User Information");
    expect(label?.getAttribute("id")).toMatch(
      /^data-cell-stack-header-.*-label$/
    );

    const description = page.root.shadowRoot.querySelector(
      "p.data-cell-stack__description"
    );
    expect(description?.textContent).toBe("Basic user details");
    expect(description?.getAttribute("id")).toMatch(
      /^data-cell-stack-header-.*-description$/
    );

    const cells = page.root.shadowRoot.querySelector(".data-cell-stack__cells");
    expect(cells?.getAttribute("role")).toBe("list");
    expect(cells?.getAttribute("aria-labelledby")).toMatch(
      /^data-cell-stack-header-.*-label$/
    );
    expect(cells?.getAttribute("aria-describedby")).toMatch(
      /^data-cell-stack-header-.*-description$/
    );
  });

  it("renders with label only", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCellStack],
      html: `<swirl-data-cell-stack label="User Information"></swirl-data-cell-stack>`,
    });

    const header = page.root.shadowRoot.querySelector(
      "header.data-cell-stack__header"
    );
    expect(header).toBeTruthy();

    const label = page.root.shadowRoot.querySelector(
      "h3.data-cell-stack__label"
    );
    expect(label?.textContent).toBe("User Information");
    expect(label?.getAttribute("id")).toMatch(
      /^data-cell-stack-header-.*-label$/
    );

    const cells = page.root.shadowRoot.querySelector(".data-cell-stack__cells");
    expect(cells?.getAttribute("aria-labelledby")).toMatch(
      /^data-cell-stack-header-.*-label$/
    );
  });

  it("renders with description only", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCellStack],
      html: `<swirl-data-cell-stack description="Basic user details"></swirl-data-cell-stack>`,
    });

    const header = page.root.shadowRoot.querySelector(
      "header.data-cell-stack__header"
    );
    expect(header).toBeTruthy();

    const description = page.root.shadowRoot.querySelector(
      "p.data-cell-stack__description"
    );
    expect(description?.textContent).toBe("Basic user details");
    expect(description?.getAttribute("id")).toMatch(
      /^data-cell-stack-header-.*-description$/
    );

    const cells = page.root.shadowRoot.querySelector(".data-cell-stack__cells");
    expect(cells?.getAttribute("aria-describedby")).toMatch(
      /^data-cell-stack-header-.*-description$/
    );
  });

  it("hides label when hideLabel is true", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCellStack],
      html: `<swirl-data-cell-stack label="User Information" hide-label></swirl-data-cell-stack>`,
    });

    const label = page.root.shadowRoot.querySelector(
      "h3.data-cell-stack__label"
    );
    expect(label).toBeNull();
  });

  it("renders with CTA slot", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCellStack],
      html: `
        <swirl-data-cell-stack label="User Information">
          <swirl-button slot="cta" label="Edit"></swirl-button>
        </swirl-data-cell-stack>
      `,
    });

    const dataCellStack =
      page.root.shadowRoot.querySelector(".data-cell-stack");
    expect(
      dataCellStack?.classList.contains("data-cell-stack--has-cta")
    ).toBeTruthy();

    const cta = page.root.shadowRoot.querySelector(".data-cell-stack__cta");
    expect(cta).toBeTruthy();
  });

  it("shows a CTA that is added after the first render", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCellStack],
      html: `<swirl-data-cell-stack label="User Information"></swirl-data-cell-stack>`,
    });

    expect(
      page.root.shadowRoot.querySelector(".data-cell-stack__cta")
    ).toBeNull();

    const button = page.doc.createElement("swirl-button");
    button.setAttribute("slot", "cta");
    page.root.appendChild(button);
    notifyMutationObservers();
    await page.waitForChanges();

    expect(
      page.root.shadowRoot
        .querySelector(".data-cell-stack")
        .classList.contains("data-cell-stack--has-cta")
    ).toBeTruthy();
    expect(
      page.root.shadowRoot.querySelector(
        ".data-cell-stack__cta slot[name='cta']"
      )
    ).toBeTruthy();
  });

  it("removes the CTA area when the CTA is removed", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCellStack],
      html: `
        <swirl-data-cell-stack>
          <swirl-button slot="cta" label="Edit"></swirl-button>
        </swirl-data-cell-stack>
      `,
    });

    expect(
      page.root.shadowRoot.querySelector(".data-cell-stack__cta")
    ).toBeTruthy();

    page.root.querySelector('[slot="cta"]').remove();
    notifyMutationObservers();
    await page.waitForChanges();

    expect(
      page.root.shadowRoot.querySelector(".data-cell-stack__cta")
    ).toBeNull();
    expect(
      page.root.shadowRoot.querySelector(".data-cell-stack__header")
    ).toBeNull();
  });

  it("renders without header when no label or description", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCellStack],
      html: `<swirl-data-cell-stack></swirl-data-cell-stack>`,
    });

    const header = page.root.shadowRoot.querySelector(
      ".data-cell-stack__header"
    );
    expect(header).toBeNull();
  });

  it("renders cells slot", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell, SwirlDataCellStack],
      html: `
        <swirl-data-cell-stack>
          <swirl-data-cell label="Name" value="John Doe"></swirl-data-cell>
        </swirl-data-cell-stack>
      `,
    });

    const cells = page.root.shadowRoot.querySelector(".data-cell-stack__cells");
    expect(cells).toBeTruthy();
    expect(cells?.getAttribute("role")).toBe("list");

    const dataCell = page.root.querySelector("swirl-data-cell");
    expect(dataCell?.getAttribute("role")).toBe("listitem");
  });

  it("should warn if provided with unallowed children", async () => {
    const spy = jest.fn();
    global.console.warn = spy;

    const page = await newSpecPage({
      components: [SwirlDataCellStack],
      html: `
        <swirl-data-cell-stack>
          <div>Invalid child</div>
        </swirl-data-cell-stack>
      `,
    });

    // Trigger slotchange event
    const slot = page.root.shadowRoot.querySelector("slot");
    if (slot) {
      slot.dispatchEvent(new Event("slotchange"));
      await page.waitForChanges();
    }

    expect(spy).toHaveBeenCalledWith(
      "[SwirlDataCellStack] Only swirl-data-cell elements are allowed as direct children."
    );
  });

  it("should not warn if all children are swirl-data-cell elements", async () => {
    const spy = jest.fn();
    global.console.warn = spy;

    const page = await newSpecPage({
      components: [SwirlDataCellStack],
      html: `
        <swirl-data-cell-stack>
          <swirl-data-cell label="Name" value="John Doe"></swirl-data-cell>
          <swirl-data-cell label="Email" value="john@example.com"></swirl-data-cell>
        </swirl-data-cell-stack>
      `,
    });

    // Trigger slotchange event
    const slot = page.root.shadowRoot.querySelector("slot");
    if (slot) {
      slot.dispatchEvent(new Event("slotchange"));
      await page.waitForChanges();
    }

    expect(spy).not.toHaveBeenCalled();
  });
});
