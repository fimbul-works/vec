import type { ArrayVector2D, Vec2DLike, Vec2Like, XYObject } from "../types.js";

/**
 * 2D vector.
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
