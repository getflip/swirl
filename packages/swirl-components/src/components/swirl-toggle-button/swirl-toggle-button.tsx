import { Component, Element, h, Prop } from "@stencil/core";
import classnames from "classnames";

@Component({
  shadow: true,
  styleUrl: "swirl-toggle-button.css",
  tag: "swirl-toggle-button",
})
export class SwirlToggleButton {
  @Element() el: HTMLElement;

  @Prop() disabled?: boolean;
  @Prop() identifier!: string;
  @Prop() label!: string;
  @Prop() icon?: string;
  @Prop({ mutable: true }) isPressed = false;
  @Prop() hideLabel?: boolean = false;

  private isDisabled(): boolean {
    return (
      this.disabled || Boolean(this.el.closest("swirl-toggle-group")?.disabled)
    );
  }

  private onClick = (): void => {
    if (this.isDisabled()) {
      return;
    }

    this.isPressed = true;
  };

  render() {
    const disabled = this.isDisabled();

    const classNames = classnames("button", {
      "button--disabled": disabled,
      "button--pressed": this.isPressed,
    });

    const ariaLabel = this.hideLabel ? this.label : undefined;

    return (
      <button
        class={classNames}
        type="button"
        aria-pressed={this.isPressed ? "true" : "false"}
        aria-label={ariaLabel}
        disabled={disabled}
        onClick={this.onClick}
      >
        {this.icon && (
          <swirl-icon class="button__icon" glyph={this.icon}></swirl-icon>
        )}
        {!this.hideLabel && <span class="button__label">{this.label}</span>}
      </button>
    );
  }
}
