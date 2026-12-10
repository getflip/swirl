import {
  Component,
  Element,
  Event,
  EventEmitter,
  h,
  Host,
  Prop,
} from "@stencil/core";
import classnames from "classnames";

export type SwirlDataCellIntent =
  | "default"
  | "critical"
  | "warning"
  | "success"
  | "info"
  | "special"
  | "translucent"
  | "subdued";

export type SwirlDataCellSize = "s" | "m";

export type SwirlDataCellEmphasis = "value" | "label";

/**
 * @slot media - Optional media content (e.g., swirl-avatar, icons). Only swirl-avatar and icon elements are styled.
 * @slot content - Optional content element (e.g., swirl-text-input, swirl-select). When provided, the value prop is ignored. Content automatically takes 100% width when no label is present.
 * @slot suffix - Optional suffix content (e.g., buttons, badges)
 */
@Component({
  shadow: true,
  styleUrl: "swirl-data-cell.css",
  tag: "swirl-data-cell",
})
export class SwirlDataCell {
  @Element() el: HTMLElement;

  @Prop() emphasis?: SwirlDataCellEmphasis = "value";
  @Prop() href?: string;
  @Prop() intent?: SwirlDataCellIntent = "default";
  @Prop() interactive?: boolean = false;
  @Prop() label?: string;
  @Prop() linkTarget?: string;
  @Prop({ reflect: true }) size?: SwirlDataCellSize = "m";
  @Prop() tooltip?: string;
  @Prop() value?: string;
  @Prop() vertical?: boolean = false;

  @Event() valueChange: EventEmitter<MouseEvent>;

  private elementId = `data-cell-${crypto.randomUUID()}`;

  private handleRadioClick = (event: MouseEvent) => {
    const target = event.target as HTMLElement;
    const radio = this.el.querySelector('swirl-radio[slot="content"]');
    const hasRadio = target.contains(radio);

    if (hasRadio) {
      const radioInput = radio?.querySelector(
        'input[type="radio"]'
      ) as HTMLInputElement;
      radioInput.click();
    }
  };

  private handleSwitchClick = (event: MouseEvent) => {
    // Only clicks on the cell's own shadow chrome (e.g. padding); slotted
    // content handles its own clicks.
    if ((event.target as Node).getRootNode() !== this.el.shadowRoot) {
      return;
    }

    const switchInput = this.el.querySelector(
      'swirl-switch[slot="content"] input[type="checkbox"]'
    ) as HTMLInputElement | null;
    switchInput?.click();
  };

  private handleClick = (event: MouseEvent) => {
    this.handleRadioClick(event);
    this.handleSwitchClick(event);
    this.valueChange.emit(event);
  };

  render() {
    const hasMedia = Boolean(
      this.el.querySelector('[slot="media"]')?.parentElement.tagName ===
        "SWIRL-DATA-CELL"
    );
    const hasSuffix = Boolean(
      this.el.querySelector('[slot="suffix"]')?.parentElement.tagName ===
        "SWIRL-DATA-CELL"
    );
    const hasLabel = Boolean(this.label);
    const hasContent = Boolean(
      this.el.querySelector('[slot="content"]')?.parentElement.tagName ===
        "SWIRL-DATA-CELL"
    );
    const hasCheckbox = Boolean(
      this.el.querySelector('swirl-checkbox[slot="content"]')
    );
    const hasRadio = Boolean(
      this.el.querySelector('swirl-radio[slot="content"]')
    );
    const hasSwitch = Boolean(
      this.el.querySelector('swirl-switch[slot="content"]')
    );
    const isInteractive = this.interactive || Boolean(this.href);

    const className = classnames(
      "data-cell",
      `data-cell--size-${this.size}`,
      `data-cell--emphasis-${this.emphasis}`,
      {
        "data-cell--vertical": this.vertical,
        "data-cell--has-media": hasMedia,
        "data-cell--has-suffix": hasSuffix,
        "data-cell--has-content": hasContent,
        "data-cell--no-label": !hasLabel,
        "data-cell--interactive":
          isInteractive || hasCheckbox || hasRadio || hasSwitch,
        [`data-cell--intent-${this.intent}`]: this.intent,
      }
    );

    const labelId = `${this.elementId}-label`;
    const valueId = `${this.elementId}-value`;
    const isInDataCellStack =
      this.el.parentElement?.tagName === "SWIRL-DATA-CELL-STACK";
    const hostRole = isInDataCellStack ? "listitem" : "group";
    const contentRole = hasCheckbox || hasRadio ? "button" : undefined;
    const wrapperRole =
      isInDataCellStack && !contentRole ? "group" : contentRole;

    const Tag = Boolean(this.href) ? "a" : this.interactive ? "button" : "div";

    const labelContent = (
      <swirl-stack orientation="horizontal" align="center" spacing="4">
        <span
          class="data-cell__label"
          id={labelId}
          role={isInteractive ? undefined : "term"}
        >
          {this.label}
        </span>
        {this.tooltip && (
          <swirl-tooltip
            class="data-cell__tooltip"
            content={this.tooltip}
            position="right"
          >
            <swirl-icon-info size={16} tabIndex={0}></swirl-icon-info>
          </swirl-tooltip>
        )}
      </swirl-stack>
    );

    return (
      <Host role={hostRole}>
        <Tag
          class={className}
          href={this.href}
          onClick={
            hasCheckbox || hasRadio || hasSwitch ? this.handleClick : undefined
          }
          part="data-cell"
          rel={
            Boolean(this.href) && this.linkTarget === "_blank"
              ? "noreferrer"
              : undefined
          }
          role={isInteractive ? undefined : wrapperRole}
          tabIndex={
            isInteractive ? undefined : hasCheckbox || hasRadio ? 0 : undefined
          }
          target={this.linkTarget}
          type={
            Boolean(this.href)
              ? undefined
              : this.interactive
              ? "button"
              : undefined
          }
        >
          {hasMedia && (
            <div class="data-cell__media" aria-hidden="true">
              <slot name="media"></slot>
            </div>
          )}
          <div class="data-cell__content">
            {hasLabel && (
              <div class="data-cell__label-wrapper">{labelContent}</div>
            )}
            {(hasContent || this.value || hasSuffix) && (
              <div
                class="data-cell__value-wrapper"
                role={isInteractive ? undefined : "definition"}
                aria-labelledby={
                  hasLabel && !isInteractive ? labelId : undefined
                }
                id={valueId}
              >
                {hasContent ? (
                  <div class="data-cell__input">
                    <slot name="content"></slot>
                  </div>
                ) : (
                  this.value && <div class="data-cell__value">{this.value}</div>
                )}
              </div>
            )}
          </div>
          {hasSuffix && (
            <div class="data-cell__suffix">
              <slot name="suffix"></slot>
            </div>
          )}
        </Tag>
      </Host>
    );
  }
}
