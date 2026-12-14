import type { Vec2DLike } from "../2d/types.js";
import { write2D } from "../2d/utils/write-2d.js";
import type { Vec3DLike } from "../3d/types.js";
import { write3D } from "../3d/utils/write-3d.js";
import type { Vec4DLike } from "../4d/types.js";
import { write4D } from "../4d/utils/write-4d.js";
import { SET_2D, SET_3D, SET_4D } from "../constants.js";
import { readComponent } from "./read-components.js";
import type { Vector } from "./types.js";
import { writeComponent } from "./write-component.js";

/**
 * Writes selected components, using a single bulk assignment when the destination supports it.
 * @param out - Destination vector.
 * @param width - Number of components in the destination.
 * @param indices - Validated zero-based destination indices.
 * @param values - Values corresponding to the destination indices in the same order.
 */
export function writeSwizzleComponents(
  out: Vector,
  width: number,
  indices: readonly number[],
  values: readonly number[],
): void {
  const bulkSetter = width === 2 ? SET_2D : width === 3 ? SET_3D : SET_4D;

  if (bulkSetter in out) {
    const components = Array.from({ length: width }, (_, index) => {
      const selected = indices.indexOf(index);
      return selected === -1 ? readComponent(out, index) : values[selected];
    });
    const [x, y, z, w] = components;
    if (SET_2D === bulkSetter) write2D(x, y, out as Vec2DLike);
    else if (SET_3D === bulkSetter) write3D(x, y, z, out as Vec3DLike);
    else write4D(x, y, z, w, out as Vec4DLike);
  } else {
    indices.forEach((index, position) => writeComponent(out, index, values[position]));
  }
}
