import type { ProxyArrayVectorTarget } from "../../types.js";
import type { ArrayVector3D, GLVec3Like, Settable3D } from "../types.js";
import { ArrayProxyVec3 } from "./array-proxy-vec3.js";

/**
 * GLSL-style proxying 3D vector with RGB and STP component aliases,
 * backed by an interleaved array or TypedArray.
 */
export class GLArrayProxyVec3<T extends ProxyArrayVectorTarget>
  extends ArrayProxyVec3<T>
  implements GLVec3Like, Settable3D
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
   * Gets a copy of the components in `rgb` order.
   * @returns A tuple containing the components in `rgb` order.
   */
  get rgb(): ArrayVector3D {
    return this.xyz;
  }

  /**
   * Sets all components in `rgb` order.
   * @param rgb - Values for the components in `rgb` order.
   */
  set rgb(rgb: ArrayVector3D) {
    this.xyz = rgb;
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
   * Gets a copy of the components in `stp` order.
   * @returns A tuple containing the components in `stp` order.
   */
  get stp(): ArrayVector3D {
    return this.xyz;
  }

  /**
   * Sets all components in `stp` order.
   * @param stp - Values for the components in `stp` order.
   */
  set stp(stp: ArrayVector3D) {
    this.xyz = stp;
  }

  /**
   * Returns a string representation of the vector.
   * @returns A string in the format `"GLArrayProxyVec3(x, y, z)"`.
   */
  toString(): string {
    return `GLArrayProxyVec3(${this.target[this.ix]}, ${this.target[this.iy]}, ${this.target[this.iz]})`;
  }
}
