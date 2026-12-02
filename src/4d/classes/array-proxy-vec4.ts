import { isFn } from "@fimbul-works/hvat";
import { SET_4D } from "../../constants.js";
import type { ProxyArrayVectorTarget, XYZWObject } from "../../types.js";
import type { ArrayVector4D, Settable4D, Vec4DLike, Vec4Like } from "../types.js";

/**
 * Configuration options for `ArrayProxyVec4`.
 */
export interface ArrayProxyVec4Options<T extends ProxyArrayVectorTarget> {
  /**
   * Initial values written into the target array upon construction.
   */
  defaultValue?: Vec4DLike;
  /**
   * Callback invoked whenever the vector's components or binding change.
   */
  onChange?: (v: ArrayProxyVec4<T>) => void;
}

/**
 * Proxying 4D vector backed by an interleaved array or TypedArray.
 */
export class ArrayProxyVec4<T extends ProxyArrayVectorTarget> implements Vec4Like, Settable4D {
  /**
   * Target array.
   */
  private target: T;

  /**
   * Starting offset in target array.
   */
  private _offset: number;

  /**
   * Gap between components (stride).
   */
  private gap: number;

  /**
   * Index for the x-component.
   */
  private ix: number = 0;

  /**
   * Index for the y-component.
   */
  private iy: number = 1;

  /**
   * Index for the z-component.
   */
  private iz: number = 2;

  /**
   * Index for the w-component.
   */
  private iw: number = 3;

  /**
   * Callback to be invoked whenever properties change.
   */
  public onChange?: (v: ArrayProxyVec4<T>) => void;

  /**
   * Creates a new `ArrayProxyVec4` instance.
   * @param target - The target array.
   * @param offset - The offset in the array.
   * @param gap - Gap between components (stride).
   * @param options - Optional configuration (`defaultValue`, `onChange`).
   * @throws Error when `offset` is negative or not an integer.
   * @throws Error when `gap` is negative or not an integer.
   * @throws Error when the w-component index is out of target array bounds.
   */
  constructor(target: T, offset: number, gap: number = 0, options: ArrayProxyVec4Options<T> = {}) {
    this.target = target;
    this._offset = offset;
    this.gap = gap;
    this.bind(target, offset, gap);

    if (options.defaultValue) {
      const d = options.defaultValue;
      if ("x" in d) {
        this.target[this.ix] = d.x;
        this.target[this.iy] = d.y;
        this.target[this.iz] = d.z;
        this.target[this.iw] = d.w;
      } else {
        this.target[this.ix] = d[0] ?? 0;
        this.target[this.iy] = d[1] ?? 0;
        this.target[this.iz] = d[2] ?? 0;
        this.target[this.iw] = d[3] ?? 0;
      }
    }
    if (isFn(options.onChange)) {
      this.onChange = options.onChange;
      this.onChange(this);
    }
  }

  /**
   * Set the proxy target, offset, and gap.
   * @param target - The target array.
   * @param offset - The offset in the array.
   * @param gap - The gap (stride) between components.
   * @throws Error when `offset` is negative or not an integer.
   * @throws Error when `gap` is negative or not an integer.
   * @throws Error when the w-component index is out of target array bounds.
   */
  public bind(target: T, offset: number, gap: number): void {
    if (!Number.isInteger(offset) || offset < 0) throw new Error(`Invalid offset: ${offset}`);
    if (!Number.isInteger(gap) || gap < 0) throw new Error(`Invalid gap: ${gap}`);

    const w = offset + (gap + 1) * 3;
    if (w >= target.length) throw new Error(`Index out of bounds: ${w} >= ${target.length}`);

    this.target = target;
    this._offset = offset;
    this.gap = gap;
    this.ix = offset;
    this.iy = offset + gap + 1;
    this.iz = offset + (gap + 1) * 2;
    this.iw = w;
  }

  /**
   * Get the current offset in the target array.
   */
  get offset(): number {
    return this._offset;
  }

  /**
   * Set a new offset in the current target array.
   * @param offset - The offset in the array.
   * @throws Error when `offset` is negative or not an integer.
   * @throws Error when the w-component index is out of target bounds.
   */
  set offset(offset: number) {
    this.bind(this.target, offset, this.gap);
    this.onChange?.(this);
  }

  /**
   * Range of min and max component indices.
   */
  get indexRange(): readonly [number, number] {
    return [this.ix, this.iw] as const;
  }

  /**
   * Gets the x-component of the vector.
   * @returns The x-component.
   */
  get x(): number {
    return this.target[this.ix];
  }

  /**
   * Sets the x-component of the vector.
   * @param x - The new x-component.
   */
  set x(x: number) {
    if (this.target[this.ix] === x) return;
    this.target[this.ix] = x;
    this.onChange?.(this);
  }

  /**
   * Gets the y-component of the vector.
   * @returns The y-component.
   */
  get y(): number {
    return this.target[this.iy];
  }

  /**
   * Sets the y-component of the vector.
   * @param y - The new y-component.
   */
  set y(y: number) {
    if (this.target[this.iy] === y) return;
    this.target[this.iy] = y;
    this.onChange?.(this);
  }

  /**
   * Gets the z-component of the vector.
   * @returns The z-component.
   */
  get z(): number {
    return this.target[this.iz];
  }

  /**
   * Sets the z-component of the vector.
   * @param z - The new z-component.
   */
  set z(z: number) {
    if (this.target[this.iz] === z) return;
    this.target[this.iz] = z;
    this.onChange?.(this);
  }

  /**
   * Gets the w-component of the vector.
   * @returns The w-component.
   */
  get w(): number {
    return this.target[this.iw];
  }

  /**
   * Sets the w-component of the vector.
   * @param w - The new w-component.
   */
  set w(w: number) {
    if (this.target[this.iw] === w) return;
    this.target[this.iw] = w;
    this.onChange?.(this);
  }

  /**
   * Gets a copy of the vector's components as a 4-element array.
   * @returns A tuple `[x, y, z, w]`.
   */
  get xyzw(): ArrayVector4D {
    return [this.target[this.ix], this.target[this.iy], this.target[this.iz], this.target[this.iw]];
  }

  /**
   * Sets all components of the vector at once.
   * @param xyzw - An array containing the new x, y, z, and w components.
   */
  set xyzw(xyzw: ArrayVector4D) {
    this[SET_4D](xyzw[0] ?? 0, xyzw[1] ?? 0, xyzw[2] ?? 0, xyzw[3] ?? 0);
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
   * Atomically updates all components and triggers `onChange` once if any changed.
   * @param x - The new x-component.
   * @param y - The new y-component.
   * @param z - The new z-component.
   * @param w - The new w-component.
   */
  [SET_4D](x: number, y: number, z: number, w: number): void {
    if (
      this.target[this.ix] === x &&
      this.target[this.iy] === y &&
      this.target[this.iz] === z &&
      this.target[this.iw] === w
    ) {
      return;
    }
    this.target[this.ix] = x;
    this.target[this.iy] = y;
    this.target[this.iz] = z;
    this.target[this.iw] = w;
    this.onChange?.(this);
  }

  /**
   * Gets the magnitude (length) of the vector.
   * @returns The magnitude of the vector.
   */
  get magnitude(): number {
    const x = this.target[this.ix];
    const y = this.target[this.iy];
    const z = this.target[this.iz];
    const w = this.target[this.iw];
    return Math.sqrt(x * x + y * y + z * z + w * w);
  }

  /**
   * Sets the magnitude (length) of the vector, maintaining its direction.
   * @param m - The new magnitude.
   */
  set magnitude(m: number) {
    const x = this.target[this.ix];
    const y = this.target[this.iy];
    const z = this.target[this.iz];
    const w = this.target[this.iw];
    const mag = Math.sqrt(x * x + y * y + z * z + w * w);
    if (mag === 0) return;
    const f = m / mag;
    this[SET_4D](x * f, y * f, z * f, w * f);
  }

  /**
   * Gets the squared magnitude of the vector.
   * @returns The squared magnitude of the vector.
   */
  get magnitudeSq(): number {
    const x = this.target[this.ix];
    const y = this.target[this.iy];
    const z = this.target[this.iz];
    const w = this.target[this.iw];
    return x * x + y * y + z * z + w * w;
  }

  /**
   * Gets the angle between the vector and the positive x-axis in radians.
   * @returns The angle in radians in the range `[0, π]`.
   */
  get angleX(): number {
    const x = this.target[this.ix];
    const y = this.target[this.iy];
    const z = this.target[this.iz];
    const w = this.target[this.iw];
    return Math.atan2(Math.sqrt(y * y + z * z + w * w), x);
  }

  /**
   * Gets the angle between the vector and the positive y-axis in radians.
   * @returns The angle in radians in the range `[0, π]`.
   */
  get angleY(): number {
    const x = this.target[this.ix];
    const y = this.target[this.iy];
    const z = this.target[this.iz];
    const w = this.target[this.iw];
    return Math.atan2(Math.sqrt(z * z + w * w + x * x), y);
  }

  /**
   * Gets the angle between the vector and the positive z-axis in radians.
   * @returns The angle in radians in the range `[0, π]`.
   */
  get angleZ(): number {
    const x = this.target[this.ix];
    const y = this.target[this.iy];
    const z = this.target[this.iz];
    const w = this.target[this.iw];
    return Math.atan2(Math.sqrt(w * w + x * x + y * y), z);
  }

  /**
   * Gets the angle between the vector and the positive w-axis in radians.
   * @returns The angle in radians in the range `[0, π]`.
   */
  get angleW(): number {
    const x = this.target[this.ix];
    const y = this.target[this.iy];
    const z = this.target[this.iz];
    const w = this.target[this.iw];
    return Math.atan2(Math.sqrt(x * x + y * y + z * z), w);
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
    yield this.target[this.ix];
    yield this.target[this.iy];
    yield this.target[this.iz];
    yield this.target[this.iw];
  }

  /**
   * Returns a string representation of the vector.
   * @returns A string in the format `"ArrayProxyVec4(x, y, z, w)"`.
   */
  toString(): string {
    return `ArrayProxyVec4(${this.target[this.ix]}, ${this.target[this.iy]}, ${this.target[this.iz]}, ${this.target[this.iw]})`;
  }

  /**
   * Converts the vector to a plain object.
   * @returns An object with `x`, `y`, `z`, and `w` properties.
   */
  toObject(): XYZWObject {
    return { x: this.target[this.ix], y: this.target[this.iy], z: this.target[this.iz], w: this.target[this.iw] };
  }

  /**
   * Serializes the vector to a JSON-friendly format.
   * @returns A plain object with `x`, `y`, `z`, and `w` properties.
   */
  toJSON(): XYZWObject {
    return this.toObject();
  }
}
