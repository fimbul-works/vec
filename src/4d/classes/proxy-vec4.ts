import type { ArrayVector4D, Vec4DLike, Vec4Like, XYZWObject } from "../types.js";

/**
 * Proxying 4D vector backed by getter and setter callbacks.
 */
export class ProxyVec4 implements Vec4Like {
  /**
   * Creates a new `ProxyVec4` instance.
   * @param getX - Function that returns the x-component of the vector.
   * @param getY - Function that returns the y-component of the vector.
   * @param getZ - Function that returns the z-component of the vector.
   * @param getW - Function that returns the w-component of the vector.
   * @param setX - Function to set the x-component of the vector.
   * @param setY - Function to set the y-component of the vector.
   * @param setZ - Function to set the z-component of the vector.
   * @param setW - Function to set the w-component of the vector.
   */
  constructor(
    protected getX: () => number,
    protected getY: () => number,
    protected getZ: () => number,
    protected getW: () => number,
    protected setX: (x: number) => void,
    protected setY: (y: number) => void,
    protected setZ: (z: number) => void,
    protected setW: (w: number) => void,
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
   * Gets the z-component of the vector.
   * @returns The z-component.
   */
  get z(): number {
    return this.getZ();
  }

  /**
   * Sets the z-component of the vector.
   * @param z - The new z-component.
   */
  set z(z: number) {
    this.setZ(z);
  }

  /**
   * Gets the w-component of the vector.
   * @returns The w-component.
   */
  get w(): number {
    return this.getW();
  }

  /**
   * Sets the w-component of the vector.
   * @param w - The new w-component.
   */
  set w(w: number) {
    this.setW(w);
  }

  /**
   * Gets a copy of the vector's components as a 4-element array.
   * @returns A tuple `[x, y, z, w]`.
   */
  get xyzw(): ArrayVector4D {
    return [this.getX(), this.getY(), this.getZ(), this.getW()];
  }

  /**
   * Sets all components of the vector at once.
   * @param xyzw - An array containing the new x, y, z, and w components.
   */
  set xyzw(xyzw: ArrayVector4D) {
    this.setX(xyzw[0] ?? 0);
    this.setY(xyzw[1] ?? 0);
    this.setZ(xyzw[2] ?? 0);
    this.setW(xyzw[3] ?? 0);
  }

  /**
   * Gets the magnitude (length) of the vector.
   * @returns The magnitude of the vector.
   */
  get magnitude(): number {
    const x = this.getX();
    const y = this.getY();
    const z = this.getZ();
    const w = this.getW();
    return Math.sqrt(x * x + y * y + z * z + w * w);
  }

  /**
   * Sets the magnitude (length) of the vector, maintaining its direction.
   * @param m - The new magnitude.
   */
  set magnitude(m: number) {
    const x = this.getX();
    const y = this.getY();
    const z = this.getZ();
    const w = this.getW();
    const mag = Math.sqrt(x * x + y * y + z * z + w * w);
    if (mag === 0) return;
    const f = m / mag;
    this.setX(x * f);
    this.setY(y * f);
    this.setZ(z * f);
    this.setW(w * f);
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
    yield this.getX();
    yield this.getY();
    yield this.getZ();
    yield this.getW();
  }

  /**
   * Returns a string representation of the vector.
   * @returns A string in the format `"ProxyVec4(x, y, z, w)"`.
   */
  toString(): string {
    return `ProxyVec4(${this.getX()}, ${this.getY()}, ${this.getZ()}, ${this.getW()})`;
  }

  /**
   * Converts the vector to a plain object.
   * @returns An object with `x`, `y`, `z`, and `w` properties.
   */
  toObject(): XYZWObject {
    return { x: this.getX(), y: this.getY(), z: this.getZ(), w: this.getW() };
  }

  /**
   * Serializes the vector to a JSON-friendly format.
   * @returns A plain object with `x`, `y`, `z`, and `w` properties.
   */
  toJSON(): XYZWObject {
    return this.toObject();
  }
}
