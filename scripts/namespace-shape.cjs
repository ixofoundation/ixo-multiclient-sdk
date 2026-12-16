/**
 * Records the runtime shape of the SDK's public exports (every namespace path,
 * every member, a fingerprint of every function body) so a change to how the
 * namespaces are built can be proven not to change what consumers get.
 *
 *   node scripts/namespace-shape.cjs dump <build dir: main|module> <out.json>
 *   node scripts/namespace-shape.cjs compare <before.json> <after.json>
 *
 * `main` is loaded with require(), `module` with import().
 */
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");

const hash = (s) => crypto.createHash("sha1").update(s).digest("hex").slice(0, 12);

function fingerprint(root) {
  const out = {};
  const seen = new Map(); // object -> first path (shared objects are recorded once)
  function walk(value, p, depth) {
    if (value === null || value === undefined) {
      out[p] = String(value);
      return;
    }
    const t = typeof value;
    if (t === "function") {
      out[p] = "fn:" + hash(Function.prototype.toString.call(value));
      // static members of classes / function objects
      for (const k of Object.keys(value).sort()) walk(value[k], `${p}.${k}`, depth + 1);
      return;
    }
    if (t !== "object") {
      out[p] = `${t}:${t === "bigint" ? String(value) : JSON.stringify(value)}`;
      return;
    }
    if (seen.has(value)) {
      out[p] = "ref:" + seen.get(value);
      return;
    }
    seen.set(value, p);
    if (depth > 12) {
      out[p] = "deep";
      return;
    }
    if (Array.isArray(value) || ArrayBuffer.isView(value)) {
      out[p] = `array:${value.length}`;
      value.forEach((v, i) => walk(v, `${p}[${i}]`, depth + 1));
      return;
    }
    out[p] = "object";
    for (const k of Object.keys(value).sort()) {
      if (k === "__esModule") continue;
      walk(value[k], `${p}.${k}`, depth + 1);
    }
  }
  for (const k of Object.keys(root).sort()) {
    if (k === "__esModule" || k === "default") continue;
    walk(root[k], k, 0);
  }
  return out;
}

async function dump(dir, outFile) {
  const abs = path.resolve(dir);
  const entry = path.join(abs, "index.js");
  const mod = path.basename(abs) === "module" ? await import(pathToFileURL(entry).href) : require(entry);
  const fp = fingerprint(mod);
  // "ref:" values depend on walk order, which differs between namespace
  // objects (sorted) and spread objects; normalise them to the target's fingerprint
  for (const [k, v] of Object.entries(fp)) if (v.startsWith("ref:")) fp[k] = "ref";
  fs.writeFileSync(outFile, JSON.stringify(fp));
  console.log(`${Object.keys(fp).length} paths -> ${outFile}`);
}

function compare(a, b) {
  const before = JSON.parse(fs.readFileSync(a, "utf8"));
  const after = JSON.parse(fs.readFileSync(b, "utf8"));
  const missing = Object.keys(before).filter((k) => !(k in after));
  const added = Object.keys(after).filter((k) => !(k in before));
  const changed = Object.keys(before).filter((k) => k in after && before[k] !== after[k]);
  const show = (label, list, fmt) => {
    console.log(`${label}: ${list.length}`);
    list.slice(0, 25).forEach((k) => console.log("  " + fmt(k)));
  };
  console.log(`before ${Object.keys(before).length} paths, after ${Object.keys(after).length} paths`);
  show("missing in after", missing, (k) => k);
  show("changed", changed, (k) => `${k}: ${before[k]} -> ${after[k]}`);
  show("added in after", added, (k) => k);
  process.exit(missing.length || changed.length ? 1 : 0);
}

const [cmd, x, y] = process.argv.slice(2);
if (cmd === "dump") dump(x, y);
else if (cmd === "compare") compare(x, y);
else {
  console.error("usage: dump <main|module dir> <out.json> | compare <before.json> <after.json>");
  process.exit(2);
}
