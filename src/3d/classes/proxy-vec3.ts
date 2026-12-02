import type { XYZObject } from "../../types.js";
import type { ArrayVector3D, Vec3DLike, Vec3Like } from "../types.js";

/**
 * Proxying 3D vector backed by getter and setter callbacks.
 */
export class ProxyVec3 implements Vec3Like {
  /**
   * Creates a new `ProxyVec3` instance.
   * @param getX - Function that returns the x-component of the vector.
   * @param getY - Function that returns the y-component of the vector.
   * @param getZ - Function that returns the z-component of the vector.
   * @param setX - Function to set the x-component of the vector.
   * @param setY - Function to set the y-component of the vector.
   * @param setZ - Function to set the z-component of the vector.
   */
  constructor(
    private getX: () => number,
    private getY: () => number,
    private getZ: () => number,
    private setX: (x: number) => void,
    private setY: (y: number) => void,
    private setZ: (z: number) => void,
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
   * Gets a copy of the vector's components as a 3-element array.
   * @returns A tuple `[x, y, z]`.
   */
  get xyz(): ArrayVector3D {
    return [this.getX(), this.getY(), this.getZ()];
  }

  /**
   * Sets all components of the vector at once.
   * @param xyz - An array containing the new x, y, and z components.
   */
  set xyz(xyz: ArrayVector3D) {
    this.setX(xyz[0] ?? 0);
    this.setY(xyz[1] ?? 0);
    this.setZ(xyz[2] ?? 0);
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
    const x = this.getX();
    const y = this.getY();
    const z = this.getZ();
    return Math.sqrt(x * x + y * y + z * z);
  }

  /**
   * Sets the magnitude (length) of the vector, maintaining its direction.
   * @param m - The new magnitude.
   */
  set magnitude(m: number) {
    const x = this.getX();
    const y = this.getY();
    const z = this.getZ();
    const mag = Math.sqrt(x * x + y * y + z * z);
    if (mag === 0) return;
    const f = m / mag;
    this.setX(x * f);
    this.setY(y * f);
    this.setZ(z * f);
  }

  /**
   * Gets the squared magnitude of the vector.
   * @returns The squared magnitude of the vector.
   */
  get magnitudeSq(): number {
    const x = this.getX();
    const y = this.getY();
    const z = this.getZ();
    return x * x + y * y + z * z;
  }

  /**
   * Gets the angle between the vector and the positive x-axis in radians.
   * @returns The angle in radians in the range `[0, π]`.
   */
  get angleX(): number {
    const x = this.getX();
    const y = this.getY();
    const z = this.getZ();
    return Math.atan2(Math.sqrt(y * y + z * z), x);
  }

  /**
   * Gets the angle between the vector and the positive y-axis in radians.
   * @returns The angle in radians in the range `[0, π]`.
   */
  get angleY(): number {
    const x = this.getX();
    const y = this.getY();
    const z = this.getZ();
    return Math.atan2(Math.sqrt(z * z + x * x), y);
  }

  /**
   * Gets the angle between the vector and the positive z-axis in radians.
   * @returns The angle in radians in the range `[0, π]`.
   */
  get angleZ(): number {
    const x = this.getX();
    const y = this.getY();
    const z = this.getZ();
    return Math.atan2(Math.sqrt(x * x + y * y), z);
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
    yield this.getX();
    yield this.getY();
    yield this.getZ();
  }

  /**
   * Returns a string representation of the vector.
   * @returns A string in the format `"ProxyVec3(x, y, z)"`.
   */
  toString(): string {
    return `ProxyVec3(${this.getX()}, ${this.getY()}, ${this.getZ()})`;
  }

  /**
   * Converts the vector to a plain object.
   * @returns An object with `x`, `y`, and `z` properties.
   */
  toObject(): XYZObject {
    return { x: this.getX(), y: this.getY(), z: this.getZ() };
  }

  /**
   * Serializes the vector to a JSON-friendly format.
   * @returns A plain object with `x`, `y`, and `z` properties.
   */
  toJSON(): XYZObject {
    return this.toObject();
  }
}
