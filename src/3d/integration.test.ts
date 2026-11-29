import { describe, expect, test } from "vitest";
import {
  ArrayProxyVec3,
  type ArrayVector3D,
  add3D,
  clamp3D,
  clone3D,
  cross3D,
  divide3D,
  dot3D,
  isEqual3D,
  lerp3D,
  limitMax3D,
  limitMin3D,
  lookAt3D,
  multiply3D,
  negate3D,
  normalize3D,
  ProxyVec3,
  project3D,
  reflect3D,
  rotateX3D,
  rotateXAround3D,
  rotateY3D,
  rotateYAround3D,
  rotateZ3D,
  rotateZAround3D,
  scale3D,
  setMagnitude3D,
  subtract3D,
  Vec3,
  type Vec3DLike,
  type Vec3Like,
} from "./index.js";

function createCallbackProxy(initial: [number, number, number] = [0, 0, 0]): ProxyVec3 {
  const backing: [number, number, number] = [...initial];
  return new ProxyVec3(
    () => backing[0],
    () => backing[1],
    () => backing[2],
    (x) => {
      backing[0] = x;
    },
    (y) => {
      backing[1] = y;
    },
    (z) => {
      backing[2] = z;
    },
  );
}

describe("3D integration", () => {
  describe("polymorphic input and output interoperability", () => {
    const makeAllTargets = (): Array<[string, () => Vec3DLike, (v: Vec3DLike) => [number, number, number]]> => [
      ["Vec3", () => new Vec3(3, 4, 5), (v) => [(v as Vec3).x, (v as Vec3).y, (v as Vec3).z]],
      [
        "ProxyVec3",
        () => createCallbackProxy([3, 4, 5]),
        (v) => [(v as ProxyVec3).x, (v as ProxyVec3).y, (v as ProxyVec3).z],
      ],
      [
        "ArrayProxyVec3",
        () => new ArrayProxyVec3([3, 4, 5], 0, 0),
        (v) => [
          (v as ArrayProxyVec3<number[]>).x,
          (v as ArrayProxyVec3<number[]>).y,
          (v as ArrayProxyVec3<number[]>).z,
        ],
      ],
      [
        "XYZObject",
        () => ({ x: 3, y: 4, z: 5 }),
        (v) => [
          (v as { x: number; y: number; z: number }).x,
          (v as { x: number; y: number; z: number }).y,
          (v as { x: number; y: number; z: number }).z,
        ],
      ],
      [
        "Tuple",
        () => [3, 4, 5] as ArrayVector3D,
        (v) => [(v as ArrayVector3D)[0], (v as ArrayVector3D)[1], (v as ArrayVector3D)[2]],
      ],
      [
        "Float32Array",
        () => new Float32Array([3, 4, 5]),
        (v) => [(v as Float32Array)[0], (v as Float32Array)[1], (v as Float32Array)[2]],
      ],
      [
        "Float64Array",
        () => new Float64Array([3, 4, 5]),
        (v) => [(v as Float64Array)[0], (v as Float64Array)[1], (v as Float64Array)[2]],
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

            const allocated = add3D(a, b);
            expect(allocated).toBeInstanceOf(Vec3);
            expect(allocated.xyz).toEqual([6, 8, 10]);
            expect(readA(a)).toEqual([3, 4, 5]);

            const returned = add3D(a, b, out);
            expect(returned).toBe(out);
            expect(readOut(out)).toEqual([6, 8, 10]);
          }
        }
      }
    });

    test("out preserves exact static return type", () => {
      const tupleOut: ArrayVector3D = [0, 0, 0];
      const rTuple: ArrayVector3D = add3D([1, 2, 3], [4, 5, 6], tupleOut);
      expect(rTuple).toBe(tupleOut);
      expect(rTuple).toEqual([5, 7, 9]);

      const f32Out = new Float32Array(3);
      const rF32: Float32Array = multiply3D({ x: 2, y: 3, z: 4 }, [5, 6, 7], f32Out);
      expect(rF32).toBe(f32Out);
      expect([...rF32]).toEqual([10, 18, 28]);

      const objOut = { x: 0, y: 0, z: 0 };
      const rObj: { x: number; y: number; z: number } = subtract3D([5, 7, 9], { x: 2, y: 3, z: 4 }, objOut);
      expect(rObj).toBe(objOut);
      expect(rObj).toEqual({ x: 3, y: 4, z: 5 });
    });
  });

  describe(".apply() method chaining and type safety", () => {
    test("chains 0-, 1-, and 2-extra-arg operators across all container classes", () => {
      let arrayProxyChanges = 0;
      const arrayProxy = new ArrayProxyVec3([1, 2, 3], 0, 0, {
        onChange: () => {
          arrayProxyChanges += 1;
        },
      });
      expect(arrayProxyChanges).toBe(1);

      const containers: Vec3Like[] = [new Vec3(1, 2, 3), createCallbackProxy([1, 2, 3]), arrayProxy];

      for (const v of containers) {
        const chained = v
          .apply(add3D, [2, 2, -3]) // (3, 4, 0)
          .apply(scale3D, 2) // (6, 8, 0)
          .apply(limitMax3D, 5) // (3, 4, 0)
          .apply(negate3D) // (-3, -4, 0)
          .apply(negate3D) // (3, 4, 0)
          .apply(normalize3D) // (0.6, 0.8, 0)
          .apply(setMagnitude3D, 5) // (3, 4, 0)
          .apply(clamp3D, 1, 10) // (3, 4, 0) — unchanged
          .apply(lerp3D, { x: 5, y: 6, z: 2 }, 0.5) // (4, 5, 1)
          .apply(subtract3D, [1, 1, 1]) // (3, 4, 0)
          .apply(multiply3D, [2, 2, 1]) // (6, 8, 0)
          .apply(divide3D, [2, 2, 1]) // (3, 4, 0)
          .apply(lookAt3D, [0, 0, 1]) // (0, 0, 5)
          .apply(cross3D, [1, 0, 0]) // (0, 5, 0)
          .apply(project3D, [0, 1, 0]) // (0, 5, 0) — unchanged
          .apply(reflect3D, [0, 1, 0]) // (0, -5, 0)
          .apply(rotateX3D, Math.PI) // (0, 5, 0)
          .apply(rotateY3D, Math.PI) // (0, 5, 0) — unchanged
          .apply(rotateZ3D, Math.PI) // (0, -5, 0)
          .apply(rotateXAround3D, Math.PI, [0, -2.5, 0]) // (0, 0, 0)
          .apply(rotateYAround3D, Math.PI, [0, 0, 0]) // (0, 0, 0) — unchanged
          .apply(rotateZAround3D, Math.PI, [0, 0, 0]) // (0, 0, 0) — unchanged
          .apply(limitMin3D, 0) // (0, 0, 0) — unchanged
          .apply(clone3D); // (0, 0, 0) — unchanged

        expect(chained).toBe(v);
        expect(v.x).toBeCloseTo(0);
        expect(v.y).toBeCloseTo(0);
        expect(v.z).toBeCloseTo(0);
      }

      // 1 initial onChange + 20 mutating steps (4 exact no-op steps skipped: clamp3D, project3D, limitMin3D, clone3D) = 21
      expect(arrayProxyChanges).toBe(21);
    });

    test("rejects invalid .apply() calls at compile time", () => {
      const _compileTimeOnly = () => {
        const v1 = new Vec3(1, 2, 3);
        const v2 = new Vec3(4, 5, 6);
        const v3 = new Vec3(7, 8, 9);

        // @ts-expect-error - cannot pass explicit out argument to .apply()
        v1.apply(add3D, v2, v3);

        // @ts-expect-error - missing required second vector argument
        v1.apply(add3D);

        // @ts-expect-error - scalar-returning operator cannot be passed to .apply()
        v1.apply(dot3D, v2);

        // @ts-expect-error - boolean-returning operator cannot be passed to .apply()
        v1.apply(isEqual3D, v2);
      };

      expect(typeof _compileTimeOnly).toBe("function");
    });
  });
});
