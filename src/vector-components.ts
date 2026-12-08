/** Collects constructor components from scalars and iterable vectors in argument order. */
export function vectorComponents(size: 2 | 3 | 4, args: readonly (number | Iterable<number>)[]): number[] {
  const first = args[0];
  if (args.length === 1 && typeof first === "number") {
    return Array<number>(size).fill(first);
  }

  const components: number[] = [];
  for (const arg of args) {
    if (components.length === size) {
      throw new RangeError(`vec${size} received an argument after all components were filled`);
    }

    if (typeof arg === "number") {
      components.push(arg);
    } else {
      for (const component of arg) {
        if (typeof component !== "number") {
          throw new TypeError(`vec${size} requires numeric components`);
        }
        components.push(component);
        if (components.length === size) break;
      }
    }
  }

  if (components.length < size) {
    throw new RangeError(`vec${size} needs ${size} components, but received ${components.length}`);
  }
  return components;
}
