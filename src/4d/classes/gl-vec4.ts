import type { ArrayVector4D, GLVec4Like } from "../types.js";
import { Vec4 } from "./vec4.js";

/**
 * GLSL-style 4D vector container with RGBA and STPQ component aliases,
 */
export class GLVec4 extends Vec4 implements GLVec4Like {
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
   * Gets the blue color channel alias for `z`.
   * @returns The blue color channel value.
   */
  get b(): number {
    return this.z;
  }

  /**
   * Sets the blue color channel alias for `z`.
   * @param b - New blue color channel value.
   */
  set b(b: number) {
    this.z = b;
  }

  /**
   * Gets the alpha color channel alias for `w`.
   * @returns The alpha color channel value.
   */
  get a(): number {
    return this.w;
  }

  /**
   * Sets the alpha color channel alias for `w`.
   * @param a - New alpha color channel value.
   */
  set a(a: number) {
    this.w = a;
  }

  /**
   * Gets a copy of the components in `rgba` order.
   * @returns A tuple containing the components in `rgba` order.
   */
  get rgba(): ArrayVector4D {
    return this.xyzw;
  }

  /**
   * Sets all components in `rgba` order.
   * @param rgba - Values for the components in `rgba` order.
   */
  set rgba(rgba: ArrayVector4D) {
    this.xyzw = rgba;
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
   * Gets the `p` texture coordinate alias for `z`.
   * @returns The p texture coordinate value.
   */
  get p(): number {
    return this.z;
  }

  /**
   * Sets the `p` texture coordinate alias for `z`.
   * @param p - New p texture coordinate value.
   */
  set p(p: number) {
    this.z = p;
  }

  /**
   * Gets the `q` texture coordinate alias for `w`.
   * @returns The q texture coordinate value.
   */
  get q(): number {
    return this.w;
  }

  /**
   * Sets the `q` texture coordinate alias for `w`.
   * @param q - New q texture coordinate value.
   */
  set q(q: number) {
    this.w = q;
  }

  /**
   * Gets a copy of the components in `stpq` order.
   * @returns A tuple containing the components in `stpq` order.
   */
  get stpq(): ArrayVector4D {
    return this.xyzw;
  }

  /**
   * Sets all components in `stpq` order.
   * @param stpq - Values for the components in `stpq` order.
   */
  set stpq(stpq: ArrayVector4D) {
    this.xyzw = stpq;
  }

  /**
   * Returns a string representation of the vector.
   * @returns A string in the format `"GLVec4(x, y, z, w)"`.
   */
  toString(): string {
    return `GLVec4(${this.x}, ${this.y}, ${this.z}, ${this.w})`;
  }

  /**
   * Creates a zero vector `(0, 0, 0, 0)`.
   * @returns A new `GLVec4` instance representing a zero vector.
   */
  static zero(): GLVec4 {
    return new GLVec4(0, 0, 0, 0);
  }

  /**
   * Creates a vector with all components set to `1`.
   * @returns A new `GLVec4` instance representing `(1, 1, 1, 1)`.
   */
  static one(): GLVec4 {
    return new GLVec4(1, 1, 1, 1);
  }
}
