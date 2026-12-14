import type { Vector } from "./types.js";

export function vectorWidth(vector: Vector): number {
  if (Array.isArray(vector) || vector instanceof Float32Array || vector instanceof Float64Array) {
    return vector.length;
  }
  if (vector && typeof vector === "object" && "x" in vector && "y" in vector) {
    if (!("z" in vector)) return 2;
    return "w" in vector ? 4 : 3;
  }
  throw new TypeError("Expected a vector-like object or array");
}
