import type { XYZWObject } from "../4d/types.js";
import { componentKeys } from "./contants.js";
import type { Vector } from "./types.js";

export function readComponent(vector: Vector, index: number): number {
  const component = "x" in vector ? (vector as XYZWObject)[componentKeys[index]] : vector[index];
  if (typeof component !== "number") {
    throw new TypeError(`Swizzle component "${componentKeys[index]}" must be numeric`);
  }
  return component;
}
