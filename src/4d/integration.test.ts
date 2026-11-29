import { describe, expect, test } from "vitest";
import {
  ArrayProxyVec4,
  type ArrayVector4D,
  add4D,
  clamp4D,
  clone4D,
  divide4D,
  dot4D,
  isEqual4D,
  lerp4D,
  limitMax4D,
  limitMin4D,
  lookAt4D,
  multiply4D,
  negate4D,
  normalize4D,
  ProxyVec4,
  project4D,
  reflect4D,
  scale4D,
  setMagnitude4D,
  subtract4D,
  Vec4,
  type Vec4DLike,
  type Vec4Like,
} from "./index.js";

function createCallbackProxy(initial: [number, number, number, number] = [0, 0, 0, 0]): ProxyVec4 {
  const backing: [number, number, number, number] = [...initial];
  return new ProxyVec4(
    () => backing[0],
    () => backing[1],
    () => backing[2],
    () => backing[3],
    (x) => {
      backing[0] = x;
    },
    (y) => {
      backing[1] = y;
    },
    (z) => {
      backing[2] = z;
    },
    (w) => {
      backing[3] = w;
    },
  );
}

describe("4D integration", () => {
  describe("polymorphic input and output interoperability", () => {
    const makeAllTargets = (): Array<[string, () => Vec4DLike, (v: Vec4DLike) => [number, number, number, number]]> => [
      ["Vec4", () => new Vec4(1, 2, 3, 4), (v) => [(v as Vec4).x, (v as Vec4).y, (v as Vec4).z, (v as Vec4).w]],
      [
        "ProxyVec4",
        () => createCallbackProxy([1, 2, 3, 4]),
        (v) => [(v as ProxyVec4).x, (v as ProxyVec4).y, (v as ProxyVec4).z, (v as ProxyVec4).w],
      ],
      [
        "ArrayProxyVec4",
        () => new ArrayProxyVec4([1, 2, 3, 4], 0, 0),
        (v) => [
          (v as ArrayProxyVec4<number[]>).x,
          (v as ArrayProxyVec4<number[]>).y,
          (v as ArrayProxyVec4<number[]>).z,
          (v as ArrayProxyVec4<number[]>).w,
        ],
      ],
      [
        "XYZWObject",
        () => ({ x: 1, y: 2, z: 3, w: 4 }),
        (v) => [
          (v as { x: number; y: number; z: number; w: number }).x,
          (v as { x: number; y: number; z: number; w: number }).y,
          (v as { x: number; y: number; z: number; w: number }).z,
          (v as { x: number; y: number; z: number; w: number }).w,
        ],
      ],
      [
        "Tuple",
        () => [1, 2, 3, 4] as ArrayVector4D,
        (v) => [(v as ArrayVector4D)[0], (v as ArrayVector4D)[1], (v as ArrayVector4D)[2], (v as ArrayVector4D)[3]],
      ],
      [
        "Float32Array",
        () => new Float32Array([1, 2, 3, 4]),
        (v) => [(v as Float32Array)[0], (v as Float32Array)[1], (v as Float32Array)[2], (v as Float32Array)[3]],
      ],
      [
        "Float64Array",
        () => new Float64Array([1, 2, 3, 4]),
        (v) => [(v as Float64Array)[0], (v as Float64Array)[1], (v as Float64Array)[2], (v as Float64Array)[3]],
      ],
    ];

    test("every representation works as input and as out", () => {
      const targets = makeAllTargets();
      for (const [, makeA, readA] of targets) {
        for (const [, makeB] of targets) {
          for (const [, makeOut, readOut] of targets) {
            const a = makeA();
            const b = makeB();
            const out = makeOut();

            const allocated = add4D(a, b);
            expect(allocated).toBeInstanceOf(Vec4);
            expect(allocated.xyzw).toEqual([2, 4, 6, 8]);
            expect(readA(a)).toEqual([1, 2, 3, 4]);

            const returned = add4D(a, b, out);
            expect(returned).toBe(out);
            expect(readOut(out)).toEqual([2, 4, 6, 8]);
          }
        }
      }
    });

    test("out preserves exact static return type", () => {
      const tupleOut: ArrayVector4D = [0, 0, 0, 0];
      const rTuple: ArrayVector4D = add4D([1, 2, 3, 4], [5, 6, 7, 8], tupleOut);
      expect(rTuple).toBe(tupleOut);
      expect(rTuple).toEqual([6, 8, 10, 12]);

      const f32Out = new Float32Array(4);
      const rF32: Float32Array = multiply4D({ x: 2, y: 3, z: 4, w: 5 }, [6, 7, 8, 9], f32Out);
      expect(rF32).toBe(f32Out);
      expect([...rF32]).toEqual([12, 21, 32, 45]);

      const objOut = { x: 0, y: 0, z: 0, w: 0 };
      const rObj: { x: number; y: number; z: number; w: number } = subtract4D(
        [5, 7, 9, 11],
        { x: 2, y: 3, z: 4, w: 5 },
        objOut,
      );
      expect(rObj).toBe(objOut);
      expect(rObj).toEqual({ x: 3, y: 4, z: 5, w: 6 });
    });
  });

  describe(".apply() method chaining and type safety", () => {
    test("chains 0-, 1-, and 2-extra-arg operators across all container classes", () => {
      let arrayProxyChanges = 0;
      const arrayProxy = new ArrayProxyVec4([0, 1, 2, 3], 0, 0, {
        onChange: () => {
          arrayProxyChanges += 1;
        },
      });
      expect(arrayProxyChanges).toBe(1);

      const containers: Vec4Like[] = [new Vec4(0, 1, 2, 3), createCallbackProxy([0, 1, 2, 3]), arrayProxy];

      for (const v of containers) {
        const chained = v
          .apply(add4D, [1, 1, 0, 1]) // (1, 2, 2, 4) -> mag 5
          .apply(scale4D, 2) // (2, 4, 4, 8) -> mag 10
          .apply(limitMax4D, 5) // (1, 2, 2, 4) -> mag 5
          .apply(negate4D) // (-1, -2, -2, -4)
          .apply(negate4D) // (1, 2, 2, 4)
          .apply(normalize4D) // (0.2, 0.4, 0.4, 0.8)
          .apply(setMagnitude4D, 5) // (1, 2, 2, 4)
          .apply(clamp4D, 1, 10) // (1, 2, 2, 4) — unchanged
          .apply(lerp4D, { x: 3, y: 4, z: 4, w: 6 }, 0.5) // (2, 3, 3, 5)
          .apply(subtract4D, [1, 1, 1, 1]) // (1, 2, 2, 4)
          .apply(multiply4D, [2, 2, 2, 2]) // (2, 4, 4, 8)
          .apply(divide4D, [2, 2, 2, 2]) // (1, 2, 2, 4)
          .apply(lookAt4D, [0, 0, 0, 1]) // (0, 0, 0, 5)
          .apply(project4D, [0, 0, 0, 1]) // (0, 0, 0, 5) — unchanged
          .apply(reflect4D, [0, 0, 0, 1]) // (0, 0, 0, -5)
          .apply(limitMin4D, 0) // (0, 0, 0, -5) — unchanged
          .apply(clone4D); // (0, 0, 0, -5) — unchanged

        expect(chained).toBe(v);
        expect(v.x).toBeCloseTo(0);
        expect(v.y).toBeCloseTo(0);
        expect(v.z).toBeCloseTo(0);
        expect(v.w).toBeCloseTo(-5);
      }

      // 1 initial onChange + 13 mutating steps (4 exact no-op steps skipped: clamp4D, project4D, limitMin4D, clone4D) = 14
      expect(arrayProxyChanges).toBe(14);
    });

    test("rejects invalid .apply() calls at compile time", () => {
      const _compileTimeOnly = () => {
        const v1 = new Vec4(1, 2, 3, 4);
        const v2 = new Vec4(5, 6, 7, 8);
        const v3 = new Vec4(9, 10, 11, 12);

        // @ts-expect-error - cannot pass explicit out argument to .apply()
        v1.apply(add4D, v2, v3);

        // @ts-expect-error - missing required second vector argument
        v1.apply(add4D);

        // @ts-expect-error - scalar-returning operator cannot be passed to .apply()
        v1.apply(dot4D, v2);

        // @ts-expect-error - boolean-returning operator cannot be passed to .apply()
        v1.apply(isEqual4D, v2);
      };

      expect(typeof _compileTimeOnly).toBe("function");
    });
  });
});
