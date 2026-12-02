import type { XYZWObject } from "../../types.js";
import type { ArrayVector4D, Vec4DLike, Vec4Like } from "../types.js";

/**
 * 4D vector container.
 */
export class Vec4 implements Vec4Like {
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
   * The w-component of the vector.
   */
  public w: number;

  /**
   * Creates a new `Vec4` instance.
   * @param x - The x-coordinate of the vector (default: `0`).
   * @param y - The y-coordinate of the vector (default: `0`).
   * @param z - The z-coordinate of the vector (default: `0`).
   * @param w - The w-coordinate of the vector (default: `0`).
   */
  constructor(x = 0, y = 0, z = 0, w = 0) {
    this.x = x;
    this.y = y;
    this.z = z;
    this.w = w;
  }

  /**
   * Gets a copy of the vector's components as a 4-element array.
   * @returns A tuple `[x, y, z, w]`.
   */
  get xyzw(): ArrayVector4D {
    return [this.x, this.y, this.z, this.w];
  }

  /**
   * Sets all components of the vector at once.
   * @param xyzw - An array containing the new x, y, z, and w components.
   */
  set xyzw(xyzw: ArrayVector4D) {
    this.x = xyzw[0] ?? 0;
    this.y = xyzw[1] ?? 0;
    this.z = xyzw[2] ?? 0;
    this.w = xyzw[3] ?? 0;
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
   * Gets the magnitude (length) of the vector.
   * @returns The magnitude of the vector.
   */
  get magnitude(): number {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
  }

  /**
   * Sets the magnitude (length) of the vector, maintaining its direction.
   * @param m - The new magnitude.
   */
  set magnitude(m: number) {
    const { x, y, z, w } = this;
    const mag = Math.sqrt(x * x + y * y + z * z + w * w);
    if (mag === 0) return;
    const f = m / mag;
    this.x = x * f;
    this.y = y * f;
    this.z = z * f;
    this.w = w * f;
  }

  /**
   * Gets the squared magnitude (length) of the vector.
   * @returns The squared magnitude of the vector.
   */
  get magnitudeSq(): number {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }

  /**
   * Gets the angle between the vector and the positive x-axis in radians.
   * @returns The angle in radians in the range `[0, π]`.
   */
  get angleX(): number {
    return Math.atan2(Math.sqrt(this.y * this.y + this.z * this.z + this.w * this.w), this.x);
  }

  /**
   * Gets the angle between the vector and the positive y-axis in radians.
   * @returns The angle in radians in the range `[0, π]`.
   */
  get angleY(): number {
    return Math.atan2(Math.sqrt(this.z * this.z + this.w * this.w + this.x * this.x), this.y);
  }

  /**
   * Gets the angle between the vector and the positive z-axis in radians.
   * @returns The angle in radians in the range `[0, π]`.
   */
  get angleZ(): number {
    return Math.atan2(Math.sqrt(this.w * this.w + this.x * this.x + this.y * this.y), this.z);
  }

  /**
   * Gets the angle between the vector and the positive w-axis in radians.
   * @returns The angle in radians in the range `[0, π]`.
   */
  get angleW(): number {
    return Math.atan2(Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z), this.w);
  }

  /**
   * Applies a 4D vector operation in-place, passing `this` as both the input and `out` argument.
   * @param fn - The vector operation function to apply.
   * @param args - Additional arguments required by `fn` (excluding `out`).
   * @returns `this` instance for method chaining.
   */
  apply<TArgs extends unknown[]>(
    fn: (v: this, ...args: [...TArgs, out: this]) => Vec4DLike,
    ...args: NoInfer<TArgs>
  ): this {
    fn(this, ...args, this);
    return this;
  }

  /**
   * Iterator over this vector's components.
   * @yields The x, y, z, and w components of the vector.
   */
  *[Symbol.iterator](): IterableIterator<number> {
    yield this.x;
    yield this.y;
    yield this.z;
    yield this.w;
  }

  /**
   * Returns a string representation of the vector.
   * @returns A string in the format `"Vec4(x, y, z, w)"`.
   */
  toString(): string {
    return `Vec4(${this.x}, ${this.y}, ${this.z}, ${this.w})`;
  }

  /**
   * Converts the vector to a plain object.
   * @returns An object with `x`, `y`, `z`, and `w` properties.
   */
  toObject(): XYZWObject {
    return { x: this.x, y: this.y, z: this.z, w: this.w };
  }

  /**
   * Serializes the vector to a JSON-friendly format.
   * @returns A plain object with `x`, `y`, `z`, and `w` properties.
   */
  toJSON(): XYZWObject {
    return this.toObject();
  }

  /**
   * Creates a zero vector `(0, 0, 0, 0)`.
   * @returns A new `Vec4` instance representing a zero vector.
   */
  static zero(): Vec4 {
    return new Vec4(0, 0, 0, 0);
  }

  /**
   * Creates a vector with all components set to `1`.
   * @returns A new `Vec4` instance representing `(1, 1, 1, 1)`.
   */
  static one(): Vec4 {
    return new Vec4(1, 1, 1, 1);
  }
}
