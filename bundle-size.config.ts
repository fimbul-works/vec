import type { BundleSizeOptions } from "@fimbul-works/bundle-size";

export default {
  groups: [
    {
      name: "Bundles",
      include: ["bundles/bundle.js", "bundles/vector*.js"],
    },
    {
      name: "Base Vec Classes",
      include: "bundles/Vec*.js",
      exclude: "bundles/GL*.js",
    },
    {
      name: "Proxy Vec Classes",
      include: "bundles/*Proxy*.js",
      exclude: "bundles/GL*.js",
    },
    {
      name: "GLSL Variants",
      include: "bundles/GL*.js",
    },
    {
      name: "Swizzle operations",
      include: "bundles/swizzle.js",
    },
  ],
  minify: true,
  json: "bundle_sizes/@date-@time.json",
} as BundleSizeOptions;
