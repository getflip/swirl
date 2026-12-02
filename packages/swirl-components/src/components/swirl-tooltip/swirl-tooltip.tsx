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

  componentDidLoad() {
    if (this.positioning !== undefined) {
      console.warn(
        '[Swirl] The "positioning" prop of swirl-tooltip is deprecated and will be removed with the next major release. "fixed" is now the default positioning strategy.'
      );
    }
    this.updateOptions();
  }

  @Method()
  async show() {
    if (!this.active) {
      return;
    }

    this.updateOptions();
    this.visible = true;

    requestAnimationFrame(() => {
      const referenceElement = this.el.children[0] as HTMLElement;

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

  private reposition = async () => {
    const referenceElement = this.el.children[0] as HTMLElement;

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
            aria-describedby="tooltip"
            onFocusout={this.onFocusOut}
            onClick={this.hide}
            onFocusin={this.onFocusIn}
          >
            <slot></slot>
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
