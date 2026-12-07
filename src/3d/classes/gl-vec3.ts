import type { ArrayVector3D, GLVec3Like } from "../types.js";
import { Vec3 } from "./vec3.js";

/**
 * GLSL-style 3D vector with RGB and STP component aliases.
 */
export class GLVec3 extends Vec3 implements GLVec3Like {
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
   * @returns A string in the format `"GLVec3(x, y, z)"`.
   */
  toString(): string {
    return `GLVec3(${this.x}, ${this.y}, ${this.z})`;
  }

  /**
   * Creates a zero vector `(0, 0, 0)`.
   * @returns A new `GLVec3` instance representing a zero vector.
   */
  static zero(): GLVec3 {
    return new GLVec3(0, 0, 0);
  }

  /**
   * Creates a vector with all components set to `1`.
   * @returns A new `GLVec3` instance representing `(1, 1, 1)`.
   */
  static one(): GLVec3 {
    return new GLVec3(1, 1, 1);
  }
}
