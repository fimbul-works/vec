import { defineConfig, type UserConfig } from "tsdown";

const entryPoints = {
  bundle: "src/index.ts",
  vector2: "src/2d/index.ts",
  vector3: "src/3d/index.ts",
  vector4: "src/4d/index.ts",
  Vec2: "src/2d/classes/vec2.ts",
  Vec3: "src/3d/classes/vec3.ts",
  Vec4: "src/4d/classes/vec4.ts",
  ArrayProxyVec2: "src/2d/classes/array-proxy-vec2.ts",
  ArrayProxyVec3: "src/3d/classes/array-proxy-vec3.ts",
  ArrayProxyVec4: "src/4d/classes/array-proxy-vec4.ts",
  ProxyVec2: "src/2d/classes/proxy-vec2.ts",
  ProxyVec3: "src/3d/classes/proxy-vec3.ts",
  ProxyVec4: "src/4d/classes/proxy-vec4.ts",
  GLVec2: "src/2d/classes/gl-vec2.ts",
  GLVec3: "src/3d/classes/gl-vec3.ts",
  GLVec4: "src/4d/classes/gl-vec4.ts",
  GLArrayProxyVec2: "src/2d/classes/gl-array-proxy-vec2.ts",
  GLArrayProxyVec3: "src/3d/classes/gl-array-proxy-vec3.ts",
  GLArrayProxyVec4: "src/4d/classes/gl-array-proxy-vec4.ts",
  GLProxyVec2: "src/2d/classes/gl-proxy-vec2.ts",
  GLProxyVec3: "src/3d/classes/gl-proxy-vec3.ts",
  GLProxyVec4: "src/4d/classes/gl-proxy-vec4.ts",
  swizzle: "src/swizzle/index.ts",
};

const commonConfig: UserConfig = {
  platform: "browser",
  format: ["esm"],
  target: "es2022",
  dts: true,
  treeshake: true,
  outDir: "bundles",
  inputOptions: {
    optimization: {
      inlineConst: false,
    },
    experimental: {
      attachDebugInfo: "none",
    },
  },
};

export default defineConfig(
  Object.entries(entryPoints).map(([key, entry]) => ({
    entry: {
      [key]: entry,
    },
    ...commonConfig,
  })),
);
