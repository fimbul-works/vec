import { PI2 } from "../../constants.js";
import type { XYObject } from "../../types.js";
import type { ArrayVector2D, Vec2DLike, Vec2Like } from "../types.js";

/**
 * 2D vector container.
 */
export class Vec2 implements Vec2Like {
  /**
   * The x-component of the vector.
   */
  public x: number;

  /**
   * The y-component of the vector.
   */
  public y: number;

  /**
   * Creates a new `Vec2` instance.
   * @param x - The x-coordinate of the vector.
   * @param y - The y-coordinate of the vector (defaults to `x`).
   */
  constructor(x = 0, y = x) {
    this.x = x;
    this.y = y;
  }

  /**
   * Gets a copy of the vector's components as a 2-element array.
   * @returns A tuple `[x, y]`.
   */
  get xy(): ArrayVector2D {
    return [this.x, this.y];
  }

  /**
   * Sets both components of the vector at once.
   * @param xy - An array containing the new x and y components.
   */
  set xy(xy: ArrayVector2D) {
    this.x = xy[0] ?? 0;
    this.y = xy[1] ?? 0;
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
   * Gets the magnitude (length) of the vector.
   * @returns The magnitude of the vector.
   */
  get magnitude(): number {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }

  /**
   * Sets the magnitude (length) of the vector, maintaining its direction.
   * @param m - The new magnitude.
   */
  set magnitude(m: number) {
    const { x, y } = this;
    const mag = Math.sqrt(x * x + y * y);
    if (mag === 0) return;
    const f = m / mag;
    this.x = x * f;
    this.y = y * f;
  }

  /**
   * Gets the squared magnitude (length) of the vector.
   * @returns The squared magnitude of the vector.
   */
  get magnitudeSq(): number {
    return this.x * this.x + this.y * this.y;
  }

  /**
   * Gets the angle between the vector and the positive x-axis in radians.
   * @returns The angle in radians, always in the range `[0, 2π)`.
   */
  get angleX(): number {
    const a = Math.atan2(this.y, this.x);
    return a < 0 ? a + PI2 : a;
  }

  /**
   * Sets the angle between the vector and the positive x-axis, maintaining the vector's magnitude.
   * @param phi - The new angle in radians.
   */
  set angleX(phi: number) {
    const m = Math.sqrt(this.x * this.x + this.y * this.y);
    this.x = m * Math.cos(phi);
    this.y = m * Math.sin(phi);
  }

  /**
   * Gets the angle between the vector and the positive y-axis in radians.
   * @returns The angle in radians, always in the range `[0, 2π)`.
   */
  get angleY(): number {
    const a = -Math.atan2(this.x, this.y);
    return a < 0 ? a + PI2 : a;
  }

  /**
   * Sets the angle between the vector and the positive y-axis, maintaining the vector's magnitude.
   * @param phi - The new angle in radians.
   */
  set angleY(phi: number) {
    const m = Math.sqrt(this.x * this.x + this.y * this.y);
    this.x = m * -Math.sin(phi);
    this.y = m * Math.cos(phi);
  }

  /**
   * Applies a 2D vector operation in-place, passing `this` as both the input and `out` argument.
   * @param fn - The vector operation function to apply.
   * @param args - Additional arguments required by `fn` (excluding `out`).
   * @returns `this` instance for method chaining.
   */
  apply<TArgs extends unknown[]>(
    fn: (v: this, ...args: [...TArgs, out: this]) => Vec2DLike,
    ...args: NoInfer<TArgs>
  ): this {
    fn(this, ...args, this);
    return this;
  }

  /**
   * Iterator over this vector's components.
   * @yields The x and y components of the vector.
   */
  *[Symbol.iterator](): IterableIterator<number> {
    yield this.x;
    yield this.y;
  }

  /**
   * Returns a string representation of the vector.
   * @returns A string in the format `"Vec2(x, y)"`.
   */
  toString(): string {
    return `Vec2(${this.x}, ${this.y})`;
  }

  /**
   * Converts the vector to a plain object.
   * @returns An object with `x` and `y` properties.
   */
  toObject(): XYObject {
    return { x: this.x, y: this.y };
  }

  /**
   * Serializes the vector to a JSON-friendly format.
   * @returns A plain object with `x` and `y` properties.
   */
  toJSON(): XYObject {
    return this.toObject();
  }

  /**
   * Creates a zero vector `(0, 0)`.
   * @returns A new `Vec2` instance representing a zero vector.
   */
  static zero(): Vec2 {
    return new Vec2(0, 0);
  }

  /**
   * Creates a vector with all components set to `1`.
   * @returns A new `Vec2` instance representing `(1, 1)`.
   */
  static one(): Vec2 {
    return new Vec2(1, 1);
  }
}
