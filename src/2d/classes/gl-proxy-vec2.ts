import type { ArrayVector2D, GLVec2Like } from "../types.js";
import { ProxyVec2 } from "./proxy-vec2.js";

/**
 * GLSL-style proxying 2D vector with RG and ST component aliases,
 * backed by getter and setter callbacks.
 */
export class GLProxyVec2 extends ProxyVec2 implements GLVec2Like {
  /** Gets the red color channel alias for `x`. */
  get r(): number {
    return this.x;
  }

  /** Sets the red color channel alias for `x`. */
  set r(r: number) {
    this.x = r;
  }

  /** Gets the green color channel alias for `y`. */
  get g(): number {
    return this.y;
  }

  /** Sets the green color channel alias for `y`. */
  set g(g: number) {
    this.y = g;
  }

  /** Gets a copy of the components in `rg` order. */
  get rg(): ArrayVector2D {
    return this.xy;
  }

  /** Sets all components in `rg` order. */
  set rg(rg: ArrayVector2D) {
    this.xy = rg;
  }

  /** Gets the `s` texture coordinate alias for `x`. */
  get s(): number {
    return this.x;
  }

  /** Sets the `s` texture coordinate alias for `x`. */
  set s(s: number) {
    this.x = s;
  }

  /** Gets the `t` texture coordinate alias for `y`. */
  get t(): number {
    return this.y;
  }

  /** Sets the `t` texture coordinate alias for `y`. */
  set t(t: number) {
    this.y = t;
  }

  /** Gets a copy of the components in `st` order. */
  get st(): ArrayVector2D {
    return this.xy;
  }

  /** Sets all components in `st` order. */
  set st(st: ArrayVector2D) {
    this.xy = st;
  }

  /**
   * Returns a string representation of the vector.
   * @returns A string in the format `"GLProxyVec2(x, y)"`.
   */
  toString(): string {
    return `GLProxyVec2(${this.getX()}, ${this.getY()})`;
  }
}
