import ts from "typescript";
import { expect, test, vi } from "vitest";

const readme = ts.sys.readFile("README.md") ?? "";
const { name: packageName } = JSON.parse(ts.sys.readFile("package.json") ?? "{}") as { name: string };
const examples = Array.from(readme.matchAll(/^```ts\r?\n([\s\S]*?)^```\s*$/gm), ([, code]) => code);

const checks = [
  {
    name: "standalone operations",
    assertions: `
      expect(next.constructor.name).toBe("Vec2");
      expect(next.xy).toEqual([4, 6]);
      expect(speed).toBe(5);
      expect(unit[0]).toBeCloseTo(0.6);
      expect(unit[1]).toBeCloseTo(0.8);
      expect(position).toEqual({ x: 4, y: 6 });
    `,
  },
  {
    name: "vector containers and factories",
    assertions: `
      expect(direction).toBeInstanceOf(Vec3);
      expect(direction.x).toBeCloseTo(3);
      expect(direction.y).toBe(0);
      expect(direction.z).toBeCloseTo(4);
      expect(filled).toEqual(new Vec3(2, 2, 2));
      expect(combined).toEqual(new Vec3(1, 2, 3));
    `,
  },
  {
    name: "interleaved array proxy",
    assertions: `
      expect(console.log).toHaveBeenCalledExactlyOnceWith([2, 4, 6]);
      expect([...buffer]).toEqual([2, 10, 4, 20, 6, 30]);
    `,
  },
  {
    name: "swizzles",
    assertions: `
      expect(expanded).toBeInstanceOf(Vec4);
      expect(expanded.xyzw).toEqual([2, 2, 7, 7]);
      expect(tuple).toEqual([7, 2]);
      expect(dest.xyzw).toEqual([1, 9, 3, 8]);
      expect(source.xy).toEqual([7, 2]);
    `,
  },
  {
    name: "GL aliases and allocation",
    assertions: `
      expect(color.x).toBe(1);
      expect(brighter).toBeInstanceOf(GLVec4);
      expect(brighter.rgba).toEqual([1, expect.closeTo(0.3), 0.4, 1]);
    `,
  },
];

const entryPoints = new Map([
  [packageName, { path: "src/index.ts", load: () => import("./index.js") }],
  [`${packageName}/2d`, { path: "src/2d/index.ts", load: () => import("./2d/index.js") }],
  [`${packageName}/3d`, { path: "src/3d/index.ts", load: () => import("./3d/index.js") }],
  [`${packageName}/gl`, { path: "src/index.gl.ts", load: () => import("./index.gl.js") }],
]);

test("covers every README example and names the package in the installation command", () => {
  expect(examples).toHaveLength(checks.length);
  expect(readme.match(/^```sh\r?\n([^\r\n]+)\r?\n```$/m)?.[1]).toBe(`npm install ${packageName}`);
});

test("README TypeScript examples type-check against the public entry points", () => {
  const sources = new Map(examples.map((code, index) => [ts.sys.resolvePath(`README-example-${index}.ts`), code]));
  const options: ts.CompilerOptions = {
    target: ts.ScriptTarget.ESNext,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    strict: true,
    skipLibCheck: true,
    noEmit: true,
    paths: Object.fromEntries([...entryPoints].map(([name, entry]) => [name, [ts.sys.resolvePath(entry.path)]])),
  };
  const host = ts.createCompilerHost(options);
  const readFile = host.readFile.bind(host);
  host.readFile = (file) => sources.get(file) ?? readFile(file);

  const program = ts.createProgram([...sources.keys()], options, host);
  const diagnostics = ts.getPreEmitDiagnostics(program);
  expect(ts.formatDiagnosticsWithColorAndContext(diagnostics, host)).toBe("");
});

test.each(checks.map((check, index) => ({ ...check, code: examples[index] })))(
  "README example works as shown for $name",
  async ({ assertions, code }) => {
    vi.resetModules();
    const imports = ts.preProcessFile(code).importedFiles;
    const modules = new Map(
      await Promise.all(
        imports.map(async ({ fileName }) => {
          const entry = entryPoints.get(fileName);
          if (!entry) throw new Error(`Unknown README import: ${fileName}`);
          return [fileName, await entry.load()] as const;
        }),
      ),
    );
    const load = (name: string) => {
      if (!modules.has(name)) throw new Error(`Unknown README import: ${name}`);
      return modules.get(name);
    };
    const { outputText } = ts.transpileModule(`${code}\n${assertions}`, {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ESNext },
    });
    const run = new Function("require", "exports", "expect", "console", outputText);
    run(load, {}, expect, { log: vi.fn() });
  },
);
