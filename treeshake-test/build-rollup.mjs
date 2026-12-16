/**
 * Second opinion with Rollup (what Vite production builds use).
 * Bundles every entry in ./entries, then minifies the output with esbuild so
 * the numbers are comparable with build.mjs (min / gzip):
 *   - default:        respects the SDK's package.json `sideEffects`
 *   - forced-pure:    pretends every module is side-effect-free (upper bound
 *                     of what tree shaking could reach)
 */
import { rollup } from "rollup";
import { nodeResolve } from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import json from "@rollup/plugin-json";
import { gzipSync } from "node:zlib";
import { readdirSync, mkdirSync, writeFileSync } from "node:fs";
import { transform } from "esbuild";

const entries = readdirSync(new URL("./entries/", import.meta.url))
  .filter((f) => f.endsWith(".ts") && f !== "00-baseline.ts")
  .sort()
  .map((f) => `entries/${f}`);

const kb = (n) => (n / 1024).toFixed(1).padStart(8) + " KB";

async function bundleOnce(entry, moduleSideEffects) {
  const bundle = await rollup({
    input: entry,
    treeshake: { moduleSideEffects },
    onwarn: () => {},
    plugins: [
      nodeResolve({ browser: true, extensions: [".mjs", ".js", ".json", ".ts"] }),
      commonjs(),
      json(),
      {
        name: "strip-ts-types",
        async transform(code, id) {
          if (!id.endsWith(".ts")) return null;
          const esbuild = await import("esbuild");
          const out = await esbuild.transform(code, { loader: "ts" });
          return { code: out.code, map: null };
        },
      },
    ],
  });
  const { output } = await bundle.generate({ format: "esm", compact: true });
  const { code } = await transform(output[0].code, { minify: true, format: "esm", target: "es2022" });
  return { raw: Buffer.byteLength(code), gz: gzipSync(code).length };
}

async function safeBundle(entry, moduleSideEffects) {
  try {
    return await bundleOnce(entry, moduleSideEffects);
  } catch (err) {
    return { error: String(err.message || err).split("\n")[0] };
  }
}

const fmt = (r) => (r.error ? `ERROR: ${r.error.slice(0, 40)}` : `${kb(r.raw)} /${kb(r.gz)}`);
const results = [];
console.log("\n=== rollup + esbuild minify (minified / gzip) ===\n");
console.log("entry".padEnd(40) + "default".padStart(22) + "forced-pure".padStart(26));
for (const entry of entries) {
  // "default" = moduleSideEffects true, except where package.json sideEffects says otherwise
  const def = await safeBundle(entry, true);
  const pure = await safeBundle(entry, false);
  results.push({ entry: entry.replace("entries/", ""), default: def, forcedPure: pure });
  console.log(entry.padEnd(40) + fmt(def).padStart(22) + fmt(pure).padStart(26));
}
mkdirSync(new URL("./dist/", import.meta.url), { recursive: true });
writeFileSync(new URL("./dist/rollup-results.json", import.meta.url), JSON.stringify(results, null, 2));
