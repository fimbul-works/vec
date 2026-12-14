import type { XYZWObject } from "../4d/types.js";
import { componentKeys } from "./contants.js";
import type { Vector } from "./types.js";

export function writeComponent(vector: Vector, index: number, value: number): void {
  if ("x" in vector) {
    (vector as XYZWObject)[componentKeys[index]] = value;
  } else {
    vector[index] = value;
  }
}
