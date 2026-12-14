import type { XYZWObject } from "../4d/types.js";
import { componentKeys } from "./contants.js";
import type { Vector } from "./types.js";

/**
 * Reads one component from a Cartesian property or an indexed vector.
 * @param vector - Vector containing the component.
 * @param index - Zero-based component index in canonical order.
 * @returns The selected numeric value.
 * @throws {TypeError} If the selected component is missing or nonnumeric.
 */
export function readComponent(vector: Vector, index: number): number {
  const component = "x" in vector ? (vector as XYZWObject)[componentKeys[index]] : vector[index];
  if (typeof component !== "number") {
    throw new TypeError(`Swizzle component "${componentKeys[index]}" must be numeric`);
  }
  return component;
}
