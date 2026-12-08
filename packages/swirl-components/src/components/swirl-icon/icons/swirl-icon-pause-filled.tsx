// DO NOT EDIT. THIS FILE GETS GENERATED VIA "yarn generate".

import { Component, Fragment, h, Prop } from "@stencil/core";
import { SwirlIconSize } from "../swirl-icon.types";
import { SwirlIconColor } from "../swirl-icon";
import classnames from "classnames";

@Component({
  shadow: true,
  styleUrl: "../swirl-icon.css",
  tag: "swirl-icon-pause-filled",
})
export class SwirlIconPauseFilled {
  @Prop() color?: SwirlIconColor;
  @Prop() label?: string;
  @Prop() size: SwirlIconSize = 24;

  render() {
    const viewBoxSize = this.size === 20 ? 24 : this.size;

    const styles = {
      color: Boolean(this.color) ? `var(--s-icon-${this.color})` : undefined,
    };

    const className = classnames("swirl-icon", `swirl-icon--size-${this.size}`);

    const hasLabel = Boolean(this.label);

    return (
      <svg
        aria-hidden={hasLabel ? undefined : "true"}
        class={className}
        fill="none"
        height={this.size}
        part="icon"
        role={hasLabel ? "img" : undefined}
        style={styles}
        viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
        width={this.size}
        xmlns="http://www.w3.org/2000/svg"
      >
        {hasLabel && <title>{this.label}</title>}
        {this.size === 16 && (
          <Fragment>
            <path
              d="M10.6667 12.6663C10.3 12.6663 9.98611 12.5358 9.725 12.2747C9.46389 12.0136 9.33333 11.6997 9.33333 11.333V4.66634C9.33333 4.29967 9.46389 3.98579 9.725 3.72467C9.98611 3.46356 10.3 3.33301 10.6667 3.33301C11.0333 3.33301 11.3472 3.46356 11.6083 3.72467C11.8694 3.98579 12 4.29967 12 4.66634V11.333C12 11.6997 11.8694 12.0136 11.6083 12.2747C11.3472 12.5358 11.0333 12.6663 10.6667 12.6663ZM5.33333 12.6663C4.96667 12.6663 4.65278 12.5358 4.39167 12.2747C4.13056 12.0136 4 11.6997 4 11.333V4.66634C4 4.29967 4.13056 3.98579 4.39167 3.72467C4.65278 3.46356 4.96667 3.33301 5.33333 3.33301C5.7 3.33301 6.01389 3.46356 6.275 3.72467C6.53611 3.98579 6.66667 4.29967 6.66667 4.66634V11.333C6.66667 11.6997 6.53611 12.0136 6.275 12.2747C6.01389 12.5358 5.7 12.6663 5.33333 12.6663Z"
              fill="currentColor"
            />
          </Fragment>
        )}
        {(this.size === 20 || this.size === 24) && (
          <Fragment>
            <path
              d="M16 19C15.45 19 14.9792 18.8042 14.5875 18.4125C14.1958 18.0208 14 17.55 14 17V7C14 6.45 14.1958 5.97917 14.5875 5.5875C14.9792 5.19583 15.45 5 16 5C16.55 5 17.0208 5.19583 17.4125 5.5875C17.8042 5.97917 18 6.45 18 7V17C18 17.55 17.8042 18.0208 17.4125 18.4125C17.0208 18.8042 16.55 19 16 19ZM8 19C7.45 19 6.97917 18.8042 6.5875 18.4125C6.19583 18.0208 6 17.55 6 17V7C6 6.45 6.19583 5.97917 6.5875 5.5875C6.97917 5.19583 7.45 5 8 5C8.55 5 9.02083 5.19583 9.4125 5.5875C9.80417 5.97917 10 6.45 10 7V17C10 17.55 9.80417 18.0208 9.4125 18.4125C9.02083 18.8042 8.55 19 8 19Z"
              fill="currentColor"
            />
          </Fragment>
        )}
        {this.size === 28 && (
          <Fragment>
            <path
              d="M18.6667 22.1663C18.025 22.1663 17.4757 21.9379 17.0188 21.4809C16.5618 21.024 16.3333 20.4747 16.3333 19.833V8.16634C16.3333 7.52467 16.5618 6.97537 17.0188 6.51842C17.4757 6.06148 18.025 5.83301 18.6667 5.83301C19.3083 5.83301 19.8576 6.06148 20.3146 6.51842C20.7715 6.97537 21 7.52467 21 8.16634V19.833C21 20.4747 20.7715 21.024 20.3146 21.4809C19.8576 21.9379 19.3083 22.1663 18.6667 22.1663ZM9.33333 22.1663C8.69167 22.1663 8.14236 21.9379 7.68542 21.4809C7.22847 21.024 7 20.4747 7 19.833V8.16634C7 7.52467 7.22847 6.97537 7.68542 6.51842C8.14236 6.06148 8.69167 5.83301 9.33333 5.83301C9.975 5.83301 10.5243 6.06148 10.9813 6.51842C11.4382 6.97537 11.6667 7.52467 11.6667 8.16634V19.833C11.6667 20.4747 11.4382 21.024 10.9813 21.4809C10.5243 21.9379 9.975 22.1663 9.33333 22.1663Z"
              fill="currentColor"
            />
          </Fragment>
        )}
      </svg>
    );
  }
}
