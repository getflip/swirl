import {
  Component,
  Element,
  Event,
  EventEmitter,
  h,
  Host,
  Listen,
  Method,
  Prop,
  State,
} from "@stencil/core";
import classnames from "classnames";
import { tabbable } from "tabbable";
import { getActiveElement, SwirlDialogToggleEvent } from "../../utils";
import {
  disableBodyScroll,
  enableBodyScroll,
} from "../../utils/body-scroll-lock";

export type SwirlModalVariant = "default" | "drawer";

export type SwirlModalSpacing =
  | "0"
  | "2"
  | "4"
  | "8"
  | "12"
  | "16"
  | "20"
  | "24"
  | "32";

/**
 * @slot slot - Modal contents
 * @slot secondary-content - Secondary content
 * @slot header-tools - Used to display elements inside the sticky header, below the label
 * @slot custom-header - Optional custom header; should be used hidden label
 * @slot custom-footer - Optional custom footer; replaces the default footer with primary and secondary actions
 * @slot sidebar-content - Sidebar content; Only visible on viewports larger than tablet
 * @slot sidebar-footer - Optional custom footer below the Sidebar
 */
@Component({
  shadow: true,
  styleUrl: "swirl-modal.css",
  tag: "swirl-modal",
})
export class SwirlModal {
  @Element() el: HTMLElement;

  @Prop() closable?: boolean = true;
  @Prop() closeButtonLabel?: string = "Close modal";
  @Prop() disableBackdropClose?: boolean;
  @Prop() fullscreenEnableButtonLabel?: string = "Full screen";
  @Prop() fullscreenDisableButtonLabel?: string = "Exit full screen";
  @Prop() height?: string;
  @Prop() hideCloseButton?: boolean;
  @Prop() hideLabel?: boolean;
  @Prop() label!: string;
  @Prop() maxHeight?: string;
  @Prop() minHeight?: string;
  @Prop() maxWidth?: string;
  @Prop() padded?: boolean = true;
  @Prop() primaryActionLabel?: string;
  @Prop() secondaryActionLabel?: string;
  @Prop() showBackdrop?: boolean;
  @Prop() variant?: SwirlModalVariant = "default";
  @Prop() contentGap?: SwirlModalSpacing;
  @Prop() hideSecondaryContent?: boolean;
  @Prop() primaryContentMaxWidth?: string;
  @Prop() secondaryContentMaxWidth?: string;
  @Prop() primaryContentFlex?: string;
  @Prop() secondaryContentFlex?: string;
  @Prop() hideSecondaryContentBorders?: boolean;
  @Prop() returnFocusTo?: HTMLElement | string;
  @Prop() secondaryContentPadding?: SwirlModalSpacing;
  @Prop() secondaryContentPaddingBlockEnd?: SwirlModalSpacing;
  @Prop() secondaryContentPaddingBlockStart?: SwirlModalSpacing;
  @Prop() secondaryContentPaddingInlineEnd?: SwirlModalSpacing;
  @Prop() secondaryContentPaddingInlineStart?: SwirlModalSpacing;
  @Prop() showFullscreenButton?: boolean;
  @Prop() sidebarLabel?: string;
  @Prop() sidebarPadded?: boolean = true;
  @Prop() sidebarFooterPadded?: boolean = true;
  @Prop({ mutable: true }) hideSidebarContent?: boolean;
  @Prop() hasSidebarCloseButton?: boolean;
  @Prop() sidebarCloseButtonLabel?: string = "Close sidebar";
  @Prop() hideScrolledHeaderBorder?: boolean;

  @Event({ bubbles: false }) toggleFullscreen: EventEmitter<boolean>;
  @Event({ bubbles: false }) modalClose: EventEmitter<void>;
  @Event({ bubbles: false }) modalOpen: EventEmitter<void>;
  @Event({ bubbles: false }) primaryAction: EventEmitter<MouseEvent>;
  @Event({ bubbles: false }) requestModalClose: EventEmitter<void>;
  @Event({ bubbles: false }) secondaryAction: EventEmitter<MouseEvent>;
  @Event({ bubbles: false }) sidebarClose: EventEmitter<void>;
  @Event({ bubbles: true, composed: true })
  toggleDialog: EventEmitter<SwirlDialogToggleEvent>;

  @State() opening = false;
  @State() isFullscreen = false;
  @State() isFullscreenTransitioning = false;
  @State() closing = false;
  @State() hasCustomHeader: boolean;
  @State() hasCustomFooter: boolean;
  @State() hasHeaderTools: boolean;
  @State() hasSecondaryContent: boolean;
  @State() scrollable = false;
  @State() scrolled = false;
  @State() scrolledDown = false;
  @State() hasSidebarContent: boolean;
  @State() hasSidebarFooter: boolean;
  @State() sidebarScrolled = false;
  @State() sidebarScrolledDown = false;
  @State() sidebarScrollable = false;

  private modalEl: HTMLDialogElement;
  private contentSlot: HTMLSlotElement;
  private mutationObserver: MutationObserver;
  private resizeObserver: ResizeObserver;
  private scrollContainer: HTMLElement;
  private sidebarContentSlot: HTMLSlotElement;
  private sidebarScrollContainer: HTMLElement;
  private temporaryReturnFocusTo: HTMLElement | string;

  componentDidLoad() {
    this.ensureOpening();
    this.setDialogCustomProps();
    this.determineScrollStatus();

    this.updateCustomFooterStatus();
    this.updateCustomHeaderStatus();
    this.updateHeaderToolsStatus();
    this.updateSecondaryContentStatus();
    this.updateSidebarContentStatus();
    this.updateSidebarFooterStatus();
  }

  disconnectedCallback() {
    this.mutationObserver?.disconnect();
    this.teardownResizeObserver();
    if (this.modalEl?.open) {
      this.modalEl.close();
    }
    this.unlockBodyScroll();
  }

  @Listen("resize", { target: "window" })
  onWindowResize() {
    this.determineScrollStatus();
  }

  /**
   * Open the modal.
   */
  @Method()
  async open(returnFocusTo?: HTMLElement | string) {
    this.opening = true;
    this.temporaryReturnFocusTo = returnFocusTo;

    if (!this.modalEl) {
      return;
    }

    this.setupMutationObserver();
    this.modalEl.showModal();
    this.modalOpen.emit();
    this.mutationObserver.observe(this.modalEl, {
      subtree: true,
      childList: true,
    });
    this.lockBodyScroll();
    this.setupResizeObserver();
    this.determineScrollStatus();

    setTimeout(() => {
      this.handleAutoFocus();
    }, 200);
  }
  /**
   * Close the modal. Pass `true` to force close even if the modal is not closable.
   */
  @Method()
  async close(force?: boolean) {
    if (this.closing) {
      return;
    }

    if (!force) {
      this.requestModalClose.emit();
    }

    if (!this.closable && !force) {
      return;
    }

    this.closing = true;
    this.unlockBodyScroll();

    setTimeout(() => {
      this.mutationObserver?.disconnect();
      this.teardownResizeObserver();
      this.modalEl.close();
      this.customFocusReturn();
    }, 150);
  }

  @Method()
  async setFullscreen(isFullscreen: boolean) {
    if (this.isFullscreen === isFullscreen) {
      return;
    }

    this.isFullscreenTransitioning = true;
    this.isFullscreen = isFullscreen;
    this.toggleFullscreen.emit(this.isFullscreen);

    setTimeout(() => (this.isFullscreenTransitioning = false), 150);
  }

  @Method()
  async getScrollContainer(): Promise<HTMLElement | undefined> {
    return this.scrollContainer;
  }

  onKeyDown = (event: KeyboardEvent) => {
    if (event.code === "Escape") {
      event.stopImmediatePropagation();
      event.preventDefault();
      this.close();
    }
  };

  private onClose = () => {
    this.closing = false;
    this.unlockBodyScroll();
    this.modalClose.emit();
  };

  onToggle = (event: ToggleEvent) => {
    const detail: SwirlDialogToggleEvent = {
      newState: event.newState as SwirlDialogToggleEvent["newState"],
      dialog: this.modalEl,
    };

    if (this.el.isConnected) {
      this.toggleDialog.emit(detail);
    } else {
      // If the dialog is not connected to the DOM anymore, we dispatch
      // a custom event to ensure the event is still emitted.
      document.dispatchEvent(
        new CustomEvent("toggleDialog", {
          bubbles: true,
          composed: true,
          detail,
        })
      );
    }
  };

  private onBackdropClick = () => {
    if (this.disableBackdropClose) {
      return;
    }

    this.close();
  };

  private onCloseButtonClick = () => {
    this.close();
  };

  private onFullscreenButtonClick = () => {
    this.setFullscreen(!this.isFullscreen);
  };

  private onSidebarCloseButtonClick = () => {
    this.hideSidebarContent = true;
    this.sidebarClose.emit();
  };

  private onPrimaryAction = (event: MouseEvent) => {
    this.primaryAction.emit(event);
  };

  private onSecondaryAction = (event: MouseEvent) => {
    this.secondaryAction.emit(event);
  };

  private updateCustomFooterStatus = () => {
    this.hasCustomFooter = Boolean(
      this.el.querySelector(':scope > [slot="custom-footer"]')
    );
  };

  private updateCustomHeaderStatus = () => {
    this.hasCustomHeader = Boolean(
      this.el.querySelector(':scope > [slot="custom-header"]')
    );
  };

  private updateHeaderToolsStatus = () => {
    this.hasHeaderTools = Boolean(
      this.el.querySelector(':scope > [slot="header-tools"]')
    );
  };

  private updateSecondaryContentStatus = () => {
    this.hasSecondaryContent = Boolean(
      this.el.querySelector(':scope > [slot="secondary-content"]')
    );
  };

  private updateSidebarContentStatus = () => {
    this.hasSidebarContent = Boolean(
      this.el.querySelector(':scope > [slot="sidebar-content"]')
    );
    this.observeContentSize();
  };

  private updateSidebarFooterStatus = () => {
    this.hasSidebarFooter = Boolean(
      this.el.querySelector(':scope > [slot="sidebar-footer"]')
    );
  };

  private determineScrollStatus = () => {
    this.determineMainScrollStatus();
    this.determineSidebarScrollStatus();
  };

  private determineMainScrollStatus = () => {
    const scrollable = this.determineScrollable(
      this.scrollContainer,
      "modal--scrollable"
    );

    if (scrollable !== this.scrollable) {
      this.scrollable = scrollable;
    }

    this.withClass(
      "modal--scrollable",
      scrollable,
      this.updateMainScrollPosition
    );
  };

  private updateMainScrollPosition = () => {
    const scrolled = this.scrollContainer?.scrollTop > 0;

    const scrolledDown =
      Math.ceil(
        this.scrollContainer?.scrollTop + this.scrollContainer?.offsetHeight
      ) >= this.scrollContainer?.scrollHeight;

    if (scrolled !== this.scrolled) {
      this.scrolled = scrolled;
    }

    if (scrolledDown !== this.scrolledDown) {
      this.scrolledDown = scrolledDown;
    }
  };

  private determineSidebarScrollStatus = () => {
    const scrollable = this.determineScrollable(
      this.sidebarScrollContainer,
      "modal--sidebar-scrollable"
    );

    if (scrollable !== this.sidebarScrollable) {
      this.sidebarScrollable = scrollable;
    }

    this.withClass(
      "modal--sidebar-scrollable",
      scrollable,
      this.updateSidebarScrollPosition
    );
  };

  private updateSidebarScrollPosition = () => {
    const scrolled = this.sidebarScrollContainer?.scrollTop > 0;

    const scrolledDown =
      Math.ceil(
        this.sidebarScrollContainer?.scrollTop +
          this.sidebarScrollContainer?.offsetHeight
      ) >= this.sidebarScrollContainer?.scrollHeight;

    if (scrolled !== this.sidebarScrolled) {
      this.sidebarScrolled = scrolled;
    }

    if (scrolledDown !== this.sidebarScrolledDown) {
      this.sidebarScrolledDown = scrolledDown;
    }
  };

  /**
   * The scrollable classes remove the container's bottom padding and add the
   * footer border. Measured with them, content that only overflows by that
   * padding fits, and the state would flip on every check.
   */
  private determineScrollable(
    container: HTMLElement,
    scrollableClass: string
  ): boolean {
    return this.withClass(
      scrollableClass,
      false,
      () => container?.scrollHeight > container?.offsetHeight
    );
  }

  /**
   * Measures the layout with the class set to `enabled`, then restores the
   * class so the next render applies it.
   */
  private withClass<T>(
    className: string,
    enabled: boolean,
    measure: () => T
  ): T {
    const classList = this.modalEl?.classList;
    if (!classList || classList.contains(className) === enabled) {
      return measure();
    }

    classList.toggle(className);
    const result = measure();
    classList.toggle(className);

    return result;
  }

  private setupResizeObserver() {
    this.resizeObserver?.disconnect();
    this.resizeObserver = new ResizeObserver(() => {
      if (this.modalEl?.open) {
        this.determineScrollStatus();
      }
    });
    this.observeContentSize();
  }

  private teardownResizeObserver() {
    this.resizeObserver?.disconnect();
    this.resizeObserver = undefined;
  }

  private observeContentSize = () => {
    if (!this.resizeObserver) {
      return;
    }

    this.resizeObserver.disconnect();

    [
      this.scrollContainer,
      this.sidebarScrollContainer,
      ...(this.contentSlot?.assignedElements({ flatten: true }) ?? []),
      ...(this.sidebarContentSlot?.assignedElements({ flatten: true }) ?? []),
    ]
      .filter(Boolean)
      .forEach((element) =>
        this.resizeObserver.observe(element, { box: "border-box" })
      );
  };

  private handleAutoFocus() {
    const autoFocusEl =
      this.el.querySelector<HTMLInputElement>("input[autofocus]");

    if (!autoFocusEl) {
      return;
    }

    // don't steal focus if already moved
    if (this.focusIsInsideContent() && document.activeElement !== autoFocusEl) {
      return;
    }

    autoFocusEl.focus();
  }

  private focusIsInsideContent(): boolean {
    // shallow check: when focus sits inside a nested shadow root,
    // document.activeElement is that component's host, which is still a
    // light-DOM descendant of this.el
    const shallowActiveEl = document.activeElement;

    if (
      Boolean(shallowActiveEl) &&
      shallowActiveEl !== this.el &&
      this.el.contains(shallowActiveEl)
    ) {
      return true;
    }

    // deep check for scoped (non-shadow) components such as swirl-text-input
    const activeEl = getActiveElement();
    return Boolean(activeEl) && this.el.contains(activeEl);
  }

  private lockBodyScroll() {
    disableBodyScroll(this.scrollContainer);
    disableBodyScroll(this.sidebarScrollContainer);
  }

  private setupMutationObserver() {
    this.mutationObserver = new MutationObserver(() => {
      if (!this.modalEl?.open) {
        return;
      }

      // If focus moved to body, restore it
      if (document.activeElement === document.body) {
        tabbable(this.modalEl).at(0)?.focus();
      }
    });
  }

  private unlockBodyScroll() {
    if (this.scrollContainer) {
      enableBodyScroll(this.scrollContainer);
    }

    if (this.sidebarScrollContainer) {
      enableBodyScroll(this.sidebarScrollContainer);
    }
  }

  private ensureOpening() {
    if (this.opening && !this.modalEl?.open) {
      this.open();
    }
  }

  private setDialogCustomProps() {
    this.modalEl.setAttribute("closedby", "none");
  }

  private customFocusReturn() {
    const customReturnFocusTo =
      this.temporaryReturnFocusTo ?? this.returnFocusTo;

    if (!customReturnFocusTo) {
      return;
    }

    const element =
      typeof customReturnFocusTo === "string"
        ? document.querySelector<HTMLElement>(customReturnFocusTo)
        : customReturnFocusTo;

    const focusableElements = tabbable(element, {
      includeContainer: true,
      getShadowRoot: true,
    });

    if (focusableElements.length > 0) {
      focusableElements[0].focus();
    }

    this.temporaryReturnFocusTo = undefined;
  }

  render() {
    const showControls =
      Boolean(this.primaryActionLabel) || Boolean(this.secondaryActionLabel);

    const className = classnames("modal", `modal--variant-${this.variant}`, {
      "modal--closing": this.closing,
      "modal--fullscreen": this.isFullscreen,
      "modal--fullscreen-transitioning": this.isFullscreenTransitioning,
      "modal--has-custom-footer": this.hasCustomFooter,
      "modal--has-custom-header": this.hasCustomHeader,
      "modal--has-header-tools": this.hasHeaderTools,
      "modal--has-secondary-content":
        this.hasSecondaryContent && !this.hideSecondaryContent,
      "modal--hide-label": this.hideLabel,
      "modal--padded": this.padded,
      "modal--scrollable": this.scrollable,
      "modal--scrolled": this.scrolled,
      "modal--hide-scrolled-header-border": this.hideScrolledHeaderBorder,
      "modal--scrolled-down": this.scrolledDown,
      "modal--hide-secondary-content-borders": this.hideSecondaryContentBorders,
      "modal--has-sidebar-content":
        this.hasSidebarContent && !this.hideSidebarContent,
      "modal--sidebar-padded": this.sidebarPadded,
      "modal--has-sidebar-footer":
        this.hasSidebarFooter &&
        this.hasSidebarContent &&
        !this.hideSidebarContent,
      "modal--sidebar-footer-padded": this.sidebarFooterPadded,
      "modal--sidebar-scrolled": this.sidebarScrolled,
      "modal--sidebar-scrolled-down": this.sidebarScrolledDown,
      "modal--sidebar-scrollable": this.sidebarScrollable,
      "modal--show-backdrop": this.showBackdrop === true,
      "modal--hide-backdrop": this.showBackdrop === false,
    });

    return (
      <Host>
        <dialog
          aria-label={this.label}
          class={className}
          onClose={this.onClose}
          onKeyDown={this.onKeyDown}
          onToggle={this.onToggle}
          ref={(el) => (this.modalEl = el)}
        >
          <div class="modal__backdrop" onClick={this.onBackdropClick}></div>
          <div
            class="modal__body"
            part="modal__body"
            style={
              !this.isFullscreen
                ? {
                    "--swirl-modal-max-height": this.maxHeight,
                    "--swirl-modal-height": this.height,
                    minHeight: this.minHeight,
                    maxWidth: this.maxWidth,
                  }
                : {}
            }
          >
            <aside class="modal__sidebar">
              {this.sidebarLabel && (
                <header
                  class={classnames("modal__sidebar-header", {
                    "modal__sidebar-header--has-close-button":
                      this.hasSidebarCloseButton,
                  })}
                >
                  {this.hasSidebarCloseButton && (
                    <swirl-button
                      hideLabel
                      icon="<swirl-icon-double-arrow-right></swirl-icon-double-arrow-right>"
                      label={this.sidebarCloseButtonLabel}
                      onClick={this.onSidebarCloseButtonClick}
                    ></swirl-button>
                  )}

                  <swirl-heading
                    as="h3"
                    class="modal__sidebar-heading"
                    level={5}
                    text={this.sidebarLabel}
                  ></swirl-heading>
                </header>
              )}
              <div
                class="modal__sidebar-content"
                onScroll={this.updateSidebarScrollPosition}
                ref={(el) => (this.sidebarScrollContainer = el)}
              >
                <slot
                  name="sidebar-content"
                  onSlotchange={this.updateSidebarContentStatus}
                  ref={(el) =>
                    (this.sidebarContentSlot = el as HTMLSlotElement)
                  }
                ></slot>
              </div>

              <div class="modal__sidebar-footer" part="modal__sidebar-footer">
                <slot
                  name="sidebar-footer"
                  onSlotchange={this.updateSidebarFooterStatus}
                ></slot>
              </div>
            </aside>

            <div class="modal__main-content">
              <header class="modal__custom-header" part="modal__custom-header">
                <slot
                  name="custom-header"
                  onSlotchange={this.updateCustomHeaderStatus}
                ></slot>
              </header>
              {(!this.hideLabel || !this.hideCloseButton) && (
                <header class="modal__header">
                  <div class="modal__header-bar">
                    {!this.hideCloseButton && (
                      <swirl-button
                        class="modal__close-button"
                        hideLabel
                        icon={
                          this.variant === "default"
                            ? "<swirl-icon-close></swirl-icon-close>"
                            : "<swirl-icon-double-arrow-right></swirl-icon-double-arrow-right>"
                        }
                        label={this.closeButtonLabel}
                        onClick={this.onCloseButtonClick}
                      ></swirl-button>
                    )}
                    {this.showFullscreenButton && (
                      <swirl-button
                        class="modal__fullscreen-button"
                        hideLabel
                        icon={
                          this.isFullscreen
                            ? "<swirl-icon-close-fullscreen></swirl-icon-close-fullscreen>"
                            : "<swirl-icon-open-in-full></swirl-icon-open-in-full>"
                        }
                        label={
                          this.isFullscreen
                            ? this.fullscreenDisableButtonLabel
                            : this.fullscreenEnableButtonLabel
                        }
                        onClick={this.onFullscreenButtonClick}
                      ></swirl-button>
                    )}
                    {!this.hideLabel && (
                      <swirl-heading
                        as="h2"
                        class="modal__heading"
                        level={3}
                        text={this.label}
                      ></swirl-heading>
                    )}
                  </div>
                </header>
              )}
              <div
                class="modal__content-container"
                style={{
                  gap: this.contentGap
                    ? `var(--s-space-${this.contentGap})`
                    : undefined,
                }}
              >
                <div
                  class="modal__primary-content"
                  style={{
                    maxWidth: this.primaryContentMaxWidth,
                    flex: this.primaryContentFlex,
                  }}
                >
                  <div class="modal__header-tools" part="modal__header-tools">
                    <slot
                      name="header-tools"
                      onSlotchange={this.updateHeaderToolsStatus}
                    ></slot>
                  </div>
                  <div
                    class="modal__content"
                    onScroll={this.updateMainScrollPosition}
                    part="modal__content"
                    ref={(el) => (this.scrollContainer = el)}
                  >
                    <slot
                      onSlotchange={this.observeContentSize}
                      ref={(el) => (this.contentSlot = el as HTMLSlotElement)}
                    ></slot>
                  </div>
                </div>
                <div
                  class="modal__secondary-content"
                  style={{
                    maxWidth: this.secondaryContentMaxWidth,
                    flex: this.secondaryContentFlex,
                    padding: Boolean(this.secondaryContentPadding)
                      ? `var(--s-space-${this.secondaryContentPadding})`
                      : undefined,
                    paddingBlockEnd: Boolean(
                      this.secondaryContentPaddingBlockEnd
                    )
                      ? `var(--s-space-${this.secondaryContentPaddingBlockEnd})`
                      : undefined,
                    paddingBlockStart: Boolean(
                      this.secondaryContentPaddingBlockStart
                    )
                      ? `var(--s-space-${this.secondaryContentPaddingBlockStart})`
                      : undefined,
                    paddingInlineEnd: Boolean(
                      this.secondaryContentPaddingInlineEnd
                    )
                      ? `var(--s-space-${this.secondaryContentPaddingInlineEnd})`
                      : undefined,
                    paddingInlineStart: Boolean(
                      this.secondaryContentPaddingInlineStart
                    )
                      ? `var(--s-space-${this.secondaryContentPaddingInlineStart})`
                      : undefined,
                  }}
                >
                  <slot
                    name="secondary-content"
                    onSlotchange={this.updateSecondaryContentStatus}
                  ></slot>
                </div>
              </div>
              <div class="modal__custom-footer">
                <slot
                  name="custom-footer"
                  onSlotchange={this.updateCustomFooterStatus}
                ></slot>
              </div>
              {showControls && (
                <footer class="modal__controls">
                  <swirl-button-group wrap>
                    {this.secondaryActionLabel && (
                      <swirl-button
                        label={this.secondaryActionLabel}
                        onClick={this.onSecondaryAction}
                      ></swirl-button>
                    )}
                    {this.primaryActionLabel && (
                      <swirl-button
                        intent="primary"
                        label={this.primaryActionLabel}
                        onClick={this.onPrimaryAction}
                        variant="flat"
                      ></swirl-button>
                    )}
                  </swirl-button-group>
                </footer>
              )}
            </div>
          </div>
        </dialog>
      </Host>
    );
  }
}
