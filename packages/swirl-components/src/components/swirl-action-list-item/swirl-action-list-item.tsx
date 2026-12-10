import { Component, Element, h, Host, Prop } from "@stencil/core";
import classnames from "classnames";
import { DesktopMediaQuery } from "../../services/media-query.service";

declare global {
  interface ARIAMixin {
    /**
     * Not yet part of this project's bundled TypeScript DOM lib.
     * https://developer.mozilla.org/docs/Web/API/Element/ariaDescribedByElements
     */
    ariaDescribedByElements: ReadonlyArray<globalThis.Element> | null;
  }
}

export type SwirlActionListItemIntent = "default" | "critical";

export type SwirlActionListItemSize = "m" | "l";

/**
 * @slot suffix - Used to add custom content to the end of the action list item.
 * @slot avatar - Optional avatar displayed to the left of the label
 */
@Component({
  shadow: true,
  styleUrl: "swirl-action-list-item.css",
  tag: "swirl-action-list-item",
})
export class SwirlActionListItem {
  @Element() el: HTMLElement;

  @Prop() badge?: string;
  @Prop() disabled?: boolean;
  @Prop() description?: string;
  @Prop() icon?: string;
  @Prop() iconBadge?: string;
  @Prop() intent?: SwirlActionListItemIntent = "default";
  @Prop() label!: string;
  @Prop() size?: SwirlActionListItemSize = "m";
  @Prop({ reflect: true }) swirlAriaDescribedby?: string;
  @Prop() swirlAriaDisabled?: boolean;
  @Prop() swirlAriaExpanded?: string;
  @Prop() swirlAriaHaspopup?: string;
  @Prop() suffix?: string;
  @Prop() truncateLabel?: boolean = true;

  private iconEl: HTMLElement;
  private iconBadgeEl: HTMLElement;
  private suffixEl: HTMLElement;
  private buttonEl: HTMLButtonElement;
  private mediaQueryUnsubscribe: () => void = () => {};

  componentDidLoad() {
    this.mediaQueryUnsubscribe = DesktopMediaQuery.subscribe((isDesktop) => {
      this.forceIconProps(isDesktop);
    });
  }

  // Rendering a new aria-describedby attribute resets ariaDescribedByElements,
  // so the elements are set after every render, not when the prop changes.
  componentDidRender() {
    this.updateAriaDescribedByElements();
  }

  disconnectedCallback() {
    this.mediaQueryUnsubscribe();
  }

  private updateAriaDescribedByElements() {
    if (!this.buttonEl) {
      return;
    }

    const root = this.el.getRootNode() as Document | ShadowRoot;
    const elements = (this.swirlAriaDescribedby ?? "")
      .split(/\s+/)
      .filter(Boolean)
      .map((id) => root.getElementById?.(id))
      .filter((element): element is HTMLElement => Boolean(element));

    this.buttonEl.ariaDescribedByElements =
      elements.length > 0 ? elements : null;
  }

  private onClick = (event: MouseEvent) => {
    if (this.swirlAriaDisabled) {
      event.preventDefault();
      event.stopPropagation();
    }
  };

  private forceIconProps(smallIcon: boolean) {
    const icon = this.iconEl?.children[0];
    const suffix = this.suffixEl?.children[0];

    icon?.setAttribute("size", smallIcon ? "20" : "24");

    const iconBadge = this.iconBadgeEl?.children[0];
    iconBadge?.setAttribute("size", "xs");
    iconBadge?.setAttribute("variant", "dot");

    if (suffix?.tagName === "SWIRL-TAG") return;

    suffix?.setAttribute("size", smallIcon ? "20" : "24");
  }

  render() {
    const showBadge = Boolean(this.badge);
    const showIconBadge = Boolean(this.iconBadge);
    const showSuffixSlot = Boolean(this.el.querySelector('[slot="suffix"]'));
    const showSuffix =
      (Boolean(this.suffix) || showSuffixSlot) &&
      !this.disabled &&
      !this.swirlAriaDisabled;

    const className = classnames(
      "action-list-item",
      `action-list-item--intent-${this.intent}`,
      `action-list-item--size-${this.size}`,
      { "action-list-item--aria-disabled": this.swirlAriaDisabled }
    );

    return (
      <Host>
        <button
          aria-describedby={this.swirlAriaDescribedby}
          aria-disabled={this.swirlAriaDisabled ? "true" : undefined}
          aria-expanded={this.swirlAriaExpanded}
          aria-haspopup={this.swirlAriaHaspopup}
          class={className}
          disabled={this.disabled}
          onClick={this.onClick}
          part="action-list-item"
          ref={(el) => (this.buttonEl = el)}
          role="menuitem"
          tabIndex={-1}
          type="button"
        >
          <slot name="avatar"></slot>
          {this.icon && (
            <span
              class="action-list-item__icon"
              innerHTML={this.icon}
              ref={(el) => (this.iconEl = el)}
            >
              {showIconBadge && (
                <span
                  class="action-list-item__icon-badge"
                  innerHTML={this.iconBadge}
                  ref={(el) => (this.iconBadgeEl = el)}
                ></span>
              )}
            </span>
          )}

          <span class="action-list-item__label-container">
            <span
              class="action-list-item__label"
              style={{ whiteSpace: this.truncateLabel ? "nowrap" : "normal" }}
            >
              {this.label}
            </span>
            {this.description && (
              <span class="action-list-item__description">
                {this.description}
              </span>
            )}
          </span>
          {showBadge && (
            <span class="action-list-item__badge" innerHTML={this.badge}></span>
          )}
          {showSuffix && (
            <span
              class="action-list-item__suffix"
              innerHTML={!showSuffixSlot ? this.suffix : undefined}
              ref={(el) => (this.suffixEl = el)}
            >
              <slot name="suffix"></slot>
            </span>
          )}
        </button>
      </Host>
    );
  }
}
