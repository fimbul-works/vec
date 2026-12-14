import type { Vec2DLike, Vec2Like } from "../2d/types.js";
import type { Vec3DLike, Vec3Like } from "../3d/types.js";
import type { Vec4DLike, Vec4Like } from "../4d/types.js";

export type Vector = Vec2DLike | Vec3DLike | Vec4DLike;
export type Width = 2 | 3 | 4;

type WidthOf<V extends Vector> = V extends Float32Array | Float64Array
  ? Width
  : V extends Vec4DLike
    ? 4
    : V extends Vec3DLike
      ? 3
      : 2;

type Family = "xyzw" | "rgba" | "stpq";

type Components<F extends Family, W extends Width> = F extends `${infer A}${infer B}${infer C}${infer D}`
  ? A | B | (4 extends W ? C | D : 3 extends W ? C : never)
  : never;

type ReadMask<C extends string> = `${C}${C}` | `${C}${C}${C}` | `${C}${C}${C}${C}`;

type UniquePair<C extends string> = { [A in C]: `${A}${Exclude<C, A>}` }[C];
type UniqueTriple<C extends string> = { [A in C]: `${A}${UniquePair<Exclude<C, A>>}` }[C];
type UniqueQuad<C extends string> = { [A in C]: `${A}${UniqueTriple<Exclude<C, A>>}` }[C];

type WriteMask<C extends string, W extends Width> = W extends 2
  ? UniquePair<C>
  : W extends 3
    ? UniqueTriple<C>
    : UniqueQuad<C>;

type MaskWidth<K extends string> = K extends `${infer _A}${infer _B}${infer Rest}`
  ? Rest extends ""
    ? 2
    : Rest extends `${infer _C}${infer Tail}`
      ? Tail extends ""
        ? 3
        : 4
      : never
  : never;

type ReadMasks<V extends Vector> = { [F in Family]: ReadMask<Components<F, WidthOf<V>>> }[Family];
type WriteMasks<V extends Vector, O extends Vector> = {
  [F in Family]: WriteMask<Components<F, WidthOf<O>>, WidthOf<V>>;
}[Family];

type Fits<W extends Width> = W extends 4 ? 2 | 3 | 4 : W extends 3 ? 2 | 3 : 2;

export type ReadKeys<V extends Vector, K extends string> = string extends K ? K : K extends ReadMasks<V> ? K : never;

export type WriteKeys<V extends Vector, K extends string, O extends Vector> = string extends K
  ? K
  : K extends WriteMasks<V, O>
    ? K
    : never;

export type ReadOutput<K extends string, O extends Vector> = string extends K
  ? O
  : [MaskWidth<K>] extends [Fits<WidthOf<O>>]
    ? O
    : never;

type ResultByWidth = { 2: Vec2Like; 3: Vec3Like; 4: Vec4Like };
export type ReadResult<K extends string> = ResultByWidth[string extends K ? Width : MaskWidth<K>];
