import { vectorComponents } from "../../vector-components.js";
import { write3D } from "./write-3d.js";

/**
 * Creates a 3D vector using the configured constructor.
 * A single scalar fills every component. Otherwise, components are read left to right.
 * @param args - Numbers, vector instances, or numeric arrays, including typed arrays.
 * @returns A new vector with the collected components.
 * @throws {RangeError} If too few components are supplied or an argument follows the last one used.
 * @throws {TypeError} If an argument cannot provide numeric components.
 */
export function vec3(...args: (number | Iterable<number>)[]) {
  const [x, y, z] = vectorComponents(3, args);
  return write3D(x, y, z);
}
