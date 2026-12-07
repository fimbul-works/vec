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

  /** Gets the blue color channel alias for `z`. */
  get b(): number {
    return this.z;
  }

  /** Sets the blue color channel alias for `z`. */
  set b(b: number) {
    this.z = b;
  }

  /** Gets a copy of the components in `rgb` order. */
  get rgb(): ArrayVector3D {
    return this.xyz;
  }

  /** Sets all components in `rgb` order. */
  set rgb(rgb: ArrayVector3D) {
    this.xyz = rgb;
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

  /** Gets the `p` texture coordinate alias for `z`. */
  get p(): number {
    return this.z;
  }

  /** Sets the `p` texture coordinate alias for `z`. */
  set p(p: number) {
    this.z = p;
  }

  /** Gets a copy of the components in `stp` order. */
  get stp(): ArrayVector3D {
    return this.xyz;
  }

  /** Sets all components in `stp` order. */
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
