# @fimbul-works/vec

TypeScript vector math for 2D, 3D, and 4D. Use the same standalone operations with plain Cartesian objects, numeric tuples, floating-point typed arrays, and vector classes. Supply an output to reuse storage or work in place.

[![npm version](https://badge.fury.io/js/%40fimbul-works%2Fvec.svg)](https://www.npmjs.com/package/@fimbul-works/vec)
[![Bundle Size](https://img.shields.io/bundlephobia/minzip/@fimbul-works/vec)](https://bundlephobia.com/package/@fimbul-works/vec)

## Installation

```sh
npm install @fimbul-works/vec
```

## Standalone operations

Vector-producing operations such as `add2D` allocate a vector class instance by default. Pass an `out` argument to write the result into that object and get it back. Scalar operations such as `magnitude2D` return a number.

```ts
import { add2D, magnitude2D, normalize2D } from "@fimbul-works/vec/2d";

const position = { x: 3, y: 4 };
const velocity = new Float32Array([1, 2]);

const next = add2D(position, velocity); // Vec2 with x = 4, y = 6
const speed = magnitude2D(position); // 5

const unit: [number, number] = [0, 0];
normalize2D(position, unit); // Writes [0.6, 0.8] into unit
add2D(position, velocity, position); // Updates position in place
```

The dimension-specific APIs include component-wise arithmetic, dot products, normalization, interpolation, projection, reflection, and Euclidean, Manhattan, Chebyshev, and Minkowski distances. The 2D and 3D APIs also provide rotation and cross-product operations.

## Vector containers

| Family                                               | Component storage                                                                                |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `Vec2`, `Vec3`, `Vec4`                               | Own their Cartesian components.                                                                  |
| `ProxyVec2`, `ProxyVec3`, `ProxyVec4`                | Read and write components through callbacks you supply.                                          |
| `ArrayProxyVec2`, `ArrayProxyVec3`, `ArrayProxyVec4` | Read and write an existing array or floating-point typed array at a configurable offset and gap. |

All three families expose Cartesian properties and an `.apply(operation, ...args)` method for chaining in-place operations. The method passes the receiver as both the input and destination.

```ts
import { Vec3, normalize3D, scale3D, vec3 } from "@fimbul-works/vec/3d";

const direction = new Vec3(3, 0, 4).apply(normalize3D).apply(scale3D, 5);

const filled = vec3(2); // Vec3 with components 2, 2, 2
const combined = vec3([1, 2], 3); // Vec3 with components 1, 2, 3
```

An array proxy can expose a vector in interleaved data without copying it. The gap is the number of array elements skipped between component slots.

```ts
import { ArrayProxyVec3, scale3D } from "@fimbul-works/vec/3d";

const buffer = new Float32Array([1, 10, 2, 20, 3, 30]);
const position = new ArrayProxyVec3(buffer, 0, 1, {
  onChange: (vector) => console.log(vector.xyz),
});

position.apply(scale3D, 2); // Logs [2, 4, 6] once
// buffer now contains [2, 10, 4, 20, 6, 30]
```

## Swizzles

Use `getSwizzle(source, keys, out?)` to read two to four components in mask order. Repeated keys are allowed. The mask length determines the result dimension when the function allocates a vector.

Use `setSwizzle(source, keys, out)` to write the source components in canonical order into the destination positions named by the mask. The source width must match the mask length, and destination keys must be unique. Both helpers return the supplied destination and support overlapping input and output storage.

```ts
import { Vec2, Vec4, getSwizzle, setSwizzle } from "@fimbul-works/vec";

const source = new Vec2(2, 7);
const expanded = getSwizzle(source, "xxyy"); // Vec4 with components 2, 2, 7, 7

const tuple: [number, number] = [0, 0];
getSwizzle(source, "gr", tuple); // Writes [7, 2] into tuple

const dest = new Vec4(1, 2, 3, 4);
setSwizzle([8, 9], "wy", dest); // dest.xyzw is [1, 9, 3, 8]
setSwizzle(source, "yx", source); // Swaps source.x and source.y
```

Each mask uses one lowercase naming family. `xyzw`, `rgba`, and `stpq` map to the same component positions, so aliases also work on plain objects, tuples, and typed arrays. A mask such as `"xg"` mixes families and is rejected.

## GL aliases and import paths

Each container family has GL variants that expose color and texture-coordinate aliases alongside Cartesian properties. The available aliases follow the vector width, from `rg` and `st` in 2D to `rgba` and `stpq` in 4D.

```ts
import { GLVec4, add4D } from "@fimbul-works/vec/gl";

const color = new GLVec4(0.8, 0.2, 0.4, 1);
color.r = 1;
const brighter = add4D(color, [0, 0.1, 0, 0]); // Creates a GLVec4
```

| Import path                                   | Exports and defaults                                                                        |
| --------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `@fimbul-works/vec`                           | All three dimensions and both swizzle helpers.                                              |
| `@fimbul-works/vec/2d`, `/3d`, `/4d`          | Operations, types, and classes for one dimension.                                           |
| `@fimbul-works/vec/gl`                        | Root exports with GL constructors registered as the defaults for all three dimensions.      |
| `@fimbul-works/vec/2d/gl`, `/3d/gl`, `/4d/gl` | Dimension-specific exports with the corresponding GL constructor registered as the default. |

GL registration updates the shared default constructors for operations that allocate vectors, including calls through the corresponding regular entry points. To use GL properties on specific vectors, import and instantiate the GL classes directly through a regular entry point.

## API reference

See the [generated API reference](./docs/API.md) for signatures, overloads, and parameters.

# License

MIT License - See [LICENSE](LICENSE) file for details.

---

Built with 📐 by [FimbulWorks](https://github.com/fimbul-works)
