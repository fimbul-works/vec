import { vectorComponents } from "../../vector-components.js";
import { write4D } from "./write-4d.js";

/**
 * Creates a 4D vector using the configured constructor.
 * A single scalar fills every component. Otherwise, components are read left to right.
 * @param args - Numbers, vector instances, or numeric arrays, including typed arrays.
 * @throws {RangeError} If too few components are supplied or an argument follows the last one used.
 */
export function vec4(...args: (number | Iterable<number>)[]) {
  const [x, y, z, w] = vectorComponents(4, args);
  return write4D(x, y, z, w);
}
