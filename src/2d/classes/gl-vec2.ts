import type { ArrayVector2D, GLVec2Like } from "../types.js";
import { Vec2 } from "./vec2.js";

/**
 * GLSL-style 2D vector with RG and ST component aliases.
 */
export class GLVec2 extends Vec2 implements GLVec2Like {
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
   * @returns A string in the format `"GLVec2(x, y)"`.
   */
  toString(): string {
    return `GLVec2(${this.x}, ${this.y})`;
  }

  /**
   * Creates a zero vector `(0, 0)`.
   * @returns A new `GLVec2` instance representing a zero vector.
   */
  static zero(): GLVec2 {
    return new GLVec2(0, 0);
  }

  /**
   * Creates a vector with all components set to `1`.
   * @returns A new `GLVec2` instance representing `(1, 1)`.
   */
  static one(): GLVec2 {
    return new GLVec2(1, 1);
  }
}
