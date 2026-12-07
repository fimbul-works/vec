import type { ProxyArrayVectorTarget } from "../../types.js";
import type { ArrayVector4D, GLVec4Like, Settable4D } from "../types.js";
import { ArrayProxyVec4 } from "./array-proxy-vec4.js";

/**
 * GLSL-style proxying 4D vector with RGBA and STPQ component aliases,
 * backed by an interleaved array or TypedArray.
 */
export class GLArrayProxyVec4<T extends ProxyArrayVectorTarget>
  extends ArrayProxyVec4<T>
  implements GLVec4Like, Settable4D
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

  /** Gets the alpha color channel alias for `w`. */
  get a(): number {
    return this.w;
  }

  /** Sets the alpha color channel alias for `w`. */
  set a(a: number) {
    this.w = a;
  }

  /** Gets a copy of the components in `rgba` order. */
  get rgba(): ArrayVector4D {
    return this.xyzw;
  }

  /** Sets all components in `rgba` order. */
  set rgba(rgba: ArrayVector4D) {
    this.xyzw = rgba;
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

  /** Gets the `q` texture coordinate alias for `w`. */
  get q(): number {
    return this.w;
  }

  /** Sets the `q` texture coordinate alias for `w`. */
  set q(q: number) {
    this.w = q;
  }

  /** Gets a copy of the components in `stpq` order. */
  get stpq(): ArrayVector4D {
    return this.xyzw;
  }

  /** Sets all components in `stpq` order. */
  set stpq(stpq: ArrayVector4D) {
    this.xyzw = stpq;
  }

  /**
   * Returns a string representation of the vector.
   * @returns A string in the format `"GLArrayProxyVec4(x, y, z, w)"`.
   */
  toString(): string {
    return `GLArrayProxyVec4(${this.target[this.ix]}, ${this.target[this.iy]}, ${this.target[this.iz]}, ${this.target[this.iw]})`;
  }
}
