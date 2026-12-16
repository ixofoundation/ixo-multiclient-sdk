# Tree-shaking (3.2.0)

This file lives at the repo root rather than in `docs/`, because `yarn build:docs` (typedoc) deletes the `docs/` folder on every run.

## What changed and why

Up to 3.1.0, the namespaces `ixo`, `cosmos`, `cosmwasm`, `ibc`, `tendermint`, `utils`, `customMessages`, `customQueries` and `contracts` were TypeScript `namespace` blocks. Babel compiles those into functions that build every namespace object as soon as the package loads. So one use of `ixo.iid.v1beta1.MsgCreateIidDocument` put the whole proto tree in your bundle: about 2.7 MB minified.

From 3.2.0 every namespace is a chain of plain ES re-exports. The root exports `export * as ixo from "./codegen/ixo"`, `codegen/ixo.ts` holds `export * as iid from "./ixo/iid"`, and so on down to each leaf. The leaf `codegen/ixo/iid/v1beta1.ts` holds `export * from "./v1beta1/tx"`, `export * from "./v1beta1/query"`, and so on.

## Old imports keep working

You do not need to change any code. The namespaces have exactly the same members as in 3.1.0, and every member is the same object as before. This was checked member by member for every path in CJS and ESM, and for the types. `ixo.iid.v1beta1.MsgCreateIidDocument.fromPartial(...)`, `createQueryClient`, `createSigningClient`, `createRegistry`, `utils.*`, `customMessages.*`, `customQueries.*` and `contracts.*` behave as before.

The one exception: the namespace objects are now read-only ES module namespaces. Code that writes to them fails with a `TypeError`, and TypeScript reports TS2540. Examples:

- `ixo.x.v1beta1.MsgY = …`
- `jest.spyOn(ixo.x.v1beta1, "MsgY")`
- `Object.defineProperty(ixo.x.v1beta1, …)`

To mock, spy on the codec itself (`jest.spyOn(MsgY, "encode")`, which still works) or mock the module.

In ESM the namespace objects also have a `null` prototype:

- use `Object.hasOwn(ns, k)` or `k in ns`, not `ns.hasOwnProperty(k)`;
- do not convert them to strings;
- `Object.keys(ns)` lists keys in alphabetical order.

## Smaller import paths (optional)

Every namespace level is also its own import path, typed. You can also import the module that defines the codec.

Before (works everywhere, small only under rollup and webpack):

```ts
import { ixo } from "@ixo/impactxclient-sdk";
const msg = ixo.iid.v1beta1.MsgCreateIidDocument.fromPartial({ id: did, signer });
```

After (small under every bundler):

```ts
import { MsgCreateIidDocument } from "@ixo/impactxclient-sdk/codegen/ixo/iid/v1beta1/tx";
const msg = MsgCreateIidDocument.fromPartial({ id: did, signer });
```

Other paths:

- `@ixo/impactxclient-sdk/codegen/ixo/iid/v1beta1` (all of one package, used as `import * as iid from …`)
- `@ixo/impactxclient-sdk/queries/rpc` (`createRpc` without the query modules)
- `@ixo/impactxclient-sdk/codegen/contracts/DaoCore` (one contract)

## Which bundlers benefit

Measured with `treeshake-test/`, minified / gzip kB:

| Import | esbuild | rollup | webpack 5 |
|---|---:|---:|---:|
| one message through `ixo.` (3.1.0) | 2,734 / 413 | 2,074 / 327 | 2,082 / 317 |
| one message through `ixo.` (3.2.0) | 2,732 / 415 | **47 / 14** | **45 / 12** |
| one leaf path `…/codegen/ixo/entity/v1beta1` (3.2.0) | **66 / 17** | **66 / 17** | |

- **rollup, webpack 5 (and Vite production builds, which use rollup):** root imports such as `import { ixo } from "@ixo/impactxclient-sdk"` now tree-shake, with no change to your imports.
- **esbuild (Vite dev, Wrangler / Cloudflare Workers, tsup) and Turbopack (Next.js):** these bundlers keep the whole re-exported namespace object when you touch it. Use the exact-module paths above to get small bundles there.

## The 64-bit side-effect rule

`codegen/helpers.js` sets `protobufjs` to use `long` (`_m0.util.Long = Long; _m0.configure()`). Without that file, int64 and uint64 fields decode to plain JavaScript numbers and lose precision above 2^53. It is the only module with a side effect, so `package.json` says:

```json
"sideEffects": ["./module/codegen/helpers.js", "./main/codegen/helpers.js"]
```

`scripts/postbuild.cjs` writes the same list (`./codegen/helpers.js`) into `module/package.json` and `main/package.json`. Do not set `sideEffects` back to `false`. If you add a module with a top-level side effect, add it to these lists. Check with `treeshake-test` entry 14: a bundled decode must return a `Long`.

## How codegen keeps it this way

- `yarn codegen` runs telescope and ts-codegen, which write `namespace` bundles again. `scripts/codegen.js` then runs `scripts/treeshake-namespaces.cjs`, which rewrites them into the re-export files. The script is idempotent and refuses to overwrite files it did not generate.
- `yarn build` starts with `treeshake-namespaces.cjs --check` and fails while any bundle is still a `namespace`.
- `scripts/namespace-shape.cjs dump|compare` proves the namespace shape did not change between two builds.
- Hand-written code must import exact modules (`../codegen/ixo/iid/v1beta1/tx`), never the `ixo` / `cosmos` namespaces. One namespace import pulls the whole tree into esbuild and Turbopack bundles.

More detail: [CODEGEN_PATCHES.md](CODEGEN_PATCHES.md) §5 and [treeshake-test/README.md](treeshake-test/README.md).
