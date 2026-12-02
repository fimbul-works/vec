import { isFn } from "@fimbul-works/hvat";
import { PI2, SET_2D } from "../../constants.js";
import type { ProxyArrayVectorTarget, XYObject } from "../../types.js";
import type { ArrayVector2D, Settable2D, Vec2DLike, Vec2Like } from "../types.js";

/**
 * Configuration options for `ArrayProxyVec2`.
 */
export interface ArrayProxyVec2Options<T extends ProxyArrayVectorTarget> {
  /**
   * Initial values written into the target array upon construction.
   */
  defaultValue?: Vec2DLike;
  /**
   * Callback invoked whenever the vector's components or binding change.
   */
  onChange?: (v: ArrayProxyVec2<T>) => void;
}

/**
 * Proxying 2D vector backed by an interleaved array or TypedArray.
 */
export class ArrayProxyVec2<T extends ProxyArrayVectorTarget> implements Vec2Like, Settable2D {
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
   * Callback to be invoked whenever properties change.
   */
  public onChange?: (v: ArrayProxyVec2<T>) => void;

  /**
   * Creates a new `ArrayProxyVec2` instance.
   * @param target - The target array.
   * @param offset - The offset in the array.
   * @param gap - Gap between components (stride).
   * @param options - Optional configuration (`defaultValue`, `onChange`).
   * @throws Error when `offset` is negative or not an integer.
   * @throws Error when `gap` is negative or not an integer.
   * @throws Error when the y-component index is out of target array bounds.
   */
  constructor(target: T, offset: number, gap: number = 0, options: ArrayProxyVec2Options<T> = {}) {
    this.target = target;
    this._offset = offset;
    this.gap = gap;
    this.bind(target, offset, gap);

    if (options.defaultValue) {
      const d = options.defaultValue;
      if ("x" in d) {
        this.target[this.ix] = d.x;
        this.target[this.iy] = d.y;
      } else {
        this.target[this.ix] = d[0] ?? 0;
        this.target[this.iy] = d[1] ?? 0;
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
   * @throws Error when the y-component index is out of target array bounds.
   */
  public bind(target: T, offset: number, gap: number): void {
    if (!Number.isInteger(offset) || offset < 0) throw new Error(`Invalid offset: ${offset}`);
    if (!Number.isInteger(gap) || gap < 0) throw new Error(`Invalid gap: ${gap}`);

    const y = offset + gap + 1;
    if (y >= target.length) throw new Error(`Index out of bounds: ${y} >= ${target.length}`);

    this.target = target;
    this._offset = offset;
    this.gap = gap;
    this.ix = offset;
    this.iy = y;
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
   * @throws Error when the y-component index is out of target bounds.
   */
  set offset(offset: number) {
    this.bind(this.target, offset, this.gap);
    this.onChange?.(this);
  }

  /**
   * Range of min and max component indices.
   */
  get indexRange(): readonly [number, number] {
    return [this.ix, this.iy] as const;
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
   * Gets a copy of the vector's components as a 2-element array.
   * @returns A tuple `[x, y]`.
   */
  get xy(): ArrayVector2D {
    return [this.target[this.ix], this.target[this.iy]];
  }

  /**
   * Sets both components of the vector at once.
   * @param xy - An array containing the new x and y components.
   */
  set xy(xy: ArrayVector2D) {
    this[SET_2D](xy[0] ?? 0, xy[1] ?? 0);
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
   * Atomically updates both components and triggers `onChange` once if either changed.
   * @param x - The new x-component.
   * @param y - The new y-component.
   */
  [SET_2D](x: number, y: number): void {
    if (this.target[this.ix] === x && this.target[this.iy] === y) return;
    this.target[this.ix] = x;
    this.target[this.iy] = y;
    this.onChange?.(this);
  }

  /**
   * Gets the magnitude (length) of the vector.
   * @returns The magnitude of the vector.
   */
  get magnitude(): number {
    const x = this.target[this.ix];
    const y = this.target[this.iy];
    return Math.sqrt(x * x + y * y);
  }

  /**
   * Sets the magnitude (length) of the vector, maintaining its direction.
   * @param m - The new magnitude.
   */
  set magnitude(m: number) {
    const x = this.target[this.ix];
    const y = this.target[this.iy];
    const mag = Math.sqrt(x * x + y * y);
    if (mag === 0) return;
    const f = m / mag;
    this[SET_2D](x * f, y * f);
  }

  /**
   * Gets the squared magnitude of the vector.
   * @returns The squared magnitude of the vector.
   */
  get magnitudeSq(): number {
    const x = this.target[this.ix];
    const y = this.target[this.iy];
    return x * x + y * y;
  }

  /**
   * Gets the angle between the vector and the positive x-axis in radians.
   * @returns The angle in radians, always in the range `[0, 2π)`.
   */
  get angleX(): number {
    const a = Math.atan2(this.target[this.iy], this.target[this.ix]);
    return a < 0 ? a + PI2 : a;
  }

  /**
   * Sets the angle between the vector and the positive x-axis, maintaining the vector's magnitude.
   * @param phi - The new angle in radians.
   */
  set angleX(phi: number) {
    const x = this.target[this.ix];
    const y = this.target[this.iy];
    const m = Math.sqrt(x * x + y * y);
    this[SET_2D](m * Math.cos(phi), m * Math.sin(phi));
  }

  /**
   * Gets the angle between the vector and the positive y-axis in radians.
   * @returns The angle in radians, always in the range `[0, 2π)`.
   */
  get angleY(): number {
    const a = -Math.atan2(this.target[this.ix], this.target[this.iy]);
    return a < 0 ? a + PI2 : a;
  }

  /**
   * Sets the angle between the vector and the positive y-axis, maintaining the vector's magnitude.
   * @param phi - The new angle in radians.
   */
  set angleY(phi: number) {
    const x = this.target[this.ix];
    const y = this.target[this.iy];
    const m = Math.sqrt(x * x + y * y);
    this[SET_2D](m * -Math.sin(phi), m * Math.cos(phi));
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
    yield this.target[this.ix];
    yield this.target[this.iy];
  }

  /**
   * Returns a string representation of the vector.
   * @returns A string in the format `"ArrayProxyVec2(x, y)"`.
   */
  toString(): string {
    return `ArrayProxyVec2(${this.target[this.ix]}, ${this.target[this.iy]})`;
  }

  /**
   * Converts the vector to a plain object.
   * @returns An object with `x` and `y` properties.
   */
  toObject(): XYObject {
    return { x: this.target[this.ix], y: this.target[this.iy] };
  }

  /**
   * Serializes the vector to a JSON-friendly format.
   * @returns A plain object with `x` and `y` properties.
   */
  toJSON(): XYObject {
    return this.toObject();
  }
}
