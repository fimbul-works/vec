import { describe, expect, test } from "vitest";
import {
  ArrayProxyVec2,
  type ArrayVector2D,
  add2D,
  clamp2D,
  clone2D,
  divide2D,
  dot2D,
  isEqual2D,
  lerp2D,
  limitMax2D,
  limitMin2D,
  lookAt2D,
  multiply2D,
  negate2D,
  normalize2D,
  ProxyVec2,
  project2D,
  reflect2D,
  rotate2D,
  rotateAround2D,
  scale2D,
  setMagnitude2D,
  subtract2D,
  turnLeft2D,
  turnRight2D,
  Vec2,
  type Vec2DLike,
  type Vec2Like,
} from "./index.js";

function createCallbackProxy(initial: [number, number] = [0, 0]): ProxyVec2 {
  const backing: [number, number] = [...initial];
  return new ProxyVec2(
    () => backing[0],
    () => backing[1],
    (x) => {
      backing[0] = x;
    },
    (y) => {
      backing[1] = y;
    },
  );
}

describe("2D integration", () => {
  describe("polymorphic input and output interoperability", () => {
    const makeAllTargets = (): Array<[string, () => Vec2DLike, (v: Vec2DLike) => [number, number]]> => {
      const list: Array<[string, () => Vec2DLike, (v: Vec2DLike) => [number, number]]> = [
        ["Vec2", () => new Vec2(3, 4), (v) => [(v as Vec2).x, (v as Vec2).y]],
        ["ProxyVec2", () => createCallbackProxy([3, 4]), (v) => [(v as ProxyVec2).x, (v as ProxyVec2).y]],
        [
          "ArrayProxyVec2",
          () => new ArrayProxyVec2([3, 4], 0, 0),
          (v) => [(v as ArrayProxyVec2<number[]>).x, (v as ArrayProxyVec2<number[]>).y],
        ],
        [
          "XYObject",
          () => ({ x: 3, y: 4 }),
          (v) => [(v as { x: number; y: number }).x, (v as { x: number; y: number }).y],
        ],
        ["Tuple", () => [3, 4] as ArrayVector2D, (v) => [(v as ArrayVector2D)[0], (v as ArrayVector2D)[1]]],
        ["Float32Array", () => new Float32Array([3, 4]), (v) => [(v as Float32Array)[0], (v as Float32Array)[1]]],
        ["Float64Array", () => new Float64Array([3, 4]), (v) => [(v as Float64Array)[0], (v as Float64Array)[1]]],
      ];
      return list;
    };

    test("every representation works as input and as out", () => {
      const targets = makeAllTargets();
      for (const [, makeA, readA] of targets) {
        for (const [, makeB] of targets) {
          for (const [, makeOut, readOut] of targets) {
            const a = makeA();
            const b = makeB();
            const out = makeOut();

            const allocated = add2D(a, b);
            expect(allocated).toBeInstanceOf(Vec2);
            expect(allocated.xy).toEqual([6, 8]);
            expect(readA(a)).toEqual([3, 4]);

            const returned = add2D(a, b, out);
            expect(returned).toBe(out);
            expect(readOut(out)).toEqual([6, 8]);
          }
        }
      }
    });

    test("out preserves exact static return type", () => {
      const tupleOut: ArrayVector2D = [0, 0];
      const rTuple: ArrayVector2D = add2D([1, 2], [3, 4], tupleOut);
      expect(rTuple).toBe(tupleOut);
      expect(rTuple).toEqual([4, 6]);

      const f32Out = new Float32Array(2);
      const rF32: Float32Array = multiply2D({ x: 2, y: 3 }, [4, 5], f32Out);
      expect(rF32).toBe(f32Out);
      expect([...rF32]).toEqual([8, 15]);

      const objOut = { x: 0, y: 0 };
      const rObj: { x: number; y: number } = subtract2D([5, 7], { x: 2, y: 3 }, objOut);
      expect(rObj).toBe(objOut);
      expect(rObj).toEqual({ x: 3, y: 4 });
    });
  });

  describe(".apply() method chaining and type safety", () => {
    test("chains 0-, 1-, and 2-extra-arg operators across all container classes", () => {
      let arrayProxyChanges = 0;
      const arrayProxy = new ArrayProxyVec2([1, 2], 0, 0, {
        onChange: () => {
          arrayProxyChanges += 1;
        },
      });
      expect(arrayProxyChanges).toBe(1);

      const containers: Vec2Like[] = [new Vec2(1, 2), createCallbackProxy([1, 2]), arrayProxy];

      for (const v of containers) {
        const chained = v
          .apply(add2D, [2, 2]) // (3, 4)
          .apply(scale2D, 2) // (6, 8)
          .apply(limitMax2D, 5) // (3, 4)
          .apply(turnLeft2D) // (-4, 3)
          .apply(turnRight2D) // (3, 4)
          .apply(negate2D) // (-3, -4)
          .apply(negate2D) // (3, 4)
          .apply(normalize2D) // (0.6, 0.8)
          .apply(setMagnitude2D, 5) // (3, 4)
          .apply(clamp2D, 1, 10) // (3, 4) — unchanged
          .apply(lerp2D, { x: 5, y: 6 }, 0.5) // (4, 5)
          .apply(subtract2D, [1, 1]) // (3, 4)
          .apply(multiply2D, [2, 2]) // (6, 8)
          .apply(divide2D, [2, 2]) // (3, 4)
          .apply(lookAt2D, [0, 1]) // (0, 5)
          .apply(project2D, [0, 1]) // (0, 5) — unchanged
          .apply(reflect2D, [0, 1]) // (0, -5)
          .apply(rotate2D, Math.PI) // (0, 5)
          .apply(rotateAround2D, Math.PI, [0, 2.5]) // (0, 0)
          .apply(limitMin2D, 0) // (0, 0) — unchanged
          .apply(clone2D); // (0, 0) — unchanged

        expect(chained).toBe(v);
        expect(v.x).toBeCloseTo(0);
        expect(v.y).toBeCloseTo(0);
      }

      // 1 initial onChange + 17 mutating steps (4 no-op steps skipped) = 18
      expect(arrayProxyChanges).toBe(18);
    });

    test("rejects invalid .apply() calls at compile time", () => {
      const _compileTimeOnly = () => {
        const v1 = new Vec2(1, 2);
        const v2 = new Vec2(3, 4);
        const v3 = new Vec2(5, 6);

        // @ts-expect-error - cannot pass explicit out argument to .apply()
        v1.apply(add2D, v2, v3);

        // @ts-expect-error - missing required second vector argument
        v1.apply(add2D);

        // @ts-expect-error - scalar-returning operator cannot be passed to .apply()
        v1.apply(dot2D, v2);

        // @ts-expect-error - boolean-returning operator cannot be passed to .apply()
        v1.apply(isEqual2D, v2);
      };

      expect(typeof _compileTimeOnly).toBe("function");
    });
  });
});
