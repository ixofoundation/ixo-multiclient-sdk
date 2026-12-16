/**
 * Post-build step:
 *  - marks module/ as ESM and main/ as CommonJS via nested package.json files,
 *    so Node.js interprets the .js files in each tree correctly regardless of
 *    the root package type
 *  - re-declares sideEffects close to the files for bundlers that read the
 *    nearest package.json (webpack, Turbopack): every module is side-effect
 *    free except codegen/helpers.js, which installs `long` into protobufjs
 *    (`_m0.util.Long = Long; _m0.configure()`) so int64 fields decode to Long.
 *    Dropping it would silently turn int64 values into lossy JS numbers.
 */
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");

const sideEffects = ["./codegen/helpers.js"];
const markers = [
  ["module", { type: "module", sideEffects }],
  ["main", { type: "commonjs", sideEffects }],
];

for (const [dir, content] of markers) {
  const target = path.join(root, dir, "package.json");
  fs.writeFileSync(target, JSON.stringify(content, null, 2) + "\n");
  console.log(`wrote ${path.relative(root, target)}`);
}
