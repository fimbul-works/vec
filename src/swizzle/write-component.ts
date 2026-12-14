import type { XYZWObject } from "../4d/types.js";
import { componentKeys } from "./contants.js";
import type { Vector } from "./types.js";

/**
 * Writes a value to one Cartesian property or indexed element.
 * @param vector - Destination vector.
 * @param index - Validated zero-based component index in canonical order.
 * @param value - Numeric value to assign.
 */
export function writeComponent(vector: Vector, index: number, value: number): void {
  if ("x" in vector) {
    (vector as XYZWObject)[componentKeys[index]] = value;
  } else {
    vector[index] = value;
  }
}
