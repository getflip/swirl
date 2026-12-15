import {
  Component,
  Element,
  Event,
  EventEmitter,
  forceUpdate,
  h,
  Listen,
  Prop,
  Watch,
} from "@stencil/core";
import classnames from "classnames";

export type SwirlToggleGroupVariant = "flat" | "outline" | "translucent";

@Component({
  shadow: true,
  styleUrl: "swirl-toggle-group.css",
  tag: "swirl-toggle-group",
})
export class SwirlToggleGroup {
  @Element() el: HTMLElement;

  @Prop() disabled?: boolean;
  @Prop() elevated?: boolean;
  @Prop() variant?: SwirlToggleGroupVariant = "flat";
  @Prop() swirlAriaLabel?: string;
  @Prop({ mutable: true }) selectedToggleId!: string;

  @Event() selectedToggleChange: EventEmitter<string>;

  private toggleButtons: HTMLSwirlToggleButtonElement[] = [];

  @Watch("selectedToggleId")
  watchSelectedToggleId(newValue: string, oldValue: string): void {
    if (newValue !== oldValue) {
      this.selectedToggleChange.emit(newValue);
      this.setTogglePressedStates();
    }
  }

  @Watch("disabled")
  watchDisabled(): void {
    this.toggleButtons.forEach((toggleButton) => forceUpdate(toggleButton));
  }

  @Listen("click")
  onClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;

    if (target?.tagName === "SWIRL-TOGGLE-BUTTON") {
      event.stopPropagation();

      const toggleButton = target as HTMLSwirlToggleButtonElement;

      if (this.disabled || toggleButton.disabled) {
        return;
      }

      this.selectedToggleId = toggleButton.identifier;
    }
  }

  private onSlotChange = (): void => {
    this.toggleButtons = Array.from(
      this.el.querySelectorAll("swirl-toggle-button")
    );

    this.setTogglePressedStates();
  };

  private setTogglePressedStates(): void {
    if (!this.toggleButtons?.length) {
      return;
    }

    if (!this.selectedToggleId) {
      this.toggleButtonWithId(this.toggleButtons[0].identifier);
      return;
    }

    const toggleWithIdentifierExists = this.toggleButtons.some(
      (toggleButton) => toggleButton.identifier === this.selectedToggleId
    );

    if (!toggleWithIdentifierExists) {
      this.toggleButtonWithId(this.toggleButtons[0].identifier);
      return;
    }

    this.toggleButtonWithId(this.selectedToggleId);
  }

  private toggleButtonWithId(identifier: string): void {
    if (!this.toggleButtons?.length) {
      return;
    }

    this.toggleButtons.forEach((toggleButton) => {
      if (toggleButton.identifier === identifier) {
        toggleButton.isPressed = true;
      } else {
        toggleButton.isPressed = false;
      }
    });
  }

  render() {
    const className = classnames(
      "toggle-group",
      `toggle-group--variant-${this.variant}`,
      {
        "toggle-group--elevated": this.elevated,
      }
    );

    return (
      <swirl-stack
        class={className}
        aria-label={this.swirlAriaLabel}
        spacing="4"
        orientation="horizontal"
        align="center"
        role="group"
      >
        <slot onSlotchange={this.onSlotChange}></slot>
      </swirl-stack>
    );
  }
}
