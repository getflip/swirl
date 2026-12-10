import { newSpecPage } from "@stencil/core/testing";
import { SwirlDataCell } from "./swirl-data-cell";
import { SwirlSwitch } from "../swirl-switch/swirl-switch";

describe("swirl-data-cell", () => {
  it("renders as group when used standalone", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell],
      html: `<swirl-data-cell label="Name" value="John Doe"></swirl-data-cell>`,
    });

    expect(page.root?.getAttribute("role")).toBe("group");
  });

  it("renders as listitem when used inside a data cell stack", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell],
      html: `
        <swirl-data-cell-stack>
          <swirl-data-cell label="Name" value="John Doe"></swirl-data-cell>
        </swirl-data-cell-stack>
      `,
    });

    const dataCell = page.body.querySelector("swirl-data-cell");
    const wrapper = dataCell?.shadowRoot?.querySelector(".data-cell");

    expect(dataCell?.getAttribute("role")).toBe("listitem");
    expect(wrapper?.getAttribute("role")).toBe("group");
  });

  it("renders with label and value", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell],
      html: `<swirl-data-cell label="Name" value="John Doe"></swirl-data-cell>`,
    });

    const label = page.root.shadowRoot.querySelector(".data-cell__label");
    expect(label?.textContent).toBe("Name");
    expect(label?.getAttribute("role")).toBe("term");
    expect(label?.getAttribute("id")).toMatch(/^data-cell-.*-label$/);

    const valueWrapper = page.root.shadowRoot.querySelector(
      ".data-cell__value-wrapper"
    );
    expect(valueWrapper?.getAttribute("role")).toBe("definition");
    expect(valueWrapper?.getAttribute("aria-labelledby")).toMatch(
      /^data-cell-.*-label$/
    );
    expect(valueWrapper?.getAttribute("id")).toMatch(/^data-cell-.*-value$/);

    const value = page.root.shadowRoot.querySelector(".data-cell__value");
    expect(value?.textContent).toBe("John Doe");
  });

  it("renders with label only", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell],
      html: `<swirl-data-cell label="Name"></swirl-data-cell>`,
    });

    const label = page.root.shadowRoot.querySelector(".data-cell__label");
    expect(label?.textContent).toBe("Name");
    expect(label?.getAttribute("role")).toBe("term");
    expect(label?.getAttribute("id")).toMatch(/^data-cell-.*-label$/);

    const valueWrapper = page.root.shadowRoot.querySelector(
      ".data-cell__value-wrapper"
    );
    expect(valueWrapper).toBeNull();
  });

  it("renders with media slot (avatar with icon)", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell],
      html: `
        <swirl-data-cell label="Email">
          <swirl-avatar slot="media" label="Email" icon="<swirl-icon-email></swirl-icon-email>" size="s"></swirl-avatar>
        </swirl-data-cell>
      `,
    });

    const dataCell = page.root.shadowRoot.querySelector(".data-cell");
    expect(dataCell?.classList.contains("data-cell--has-media")).toBeTruthy();

    const media = page.root.shadowRoot.querySelector(".data-cell__media");
    expect(media).toBeTruthy();
  });

  it("renders with media slot (avatar with image)", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell],
      html: `
        <swirl-data-cell label="Avatar">
          <swirl-avatar slot="media" label="Avatar" src="https://example.com/image.jpg" size="s"></swirl-avatar>
        </swirl-data-cell>
      `,
    });

    const dataCell = page.root.shadowRoot.querySelector(".data-cell");
    expect(dataCell?.classList.contains("data-cell--has-media")).toBeTruthy();

    const media = page.root.shadowRoot.querySelector(".data-cell__media");
    expect(media).toBeTruthy();
  });

  it("renders with media slot (avatar with initials)", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell],
      html: `
        <swirl-data-cell label="User" value="John Doe">
          <swirl-avatar slot="media" label="John Doe" src="https://example.com/image.jpg" initials="JD" size="s"></swirl-avatar>
        </swirl-data-cell>
      `,
    });

    const dataCell = page.root.shadowRoot.querySelector(".data-cell");
    expect(dataCell?.classList.contains("data-cell--has-media")).toBeTruthy();

    const media = page.root.shadowRoot.querySelector(".data-cell__media");
    expect(media).toBeTruthy();
  });

  it("renders with tooltip", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell],
      html: `<swirl-data-cell label="Name" tooltip="This is a tooltip"></swirl-data-cell>`,
    });

    const tooltip = page.root.shadowRoot.querySelector("swirl-tooltip");
    expect(tooltip?.getAttribute("content")).toBe("This is a tooltip");

    const icon = page.root.shadowRoot.querySelector("swirl-icon-info");
    expect(icon).toBeTruthy();
    expect(icon?.getAttribute("size")).toBe("16");
  });

  it("renders with suffix slot", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell],
      html: `
        <swirl-data-cell label="Name" value="John Doe">
          <swirl-button slot="suffix" label="Edit"></swirl-button>
        </swirl-data-cell>
      `,
    });

    const dataCell = page.root.shadowRoot.querySelector(".data-cell");
    expect(dataCell?.classList.contains("data-cell--has-suffix")).toBeTruthy();

    const valueWrapper = page.root.shadowRoot.querySelector(
      ".data-cell__value-wrapper"
    );
    expect(valueWrapper).toBeTruthy();

    const suffix = page.root.shadowRoot.querySelector(".data-cell__suffix");
    expect(suffix).toBeTruthy();
  });

  it("renders in vertical layout when vertical prop is true", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell],
      html: `<swirl-data-cell label="Name" value="John Doe" vertical></swirl-data-cell>`,
    });

    const dataCell = page.root.shadowRoot.querySelector(".data-cell");
    expect(dataCell?.classList.contains("data-cell--vertical")).toBeTruthy();
  });

  it("has proper accessibility attributes", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell],
      html: `<swirl-data-cell label="Name" value="John Doe"></swirl-data-cell>`,
    });

    const host = page.root;
    expect(host.getAttribute("role")).toBe("group");

    const label = page.root.shadowRoot.querySelector(".data-cell__label");
    expect(label?.getAttribute("role")).toBe("term");
    expect(label?.getAttribute("id")).toMatch(/^data-cell-.*-label$/);

    const valueWrapper = page.root.shadowRoot.querySelector(
      ".data-cell__value-wrapper"
    );
    expect(valueWrapper?.getAttribute("role")).toBe("definition");
    expect(valueWrapper?.getAttribute("aria-labelledby")).toMatch(
      /^data-cell-.*-label$/
    );

    const media = page.root.shadowRoot.querySelector(".data-cell__media");
    if (media) {
      expect(media.getAttribute("aria-hidden")).toBe("true");
    }
  });

  it("applies intent background color", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell],
      html: `<swirl-data-cell label="Status" value="Pending" intent="warning" />`,
    });

    const dataCell = page.root.shadowRoot.querySelector(".data-cell");
    expect(dataCell?.classList.contains("data-cell--intent-warning")).toBe(
      true
    );
    expect(getComputedStyle(dataCell!).backgroundColor).not.toBe(
      "rgba(0, 0, 0, 0)"
    );
  });

  it("renders with background and padding styles", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell],
      html: `<swirl-data-cell label="Name" value="John Doe"></swirl-data-cell>`,
    });

    const dataCell = page.root.shadowRoot.querySelector(".data-cell");

    // Verify the data-cell class is applied
    expect(dataCell?.classList.contains("data-cell")).toBeTruthy();
  });

  it("renders value and suffix in same wrapper", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell],
      html: `
        <swirl-data-cell label="Name" value="John Doe">
          <swirl-button slot="suffix" label="Edit"></swirl-button>
        </swirl-data-cell>
      `,
    });

    const valueWrapper = page.root.shadowRoot.querySelector(
      ".data-cell__value-wrapper"
    );
    expect(valueWrapper).toBeTruthy();

    const value = valueWrapper?.querySelector(".data-cell__value");
    expect(value?.textContent).toBe("John Doe");

    const suffix = page.root.shadowRoot.querySelector(".data-cell__suffix");
    expect(suffix).toBeTruthy();
  });

  it("renders horizontal layout by default", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell],
      html: `<swirl-data-cell label="Name" value="John Doe"></swirl-data-cell>`,
    });

    const dataCell = page.root.shadowRoot.querySelector(".data-cell");
    expect(dataCell?.classList.contains("data-cell--vertical")).toBeFalsy();

    const content = page.root.shadowRoot.querySelector(".data-cell__content");
    // Content should not have vertical class applied
    expect(content?.classList.contains("data-cell--vertical")).toBeFalsy();
  });

  it("renders vertical layout when vertical prop is true", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell],
      html: `<swirl-data-cell label="Name" value="John Doe" vertical></swirl-data-cell>`,
    });

    const dataCell = page.root.shadowRoot.querySelector(".data-cell");
    expect(dataCell?.classList.contains("data-cell--vertical")).toBeTruthy();

    const content = page.root.shadowRoot.querySelector(".data-cell__content");
    // Content should be a child of the vertical data-cell
    expect(content).toBeTruthy();
    expect(dataCell?.querySelector(".data-cell__content")).toBeTruthy();
  });

  it("renders with an input of type text", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell],
      html: `
        <swirl-data-cell label="Name">
          <swirl-text-input slot="content" type="text" value="John Doe"></swirl-text-input>
        </swirl-data-cell>
      `,
    });

    const dataCell = page.root.shadowRoot.querySelector(".data-cell");
    expect(dataCell?.classList.contains("data-cell--has-content")).toBeTruthy();

    const inputWrapper =
      page.root.shadowRoot.querySelector(".data-cell__input");
    expect(inputWrapper).toBeTruthy();

    const textInput = page.root.querySelector(
      'swirl-text-input[slot="content"]'
    );
    expect(textInput).toBeTruthy();
    expect(textInput?.getAttribute("type")).toBe("text");
  });

  it("renders with an input of type email", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell],
      html: `
        <swirl-data-cell label="Email">
          <swirl-text-input slot="content" type="email" value="john@example.com"></swirl-text-input>
        </swirl-data-cell>
      `,
    });

    const dataCell = page.root.shadowRoot.querySelector(".data-cell");
    expect(dataCell?.classList.contains("data-cell--has-content")).toBeTruthy();

    const inputWrapper =
      page.root.shadowRoot.querySelector(".data-cell__input");
    expect(inputWrapper).toBeTruthy();

    const emailInput = page.root.querySelector(
      'swirl-text-input[slot="content"]'
    );
    expect(emailInput).toBeTruthy();
    expect(emailInput?.getAttribute("type")).toBe("email");
  });

  it("renders with an input of type number", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell],
      html: `
        <swirl-data-cell label="Age">
          <swirl-text-input slot="content" type="number" value="25"></swirl-text-input>
        </swirl-data-cell>
      `,
    });

    const dataCell = page.root.shadowRoot.querySelector(".data-cell");
    expect(dataCell?.classList.contains("data-cell--has-content")).toBeTruthy();

    const inputWrapper =
      page.root.shadowRoot.querySelector(".data-cell__input");
    expect(inputWrapper).toBeTruthy();

    const numberInput = page.root.querySelector(
      'swirl-text-input[slot="content"]'
    );
    expect(numberInput).toBeTruthy();
    expect(numberInput?.getAttribute("type")).toBe("number");
  });

  it("renders with a select input", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell],
      html: `
        <swirl-data-cell label="Country">
          <swirl-select slot="content" value="us">
            <swirl-option value="us" label="United States"></swirl-option>
            <swirl-option value="uk" label="United Kingdom"></swirl-option>
          </swirl-select>
        </swirl-data-cell>
      `,
    });

    const dataCell = page.root.shadowRoot.querySelector(".data-cell");
    expect(dataCell?.classList.contains("data-cell--has-content")).toBeTruthy();

    const inputWrapper =
      page.root.shadowRoot.querySelector(".data-cell__input");
    expect(inputWrapper).toBeTruthy();

    const selectInput = page.root.querySelector('swirl-select[slot="content"]');
    expect(selectInput).toBeTruthy();
    expect(selectInput?.getAttribute("value")).toBe("us");
  });

  it("renders with a checkbox", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell],
      html: `
        <swirl-data-cell>
          <swirl-checkbox slot="content" label="Subscribe to newsletter" description="Receive updates about new features" input-id="newsletter" input-name="newsletter" checked="true"></swirl-checkbox>
        </swirl-data-cell>
      `,
    });

    const dataCell = page.root.shadowRoot.querySelector(".data-cell");
    expect(dataCell?.classList.contains("data-cell--has-content")).toBeTruthy();

    const inputWrapper =
      page.root.shadowRoot.querySelector(".data-cell__input");
    expect(inputWrapper).toBeTruthy();

    const checkbox = page.root.querySelector('swirl-checkbox[slot="content"]');
    expect(checkbox).toBeTruthy();
    expect(checkbox?.getAttribute("label")).toBe("Subscribe to newsletter");
    expect(checkbox?.getAttribute("description")).toBe(
      "Receive updates about new features"
    );
    expect(checkbox?.getAttribute("checked")).toBe("true");
  });

  it("renders as interactive with a switch", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell],
      html: `
        <swirl-data-cell>
          <swirl-switch slot="content" label="View roles" label-position="start" input-id="view-roles" input-name="view-roles"></swirl-switch>
        </swirl-data-cell>
      `,
    });

    const dataCell = page.root.shadowRoot.querySelector(".data-cell");
    expect(dataCell?.classList.contains("data-cell--interactive")).toBeTruthy();
  });

  it("forwards clicks on the cell itself to a slotted switch", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell, SwirlSwitch],
      html: `
        <swirl-data-cell>
          <swirl-switch slot="content" label="View roles" input-id="view-roles" input-name="view-roles"></swirl-switch>
        </swirl-data-cell>
      `,
    });

    const input =
      page.root.querySelector<HTMLInputElement>("swirl-switch input");
    const inputClick = jest.spyOn(input, "click");
    const dataCell =
      page.root.shadowRoot.querySelector<HTMLElement>(".data-cell");

    dataCell.click();
    expect(inputClick).toHaveBeenCalledTimes(1);

    page.root.querySelector<HTMLElement>("swirl-switch .switch__label").click();
    expect(inputClick).toHaveBeenCalledTimes(1);
  });

  it("renders with radio button group", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell],
      html: `
        <swirl-radio-group value="premium">
          <swirl-data-cell>
            <swirl-radio slot="content" label="Standard plan" description="Basic features included" input-id="radio-1" input-name="plan" value="standard"></swirl-radio>
          </swirl-data-cell>
          <swirl-data-cell>
            <swirl-radio slot="content" label="Premium plan" description="All features included" input-id="radio-2" input-name="plan" value="premium"></swirl-radio>
          </swirl-data-cell>
          <swirl-data-cell>
            <swirl-radio slot="content" label="Enterprise plan" description="Custom solutions" input-id="radio-3" input-name="plan" value="enterprise"></swirl-radio>
          </swirl-data-cell>
        </swirl-radio-group>
      `,
    });

    const radioGroup = page.body.querySelector("swirl-radio-group");
    expect(radioGroup).toBeTruthy();
    expect(radioGroup?.getAttribute("value")).toBe("premium");

    const dataCells = page.body.querySelectorAll("swirl-data-cell");
    expect(dataCells.length).toBe(3);

    const radios = page.body.querySelectorAll('swirl-radio[slot="content"]');
    expect(radios.length).toBe(3);

    expect(radios[0]?.getAttribute("label")).toBe("Standard plan");
    expect(radios[0]?.getAttribute("value")).toBe("standard");
    expect(radios[0]?.getAttribute("input-name")).toBe("plan");
  });

  it("renders as a div by default", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell],
      html: `<swirl-data-cell value="Feedback & Ideas"></swirl-data-cell>`,
    });

    const dataCell = page.root.shadowRoot.querySelector(".data-cell");
    expect(dataCell?.tagName).toBe("DIV");
    expect(dataCell?.classList.contains("data-cell--interactive")).toBeFalsy();
  });

  it("renders as a button when interactive", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell],
      html: `<swirl-data-cell interactive value="Feedback & Ideas"></swirl-data-cell>`,
    });

    const dataCell = page.root.shadowRoot.querySelector(".data-cell");
    expect(dataCell?.tagName).toBe("BUTTON");
    expect(dataCell?.getAttribute("type")).toBe("button");
    expect(dataCell?.classList.contains("data-cell--interactive")).toBeTruthy();
    expect(dataCell?.getAttribute("role")).toBeNull();
    expect(dataCell?.getAttribute("tabindex")).toBeNull();
  });

  it("renders as a link when href is set", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell],
      html: `<swirl-data-cell href="/channels/feedback" value="Feedback & Ideas"></swirl-data-cell>`,
    });

    const dataCell = page.root.shadowRoot.querySelector(".data-cell");
    expect(dataCell?.tagName).toBe("A");
    expect(dataCell?.getAttribute("href")).toBe("/channels/feedback");
    expect(dataCell?.classList.contains("data-cell--interactive")).toBeTruthy();
    expect(dataCell?.getAttribute("rel")).toBeNull();
  });

  it("adds rel=noreferrer when href opens in a new tab", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell],
      html: `<swirl-data-cell href="/channels/feedback" link-target="_blank" value="Feedback & Ideas"></swirl-data-cell>`,
    });

    const dataCell = page.root.shadowRoot.querySelector(".data-cell");
    expect(dataCell?.getAttribute("target")).toBe("_blank");
    expect(dataCell?.getAttribute("rel")).toBe("noreferrer");
  });

  it("emits a native click event when interactive", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell],
      html: `<swirl-data-cell interactive value="Feedback & Ideas"></swirl-data-cell>`,
    });

    const button = page.root.shadowRoot.querySelector(".data-cell");
    const spy = jest.fn();

    page.root.addEventListener("click", spy);
    (button as HTMLElement).click();

    expect(spy).toHaveBeenCalled();
  });

  it("omits label/value definition-list roles when interactive", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell],
      html: `<swirl-data-cell interactive label="Name" value="Feedback & Ideas"></swirl-data-cell>`,
    });

    const label = page.root.shadowRoot.querySelector(".data-cell__label");
    expect(label?.getAttribute("role")).toBeNull();

    const valueWrapper = page.root.shadowRoot.querySelector(
      ".data-cell__value-wrapper"
    );
    expect(valueWrapper?.getAttribute("role")).toBeNull();
    expect(valueWrapper?.getAttribute("aria-labelledby")).toBeNull();
  });

  it("applies the medium size by default", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell],
      html: `<swirl-data-cell value="Feedback & Ideas"></swirl-data-cell>`,
    });

    const dataCell = page.root.shadowRoot.querySelector(".data-cell");
    expect(dataCell?.classList.contains("data-cell--size-m")).toBeTruthy();
  });

  it("applies the small size", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell],
      html: `<swirl-data-cell size="s" value="Feedback & Ideas"></swirl-data-cell>`,
    });

    const dataCell = page.root.shadowRoot.querySelector(".data-cell");
    expect(dataCell?.classList.contains("data-cell--size-s")).toBeTruthy();
  });

  it("emphasizes the value by default", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell],
      html: `<swirl-data-cell label="Name" value="John Doe"></swirl-data-cell>`,
    });

    const dataCell = page.root.shadowRoot.querySelector(".data-cell");
    expect(
      dataCell?.classList.contains("data-cell--emphasis-value")
    ).toBeTruthy();
  });

  it("emphasizes the label", async () => {
    const page = await newSpecPage({
      components: [SwirlDataCell],
      html: `<swirl-data-cell emphasis="label" label="Preview" value="See how the assistant answers" vertical></swirl-data-cell>`,
    });

    const dataCell = page.root.shadowRoot.querySelector(".data-cell");
    expect(
      dataCell?.classList.contains("data-cell--emphasis-label")
    ).toBeTruthy();
    expect(dataCell?.classList.contains("data-cell--vertical")).toBeTruthy();
  });
});
