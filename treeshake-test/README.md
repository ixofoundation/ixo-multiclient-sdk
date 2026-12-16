# Tree-shaking & packaging test harness

Measures what `@ixo/impactxclient-sdk` actually costs consumers (frontend apps,
Cloudflare Workers, Node) when bundled with esbuild (what wrangler uses, and the
engine under Vite dev/optimizer) and Rollup (Vite production builds).

The SDK is installed as a `file:..` symlink, so it tests the package exactly as
published (`module/`, `main/`, `types/`, `exports` map). Build the SDK first if
`module/` is missing: `yarn build && yarn build:ts` in the repo root.

## Run

```bash
npm install
npm run build          # esbuild: sizes + top contributors per entry
npm run build:rollup   # rollup second opinion
npm run check:node     # does the package load in plain Node (CJS + ESM)?
npm run check:types    # do all import styles resolve types?
```

Note: your editor may show module-resolution squiggles in `entries/` if the
TS language server picks up an old TypeScript. The pinned typescript in this
folder (`npm run check:types`) is authoritative.

## Entries

| entry | simulates |
|---|---|
| `00-baseline` | empty app (bundler overhead) |
| `01-tiny-util` | app that needs one 3-line helper (`utils.conversions.concatArrayBuffers`) |
| `02-single-msg-root` | app that needs one proto message via the documented `ixo.` namespace |
| `03-single-msg-deep` | same msg via deep `/module/...` file import |
| `04-signing-client` | typical dApp: `createSigningClient` |
| `05-query-client` | typical backend/worker: `createQueryClient` |
| `06-cloudflare-subpath` | the dedicated `/cloudflare` Durable Object subpath |
| `07-granular-subpath` | NEW: one message via typed granular subpath `…/codegen/ixo/iid/v1beta1/tx` |
| `08-slim-query-client` | NEW: `createRpc` + only the query modules you need (iid + bank) via granular subpaths |
| `09-portal-root-mix` | a typical Portal file: `ixo`, `cosmos`, `cosmwasm`, `utils` from the root, one member each |
| `10-namespace-leaf-subpath` | one proto package as a namespace: `import * as entity from ".../codegen/ixo/entity/v1beta1"` |
| `11-custom-messages-root` | `customMessages.iid.createVerificationMethod` via the root |
| `12-custom-queries-root` | `customQueries.currency.findTokenFromDenom` via the root |
| `13-create-registry` | `createRegistry` alone |
| `14-int64-long` | correctness guard: a uint64 field must decode to `Long` in a bundle (run the output with node) |

`npm run build` and `npm run build:rollup` also write `dist/esbuild-results.json`
and `dist/rollup-results.json` for before/after comparisons.

## Results: tree-shakable namespaces (2026-12)

Root namespaces (`ixo`, `cosmos`, …, `utils`, `customQueries`, `customMessages`)
are now chains of ESM `export * as` re-exports instead of babel-compiled
namespace IIFEs with object spreads (see `CODEGEN_PATCHES.md` §5). kB = 1000
bytes, minified / gzip, browser profile; rollup output minified with esbuild.

| entry | esbuild before | esbuild after | rollup before | rollup after |
|---|---:|---:|---:|---:|
| 01-tiny-util | 389.7 / 117.5 | 389.1 / 117.2 | 350.4 / 103.2 | **22.5 / 7.9** |
| 02-single-msg-root | 2733.8 / 412.9 | 2732.2 / 415.0 | 2073.7 / 327.2 | **46.5 / 14.1** |
| 04-signing-client | 1884.0 / 311.8 | 1884.0 / 311.8 | 1844.2 / 302.2 | 1844.2 / 302.2 |
| 05-query-client | 1255.3 / 226.9 | 1255.3 / 228.2 | 1204.9 / 206.0 | 1205.0 / 207.3 |
| 09-portal-root-mix | 3200.1 / 480.1 | 3194.2 / 480.7 | 3138.1 / 455.5 | **91.8 / 25.5** |
| 10-namespace-leaf-subpath | does not resolve | **65.7 / 17.4** | does not resolve | **65.7 / 17.4** |
| 11-custom-messages-root | 2737.9 / 414.3 | **73.6 / 22.7** | 2077.7 / 328.6 | **70.6 / 22.0** |
| 12-custom-queries-root | 472.2 / 138.6 | 471.6 / 138.6 | 433.4 / 124.4 | **36.7 / 5.6** |
| 13-create-registry | 745.5 / 157.0 | 745.5 / 157.0 | 742.7 / 154.0 | 742.7 / 154.0 |

webpack 5.90 (production mode, measured once by hand with the same entries as
plain `.mjs`): 01-tiny-util 348.7 / 98.0 → 20.5 / 7.2, 02-single-msg-root
2082.1 / 317.1 → 44.5 / 11.8, 09-portal-root-mix 3180.5 / 455.7 → 87.4 / 22.4,
12-custom-queries-root 431.9 / 119.1 → 36.8 / 5.7.

Entries 03, 06, 07, 08 are unchanged. Rollup (Vite production) and webpack
follow `ns.a.b.Member` through nested `export * as` re-exports, so root
namespace imports now cost only the members used. **esbuild does not**:
it materialises every re-exported namespace object, so for esbuild users
(wrangler, Vite dev) root namespace imports still pull the whole tree. For
them, and for code that must be small under every bundler, import members
from their module (`.../codegen/ixo/entity/v1beta1/tx`) or use a leaf entry
with `import * as` (entry 10). `customMessages` (entry 11) is small under both
because `messages/iid.ts` no longer imports the `ixo` namespace.

## Results: before vs after the 2026-07 upgrade

SDK v2.5.1 (cosmjs 0.32.4, protobufjs 6, no sideEffects, namespace-only API)
vs upgraded (cosmjs 0.39, protobufjs 7, `sideEffects: false`, granular exports,
fixed ESM build). esbuild, minified / gzip:

| entry | BEFORE | AFTER | change |
|---|---|---|---|
| 01-tiny-util | 5,163 KB / 975 KB | **377 KB / 114 KB** | −93% |
| 02-single-msg-root | 5,163 KB / 975 KB | **2,667 KB / 402 KB** | −48% |
| 03-single-msg-deep | 33 KB / 11 KB | 45 KB / 14 KB | protobufjs 7 slightly larger |
| 04-signing-client | 5,177 KB / 978 KB | **1,836 KB / 303 KB** | −65% (after customRegistries per-file-import rewrite; still includes every chain msg type, as a signing client must) |
| 05-query-client | 5,165 KB / 975 KB | **1,223 KB / 221 KB** | −76% (queries/index per-file imports + stargate-free createRpc + local createProtobufRpcClient in codegen) |
| 06-cloudflare-subpath | 2.2 KB / 0.9 KB | 2.8 KB / 1.2 KB | — |
| 07-granular-subpath | n/a | **45 KB / 14 KB, fully typed** | the recommended path for msg types |
| 08-slim-query-client | n/a | **461 KB / 128 KB** | the recommended path for query-only Workers/frontends |

Key drivers: `sideEffects: false` lets bundlers skip unused modules (tiny-util
now pulls 8 SDK files instead of 432); cosmjs 0.36+ dropped libsodium (−1 MB),
0.34+ dropped elliptic/bn.js for @noble, 0.34 dropped axios from
tendermint-rpc. BEFORE also **failed to build outright** without Node polyfills
(`bip39-light` hard-required `crypto`); AFTER builds clean for browser/worker
targets.

Node loadability (`npm run check:node`):

| check | BEFORE | AFTER |
|---|---|---|
| `require()` (CJS) | OK | OK |
| `import` (ESM) | FAIL (directory imports) | **OK** |
| `import` `/cloudflare` | OK | OK |

TypeScript (`npm run check:types`): BEFORE, deep `/module/*` imports were
implicit `any`. AFTER, every entry resolves full types (root, `/module/*.js`,
granular subpaths, `/cloudflare`).

## What is still big and why

- Under esbuild only: the `ixo.`/`cosmos.` namespace objects are materialised
  with every module of their proto tree, so importing them (entry 02) still
  costs ~400 KB gz there (rollup: 14 KB gz, see the 2026-12 table). Granular
  subpaths (entry 07 style) are small under every bundler:
  `import { MsgAddController } from "@ixo/impactxclient-sdk/codegen/ixo/iid/v1beta1/tx"`.
- `createSigningClient` includes the full registry (all msg types of the chain)
  plus cosmjs-types — inherent to a fully-featured signing client.
  `customRegistries.ts` imports each message module per-file (not via the
  namespace objects) so query/genesis/rpc modules stay out of the bundle —
  keep that pattern when adding new registry entries.
- `createQueryClient` (entry 05) instantiates every module's QueryClientImpl by
  design (~35 modules of query types). Consumers who need only a few modules
  should compose their own via `createRpc` + granular subpaths (entry 08).
- The generated `query.rpc.Query.ts` files use the SDK-local
  `codegen/protobufRpcClient.ts` instead of @cosmjs/stargate's
  `createProtobufRpcClient` — cosmjs ships CJS without `sideEffects: false`,
  so any value import of its barrel drags ~900 KB of cosmjs-types into every
  bundle. This and every other codegen patch must be re-applied after
  `yarn codegen` — see [`CODEGEN_PATCHES.md`](../CODEGEN_PATCHES.md) in the
  repo root. Keep `createRpc` stargate-free.
- `ws` (~38 KB) comes with @cosmjs/tendermint-rpc for websocket subscriptions
  even in browser bundles.
