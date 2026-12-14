import type { ProxyArrayVectorTarget } from "../../types.js";
import type { ArrayVector2D, GLVec2Like, Settable2D } from "../types.js";
import { ArrayProxyVec2 } from "./array-proxy-vec2.js";

/**
 * GLSL-style proxying 2D vector with RG and ST component aliases,
 * backed by an interleaved array or TypedArray.
 */
export class GLArrayProxyVec2<T extends ProxyArrayVectorTarget>
  extends ArrayProxyVec2<T>
  implements GLVec2Like, Settable2D
{
  /**
   * Gets the red color channel alias for `x`.
   * @returns The red color channel value.
   */
  get r(): number {
    return this.x;
  }

  /**
   * Sets the red color channel alias for `x`.
   * @param r - New red color channel value.
   */
  set r(r: number) {
    this.x = r;
  }

  /**
   * Gets the green color channel alias for `y`.
   * @returns The green color channel value.
   */
  get g(): number {
    return this.y;
  }

  /**
   * Sets the green color channel alias for `y`.
   * @param g - New green color channel value.
   */
  set g(g: number) {
    this.y = g;
  }

  /**
   * Gets a copy of the components in `rg` order.
   * @returns A tuple containing the components in `rg` order.
   */
  get rg(): ArrayVector2D {
    return this.xy;
  }

  /**
   * Sets all components in `rg` order.
   * @param rg - Values for the components in `rg` order.
   */
  set rg(rg: ArrayVector2D) {
    this.xy = rg;
  }

  /**
   * Gets the `s` texture coordinate alias for `x`.
   * @returns The s texture coordinate value.
   */
  get s(): number {
    return this.x;
  }

  /**
   * Sets the `s` texture coordinate alias for `x`.
   * @param s - New s texture coordinate value.
   */
  set s(s: number) {
    this.x = s;
  }

  /**
   * Gets the `t` texture coordinate alias for `y`.
   * @returns The t texture coordinate value.
   */
  get t(): number {
    return this.y;
  }

  /**
   * Sets the `t` texture coordinate alias for `y`.
   * @param t - New t texture coordinate value.
   */
  set t(t: number) {
    this.y = t;
  }

  /**
   * Gets a copy of the components in `st` order.
   * @returns A tuple containing the components in `st` order.
   */
  get st(): ArrayVector2D {
    return this.xy;
  }

  /**
   * Sets all components in `st` order.
   * @param st - Values for the components in `st` order.
   */
  set st(st: ArrayVector2D) {
    this.xy = st;
  }

  /**
   * Returns a string representation of the vector.
   * @returns A string in the format `"GLArrayProxyVec2(x, y)"`.
   */
  toString(): string {
    return `GLArrayProxyVec2(${this.target[this.ix]}, ${this.target[this.iy]})`;
  }
}
