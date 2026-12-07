import type { ArrayVector2D, Vec2DLike, Vec2Like, XYObject } from "../types.js";

/**
 * Proxying 2D vector backed by getter and setter callbacks.
 */
export class ProxyVec2 implements Vec2Like {
  /**
   * Creates a new `ProxyVec2` instance.
   * @param getX - Function that returns the x-component of the vector.
   * @param getY - Function that returns the y-component of the vector.
   * @param setX - Function to set the x-component of the vector.
   * @param setY - Function to set the y-component of the vector.
   */
  constructor(
    protected getX: () => number,
    protected getY: () => number,
    protected setX: (x: number) => void,
    protected setY: (y: number) => void,
  ) {}

  /**
   * Gets the x-component of the vector.
   * @returns The x-component.
   */
  get x(): number {
    return this.getX();
  }

  /**
   * Sets the x-component of the vector.
   * @param x - The new x-component.
   */
  set x(x: number) {
    this.setX(x);
  }

  /**
   * Gets the y-component of the vector.
   * @returns The y-component.
   */
  get y(): number {
    return this.getY();
  }

  /**
   * Sets the y-component of the vector.
   * @param y - The new y-component.
   */
  set y(y: number) {
    this.setY(y);
  }

  /**
   * Gets a copy of the vector's components as a 2-element array.
   * @returns A tuple `[x, y]`.
   */
  get xy(): ArrayVector2D {
    return [this.getX(), this.getY()];
  }

  /**
   * Sets both components of the vector at once.
   * @param xy - An array containing the new x and y components.
   */
  set xy(xy: ArrayVector2D) {
    this.setX(xy[0] ?? 0);
    this.setY(xy[1] ?? 0);
  }

  /**
   * Gets the magnitude (length) of the vector.
   * @returns The magnitude of the vector.
   */
  get magnitude(): number {
    const x = this.getX();
    const y = this.getY();
    return Math.sqrt(x * x + y * y);
  }

  /**
   * Sets the magnitude (length) of the vector, maintaining its direction.
   * @param m - The new magnitude.
   */
  set magnitude(m: number) {
    const x = this.getX();
    const y = this.getY();
    const mag = Math.sqrt(x * x + y * y);
    if (mag === 0) return;
    const f = m / mag;
    this.setX(x * f);
    this.setY(y * f);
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
    yield this.getX();
    yield this.getY();
  }

  /**
   * Returns a string representation of the vector.
   * @returns A string in the format `"ProxyVec2(x, y)"`.
   */
  toString(): string {
    return `ProxyVec2(${this.getX()}, ${this.getY()})`;
  }

  /**
   * Converts the vector to a plain object.
   * @returns An object with `x` and `y` properties.
   */
  toObject(): XYObject {
    return { x: this.getX(), y: this.getY() };
  }

  /**
   * Serializes the vector to a JSON-friendly format.
   * @returns A plain object with `x` and `y` properties.
   */
  toJSON(): XYObject {
    return this.toObject();
  }
}
