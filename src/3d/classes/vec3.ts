import type { XYZObject } from "../../types.js";
import type { ArrayVector3D, Vec3DLike, Vec3Like } from "../types.js";

/**
 * 3D vector container.
 */
export class Vec3 implements Vec3Like {
  /**
   * The x-component of the vector.
   */
  public x: number;

  /**
   * The y-component of the vector.
   */
  public y: number;

  /**
   * The z-component of the vector.
   */
  public z: number;

  /**
   * Creates a new `Vec3` instance.
   * @param x - The x-coordinate of the vector (default: `0`).
   * @param y - The y-coordinate of the vector (default: `0`).
   * @param z - The z-coordinate of the vector (default: `0`).
   */
  constructor(x = 0, y = 0, z = 0) {
    this.x = x;
    this.y = y;
    this.z = z;
  }

  /**
   * Gets a copy of the vector's components as a 3-element array.
   * @returns A tuple `[x, y, z]`.
   */
  get xyz(): ArrayVector3D {
    return [this.x, this.y, this.z];
  }

  /**
   * Sets all components of the vector at once.
   * @param xyz - An array containing the new x, y, and z components.
   */
  set xyz(xyz: ArrayVector3D) {
    this.x = xyz[0] ?? 0;
    this.y = xyz[1] ?? 0;
    this.z = xyz[2] ?? 0;
  }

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
   * Gets the magnitude (length) of the vector.
   * @returns The magnitude of the vector.
   */
  get magnitude(): number {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }

  /**
   * Sets the magnitude (length) of the vector, maintaining its direction.
   * @param m - The new magnitude.
   */
  set magnitude(m: number) {
    const { x, y, z } = this;
    const mag = Math.sqrt(x * x + y * y + z * z);
    if (mag === 0) return;
    const f = m / mag;
    this.x = x * f;
    this.y = y * f;
    this.z = z * f;
  }

  /**
   * Gets the squared magnitude (length) of the vector.
   * @returns The squared magnitude of the vector.
   */
  get magnitudeSq(): number {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }

  /**
   * Gets the angle between the vector and the positive x-axis in radians.
   * @returns The angle in radians in the range `[0, π]`.
   */
  get angleX(): number {
    return Math.atan2(Math.sqrt(this.y * this.y + this.z * this.z), this.x);
  }

  /**
   * Gets the angle between the vector and the positive y-axis in radians.
   * @returns The angle in radians in the range `[0, π]`.
   */
  get angleY(): number {
    return Math.atan2(Math.sqrt(this.z * this.z + this.x * this.x), this.y);
  }

  /**
   * Gets the angle between the vector and the positive z-axis in radians.
   * @returns The angle in radians in the range `[0, π]`.
   */
  get angleZ(): number {
    return Math.atan2(Math.sqrt(this.x * this.x + this.y * this.y), this.z);
  }

  /**
   * Applies a 3D vector operation in-place, passing `this` as both the input and `out` argument.
   * @param fn - The vector operation function to apply.
   * @param args - Additional arguments required by `fn` (excluding `out`).
   * @returns `this` instance for method chaining.
   */
  apply<TArgs extends unknown[]>(
    fn: (v: this, ...args: [...TArgs, out: this]) => Vec3DLike,
    ...args: NoInfer<TArgs>
  ): this {
    fn(this, ...args, this);
    return this;
  }

  /**
   * Iterator over this vector's components.
   * @yields The x, y, and z components of the vector.
   */
  *[Symbol.iterator](): IterableIterator<number> {
    yield this.x;
    yield this.y;
    yield this.z;
  }

  /**
   * Returns a string representation of the vector.
   * @returns A string in the format `"Vec3(x, y, z)"`.
   */
  toString(): string {
    return `Vec3(${this.x}, ${this.y}, ${this.z})`;
  }

  /**
   * Converts the vector to a plain object.
   * @returns An object with `x`, `y`, and `z` properties.
   */
  toObject(): XYZObject {
    return { x: this.x, y: this.y, z: this.z };
  }

  /**
   * Serializes the vector to a JSON-friendly format.
   * @returns A plain object with `x`, `y`, and `z` properties.
   */
  toJSON(): XYZObject {
    return this.toObject();
  }

  /**
   * Creates a zero vector `(0, 0, 0)`.
   * @returns A new `Vec3` instance representing a zero vector.
   */
  static zero(): Vec3 {
    return new Vec3(0, 0, 0);
  }

  /**
   * Creates a vector with all components set to `1`.
   * @returns A new `Vec3` instance representing `(1, 1, 1)`.
   */
  static one(): Vec3 {
    return new Vec3(1, 1, 1);
  }
}
