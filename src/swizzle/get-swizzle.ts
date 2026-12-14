import type { Vec2DLike, Vec2Like } from "../2d/types.js";
import { write2D } from "../2d/utils/write-2d.js";
import type { Vec3DLike, Vec3Like } from "../3d/types.js";
import { write3D } from "../3d/utils/write-3d.js";
import type { Vec4DLike, Vec4Like } from "../4d/types.js";
import { write4D } from "../4d/utils/write-4d.js";
import { parseMask } from "./parse-mask.js";
import { readComponent } from "./read-components.js";
import type { ReadKeys, ReadOutput, ReadResult, Vector } from "./types.js";
import { vectorWidth } from "./vector-width.js";
import { writeSwizzleComponents } from "./write-swizzle-components.js";

/**
 * Reads two to four components in mask order. Keys may repeat and must come
 * from a single family (xyzw, rgba, or stpq). Without an output, allocates
 * a vector using the configured constructor for the mask length.
 */
export function getSwizzle<V extends Vector, const K extends string>(
  source: V,
  keys: K & ReadKeys<NoInfer<V>, K>,
  out?: undefined,
): ReadResult<K>;
export function getSwizzle<V extends Vector, const K extends string, O extends Vector>(
  source: V,
  keys: K & ReadKeys<NoInfer<V>, K>,
  out: O & ReadOutput<NoInfer<K>, O>,
): O;
export function getSwizzle(source: Vector, keys: string, out?: Vector): Vector | Vec2Like | Vec3Like | Vec4Like {
  const indices = parseMask(keys, vectorWidth(source));
  const outWidth = out === undefined ? indices.length : vectorWidth(out);
  if (outWidth < indices.length) {
    throw new RangeError("Swizzle output is shorter than the mask");
  }

  const values = indices.map((index) => readComponent(source, index));
  if (out !== undefined && outWidth > values.length) {
    writeSwizzleComponents(
      out,
      outWidth,
      values.map((_, index) => index),
      values,
    );
    return out;
  }

  const [x, y, z, w] = values;
  switch (indices.length) {
    case 2:
      return write2D(x, y, out as Vec2DLike | undefined);
    case 3:
      return write3D(x, y, z, out as Vec3DLike | undefined);
    default:
      return write4D(x, y, z, w, out as Vec4DLike | undefined);
  }
}
