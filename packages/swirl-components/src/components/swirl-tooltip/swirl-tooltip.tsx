import {
  arrow,
  autoUpdate,
  computePosition,
  ComputePositionConfig,
  ComputePositionReturn,
  flip,
  offset,
  shift,
  Strategy,
} from "@floating-ui/dom";
import {
  Component,
  Element,
  h,
  Host,
  Listen,
  Method,
  Prop,
  State,
  Watch,
} from "@stencil/core";
import classnames from "classnames";
import { getPixelsFromRemToken } from "../../utils";

export type SwirlTooltipPosition = "top" | "right" | "bottom" | "left";
export type SwirlTooltipIntent = "default" | "info" | "primary";
export type SwirlTooltipTrigger = "hover" | "focus";

type DescribableElement = HTMLElement & {
  label?: string;
  swirlAriaDescribedby?: string;
  swirlAriaLabel?: string;
};

const normalizeWhitespace = (text: string | null | undefined) =>
  text?.replace(/\s+/g, " ").trim();

const LINE_BREAKING_ELEMENTS =
  "address, article, aside, blockquote, br, dd, div, dl, dt, footer, h1, h2, h3, h4, h5, h6, header, hr, li, ol, p, pre, section, table, td, th, tr, ul";

/**
 * @slot slot - The element that triggers the tooltip (e.g. a button). The tooltip content is taken from the `content` prop.
 */
@Component({
  shadow: true,
  styleUrl: "swirl-tooltip.css",
  tag: "swirl-tooltip",
})
export class SwirlTooltip {
  @Element() el: HTMLElement;

  @Prop() active = true;
  @Prop() allowHtml?: boolean;
  @Prop() content!: string;
  @Prop() delay?: number = 200;
  @Prop() enableFlip?: boolean = true;
  @Prop() intent: SwirlTooltipIntent = "default";
  @Prop() maxWidth?: string = "17.5rem";
  @Prop() position?: SwirlTooltipPosition = "top";
  @Prop() positioning?: Strategy;
  @Prop() trigger: SwirlTooltipTrigger[] = ["focus", "hover"];

  @State() actualPosition: ComputePositionReturn;
  @State() arrowStyles: { [key: string]: string };
  @State() visible = false;

  private disableAutoUpdate: () => void;

  private arrowElement: HTMLElement;
  private showTimeout: NodeJS.Timeout;
  private options: Partial<ComputePositionConfig>;
  private popperEl: HTMLSpanElement;

  // The wrapped element can only reference an ID in its own tree, so the
  // description lives in the light DOM and not next to the shadow DOM bubble.
  private descriptionEl: HTMLSpanElement;
  private descriptionId = `swirl-tooltip-description-${Math.random()
    .toString()
    .substring(2)}`;
  private describedEl: DescribableElement;
  private describedbyObserver: MutationObserver;
  private descriptionOutdated = false;

  // A watcher runs before the parent's render reaches the wrapped element, so
  // its name would still be the old one. The update waits for this render.
  @Watch("active")
  @Watch("allowHtml")
  @Watch("content")
  watchDescription() {
    this.descriptionOutdated = true;
  }

  @Watch("position")
  watchPosition() {
    this.updatePositioning();
  }

  @Watch("enableFlip")
  watchEnableFlip() {
    this.updatePositioning();
  }

  @Listen("mouseenter")
  onMouseEnter() {
    if (this.trigger.includes("hover")) {
      this.showWithDelay();
    }
  }

  @Listen("mouseleave")
  onMouseLeave() {
    if (this.trigger.includes("hover")) {
      this.hide();
    }
  }

  @Listen("resize", { target: "window" })
  onWindowResize() {
    if (!this.active) {
      return;
    }

    this.reposition();
  }

  @Listen("scroll", { target: "window" })
  onWindowScroll() {
    if (!this.active || !this.visible) {
      return;
    }

    this.reposition();
  }

  componentWillLoad() {
    this.reposition();
  }

  connectedCallback() {
    if (Boolean(this.describedEl)) {
      this.updateDescription();
    }
  }

  disconnectedCallback() {
    this.describedbyObserver?.disconnect();
  }

  componentDidLoad() {
    if (this.positioning !== undefined) {
      console.warn(
        '[Swirl] The "positioning" prop of swirl-tooltip is deprecated and will be removed with the next major release. "fixed" is now the default positioning strategy.'
      );
    }
    this.updateOptions();
    this.updateDescription();
  }

  componentDidRender() {
    if (this.descriptionOutdated) {
      this.descriptionOutdated = false;
      this.updateDescription();
    }
  }

  @Method()
  async show() {
    if (!this.active) {
      return;
    }

    this.updateOptions();
    this.visible = true;

    requestAnimationFrame(() => {
      const referenceElement = this.getReferenceElement();

      if (!Boolean(referenceElement)) {
        return;
      }

      this.popperEl?.showPopover();
      this.reposition();
      this.disableAutoUpdate = autoUpdate(
        referenceElement,
        this.popperEl,
        this.reposition.bind(this)
      );
    });
  }

  @Method()
  async hide() {
    if (Boolean(this.showTimeout)) {
      clearTimeout(this.showTimeout);
      this.showTimeout = undefined;
    }

    this.visible = false;
    this.popperEl?.hidePopover();
    this.disableAutoUpdate?.();
  }

  private onKeydown = (event: KeyboardEvent) => {
    if (event.code === "Escape") {
      this.hide();
    }
  };

  private onFocusIn = (event: FocusEvent) => {
    const target = event.composedPath()[0] as HTMLElement;

    if (this.trigger.includes("focus") && target.matches(":focus-visible")) {
      this.show();
    }
  };

  private onFocusOut = () => {
    if (this.trigger.includes("focus")) {
      this.hide();
    }
  };

  private getReferenceElement(): DescribableElement | undefined {
    return Array.from(this.el.children).find(
      (child) => child !== this.descriptionEl
    ) as DescribableElement | undefined;
  }

  private getDescriptionText(): string | undefined {
    if (!this.content) {
      return undefined;
    }

    if (!this.allowHtml) {
      return normalizeWhitespace(this.content);
    }

    // DOMParser documents are inert: scripts and event handlers in the
    // content do not run.
    const body = new DOMParser().parseFromString(
      this.content,
      "text/html"
    ).body;

    // textContent joins the text of separate lines without a space.
    body.querySelectorAll(LINE_BREAKING_ELEMENTS).forEach((element) => {
      element.insertAdjacentText("beforebegin", " ");
      element.insertAdjacentText("afterend", " ");
    });

    return normalizeWhitespace(body.textContent);
  }

  // Chromium reads a description that repeats the name, e.g. the label of an
  // icon-only button, a second time.
  private repeatsName(element: DescribableElement, description: string) {
    const name =
      element.getAttribute("aria-label") ||
      element.swirlAriaLabel ||
      element.label ||
      element.textContent;

    return normalizeWhitespace(name) === description;
  }

  private updateDescription = () => {
    const description = this.getDescriptionText();
    const reference = this.getReferenceElement();
    const shouldDescribe =
      this.active &&
      Boolean(description) &&
      Boolean(reference) &&
      !this.repeatsName(reference, description);

    if (
      Boolean(this.describedEl) &&
      (!shouldDescribe || this.describedEl !== reference)
    ) {
      this.setDescribedby(this.describedEl, false);
      this.describedEl = undefined;
    }

    if (!shouldDescribe) {
      this.describedbyObserver?.disconnect();
      this.descriptionEl?.remove();
      return;
    }

    if (!Boolean(this.descriptionEl)) {
      this.descriptionEl = document.createElement("span");
      this.descriptionEl.hidden = true;
      this.descriptionEl.id = this.descriptionId;
    }

    this.descriptionEl.textContent = description;

    if (this.descriptionEl.parentElement !== this.el) {
      this.el.append(this.descriptionEl);
    }

    this.setDescribedby(reference, true);
    this.describedEl = reference;
    this.observeDescribedby(reference);
  };

  // Frameworks write swirlAriaDescribedby again on later renders, which drops
  // the description ID. The subtree covers the focusable element a scoped
  // Swirl component renders from that prop.
  private observeDescribedby(element: DescribableElement) {
    if (!Boolean(this.describedbyObserver)) {
      this.describedbyObserver = new MutationObserver(() => {
        if (Boolean(this.describedEl)) {
          this.setDescribedby(this.describedEl, true);
        }
      });
    }

    this.describedbyObserver.disconnect();
    this.describedbyObserver.observe(element, {
      attributeFilter: ["aria-describedby", "swirl-aria-describedby"],
      subtree: true,
    });
  }

  // Swirl components render their focusable element internally, so they get
  // the ID through their own swirlAriaDescribedby prop.
  private setDescribedby(element: DescribableElement, describe: boolean) {
    const usesSwirlProp = "swirlAriaDescribedby" in element;
    const current = usesSwirlProp
      ? element.swirlAriaDescribedby
      : element.getAttribute("aria-describedby");

    const ids = (current ?? "")
      .split(/\s+/)
      .filter((id) => Boolean(id) && id !== this.descriptionId);

    if (describe) {
      ids.push(this.descriptionId);
    }

    const value = ids.length > 0 ? ids.join(" ") : undefined;

    if (value === (current ?? undefined)) {
      return;
    }

    if (usesSwirlProp) {
      element.swirlAriaDescribedby = value;
    } else if (Boolean(value)) {
      element.setAttribute("aria-describedby", value);
    } else {
      element.removeAttribute("aria-describedby");
    }
  }

  private reposition = async () => {
    const referenceElement = this.getReferenceElement();

    if (!Boolean(referenceElement) || !Boolean(this.popperEl)) {
      return;
    }

    const middleware = [
      ...this.options.middleware.filter(
        (middleware) => middleware && middleware.name !== "arrow"
      ),
      arrow({ element: this.arrowElement, padding: 12 }),
    ];

    this.actualPosition = await computePosition(
      referenceElement,
      this.popperEl,
      { ...this.options, middleware }
    );

    const arrowX = this.actualPosition.middlewareData.arrow?.x;
    const arrowY = this.actualPosition.middlewareData.arrow?.y;

    this.arrowStyles = {
      left: Boolean(arrowX) ? arrowX + "px" : undefined,
      top: Boolean(arrowY) ? arrowY + "px" : undefined,
    };
  };

  private showWithDelay = () => {
    if (!this.active) {
      return;
    }

    if (Boolean(this.showTimeout)) {
      clearTimeout(this.showTimeout);
      this.showTimeout = undefined;
    }

    this.showTimeout = setTimeout(() => {
      this.show();
    }, this.delay);
  };

  private updatePositioning = () => {
    this.updateOptions();

    if (this.active && this.visible) {
      this.reposition();
    }
  };

  private updateOptions = () => {
    const margin = getPixelsFromRemToken("--s-space-12");
    const shiftPaddingY = getPixelsFromRemToken("--s-space-8");
    const shiftPaddingX = getPixelsFromRemToken("--s-space-16");

    const shiftMiddleware = shift({
      padding: {
        top: shiftPaddingY,
        bottom: shiftPaddingY,
        left: shiftPaddingX,
        right: shiftPaddingX,
      },
    });

    this.options = {
      middleware: this.enableFlip
        ? [offset(margin), shiftMiddleware, flip()]
        : [offset(margin), shiftMiddleware],
      placement: this.position,
      strategy: "fixed",
    };
  };

  render() {
    const className = classnames(
      "tooltip",
      `tooltip--actual-placement-${this.actualPosition?.placement}`,
      `tooltip--intent-${this.intent}`,
      {
        "tooltip--visible": this.visible,
      }
    );

    return (
      <Host onKeydown={this.onKeydown}>
        <span class={className}>
          <span
            class="tooltip__reference"
            onFocusout={this.onFocusOut}
            onClick={this.hide}
            onFocusin={this.onFocusIn}
          >
            <slot onSlotchange={this.updateDescription}></slot>
          </span>
          <span
            class="tooltip__popper"
            popover="manual"
            ref={(el) => (this.popperEl = el)}
            style={{
              top: Boolean(this.actualPosition)
                ? `${this.actualPosition?.y}px`
                : "",
              left: Boolean(this.actualPosition)
                ? `${this.actualPosition?.x}px`
                : "",
              maxWidth: this.maxWidth,
            }}
          >
            {this.visible && (
              <span
                class="tooltip__bubble"
                id="tooltip"
                part="tooltip__bubble"
                role="tooltip"
              >
                <span
                  class="tooltip__content"
                  innerHTML={this.allowHtml ? this.content : undefined}
                >
                  {!this.allowHtml && this.content}
                </span>
              </span>
            )}
            <span
              class="tooltip__arrow"
              ref={(el) => (this.arrowElement = el)}
              style={{
                ...this.arrowStyles,
                visibility: this.visible ? "visible" : "hidden",
              }}
            ></span>
          </span>
        </span>
      </Host>
    );
  }
}
