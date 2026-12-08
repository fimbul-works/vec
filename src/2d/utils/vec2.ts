import { vectorComponents } from "../../vector-components.js";
import { write2D } from "./write-2d.js";

/**
 * Creates a 2D vector using the configured constructor.
 * A single scalar fills every component. Otherwise, components are read left to right.
 * @param args - Numbers, vector instances, or numeric arrays, including typed arrays.
 * @throws {RangeError} If too few components are supplied or an argument follows the last one used.
 */
export function vec2(...args: (number | Iterable<number>)[]) {
  const [x, y] = vectorComponents(2, args);
  return write2D(x, y);
}
