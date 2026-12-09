import { Component, Element, h, Host, Prop, State } from "@stencil/core";
import classnames from "classnames";

/**
 * @slot cta - Optional call-to-action (e.g., button)
 * @slot - The data cell items
 */
@Component({
  shadow: true,
  styleUrl: "swirl-data-cell-stack.css",
  tag: "swirl-data-cell-stack",
})
export class SwirlDataCellStack {
  @Element() el: HTMLElement;

  @Prop() description?: string;
  @Prop() hideLabel?: boolean = false;
  @Prop() label?: string;

  @State() hasCta = false;

  private headerId = `data-cell-stack-header-${crypto.randomUUID()}`;
  private mutationObserver: MutationObserver;

  connectedCallback() {
    this.updateCtaStatus();

    this.mutationObserver = new MutationObserver(() => {
      this.updateCtaStatus();
    });

    this.mutationObserver.observe(this.el, { childList: true });
  }

  disconnectedCallback() {
    this.mutationObserver?.disconnect();
  }

  private updateCtaStatus() {
    this.hasCta = Boolean(this.el.querySelector('[slot="cta"]'));
  }

  private onSlotChange = (event: Event) => {
    const slot = event.target as HTMLSlotElement;
    const elements = slot.assignedElements();

    const invalidElements = elements.filter(
      (el) => el.tagName !== "SWIRL-DATA-CELL"
    );

    if (invalidElements.length > 0) {
      console.warn(
        "[SwirlDataCellStack] Only swirl-data-cell elements are allowed as direct children."
      );
    }
  };

  render() {
    const showLabel = Boolean(this.label) && !this.hideLabel;

    const className = classnames("data-cell-stack", {
      "data-cell-stack--has-cta": this.hasCta,
    });

    const labelId = showLabel ? `${this.headerId}-label` : undefined;
    const descriptionId = this.description
      ? `${this.headerId}-description`
      : undefined;

    return (
      <Host>
        <div class={className} part="data-cell-stack" role="group">
          {(showLabel || this.description || this.hasCta) && (
            <header class="data-cell-stack__header" id={this.headerId}>
              <div class="data-cell-stack__header-content">
                {showLabel && (
                  <h3 class="data-cell-stack__label" id={labelId}>
                    {this.label}
                  </h3>
                )}
                {this.description && (
                  <p class="data-cell-stack__description" id={descriptionId}>
                    {this.description}
                  </p>
                )}
              </div>
              {this.hasCta && (
                <div class="data-cell-stack__cta">
                  <slot name="cta"></slot>
                </div>
              )}
            </header>
          )}
          <div
            class="data-cell-stack__cells"
            role="list"
            aria-labelledby={labelId || undefined}
            aria-describedby={descriptionId || undefined}
          >
            <slot onSlotchange={this.onSlotChange}></slot>
          </div>
        </div>
      </Host>
    );
  }
}
