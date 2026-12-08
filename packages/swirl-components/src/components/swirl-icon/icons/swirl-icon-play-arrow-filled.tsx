// DO NOT EDIT. THIS FILE GETS GENERATED VIA "yarn generate".

import { Component, Fragment, h, Prop } from "@stencil/core";
import { SwirlIconSize } from "../swirl-icon.types";
import { SwirlIconColor } from "../swirl-icon";
import classnames from "classnames";

@Component({
  shadow: true,
  styleUrl: "../swirl-icon.css",
  tag: "swirl-icon-play-arrow-filled",
})
export class SwirlIconPlayArrowFilled {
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
              d="M5.33333 11.4505V4.55046C5.33333 4.36157 5.4 4.20323 5.53333 4.07546C5.66667 3.94768 5.82222 3.88379 6 3.88379C6.05555 3.88379 6.11389 3.89212 6.175 3.90879C6.23611 3.92546 6.29444 3.95046 6.35 3.98379L11.7833 7.43379C11.8833 7.50046 11.9583 7.58379 12.0083 7.68379C12.0583 7.78379 12.0833 7.88934 12.0833 8.00046C12.0833 8.11157 12.0583 8.21712 12.0083 8.31712C11.9583 8.41712 11.8833 8.50046 11.7833 8.56712L6.35 12.0171C6.29444 12.0505 6.23611 12.0755 6.175 12.0921C6.11389 12.1088 6.05555 12.1171 6 12.1171C5.82222 12.1171 5.66667 12.0532 5.53333 11.9255C5.4 11.7977 5.33333 11.6393 5.33333 11.4505Z"
              fill="currentColor"
            />
          </Fragment>
        )}
        {(this.size === 20 || this.size === 24) && (
          <Fragment>
            <path
              d="M8 17.1752V6.8252C8 6.54186 8.1 6.30436 8.3 6.1127C8.5 5.92103 8.73333 5.8252 9 5.8252C9.08333 5.8252 9.17083 5.8377 9.2625 5.8627C9.35417 5.8877 9.44167 5.9252 9.525 5.9752L17.675 11.1502C17.825 11.2502 17.9375 11.3752 18.0125 11.5252C18.0875 11.6752 18.125 11.8335 18.125 12.0002C18.125 12.1669 18.0875 12.3252 18.0125 12.4752C17.9375 12.6252 17.825 12.7502 17.675 12.8502L9.525 18.0252C9.44167 18.0752 9.35417 18.1127 9.2625 18.1377C9.17083 18.1627 9.08333 18.1752 9 18.1752C8.73333 18.1752 8.5 18.0794 8.3 17.8877C8.1 17.696 8 17.4585 8 17.1752Z"
              fill="currentColor"
            />
          </Fragment>
        )}
        {this.size === 28 && (
          <Fragment>
            <path
              d="M9.33333 20.0376V7.96257C9.33333 7.63201 9.44999 7.35493 9.68333 7.13132C9.91666 6.9077 10.1889 6.7959 10.5 6.7959C10.5972 6.7959 10.6993 6.81048 10.8062 6.83965C10.9132 6.86882 11.0153 6.91257 11.1125 6.9709L20.6208 13.0084C20.7958 13.1251 20.9271 13.2709 21.0146 13.4459C21.1021 13.6209 21.1458 13.8056 21.1458 14.0001C21.1458 14.1945 21.1021 14.3792 21.0146 14.5542C20.9271 14.7292 20.7958 14.8751 20.6208 14.9917L11.1125 21.0292C11.0153 21.0876 10.9132 21.1313 10.8062 21.1605C10.6993 21.1896 10.5972 21.2042 10.5 21.2042C10.1889 21.2042 9.91666 21.0924 9.68333 20.8688C9.44999 20.6452 9.33333 20.3681 9.33333 20.0376Z"
              fill="currentColor"
            />
          </Fragment>
        )}
      </svg>
    );
  }
}
