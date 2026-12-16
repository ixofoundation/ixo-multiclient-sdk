import type { ProtobufRpcClient } from "@cosmjs/stargate";
/**
 * Creates a ProtobufRpcClient for the given RPC endpoint.
 *
 * Lives in its own module so a bundle that composes a few query modules
 * (`@ixo/impactxclient-sdk/queries/rpc` + `…/codegen/<module>/query.rpc.Query`)
 * does not load `queries/index`, which imports every query module for
 * `createQueryClient`. `@ixo/impactxclient-sdk/queries` re-exports it.
 *
 * Implemented directly on @cosmjs/tendermint-rpc, mirroring the behavior of
 * @cosmjs/stargate's QueryClient.queryAbci + createProtobufRpcClient (same
 * abci_query call, same error messages) without importing its CJS barrel,
 * which would pull all of cosmjs-types into the bundle.
 *
 * Use this to compose a minimal query client from the granular subpaths when
 * you only need a few modules (much smaller bundles than createQueryClient):
 *
 * ```ts
 * import { createRpc } from "@ixo/impactxclient-sdk/queries/rpc";
 * import { QueryClientImpl } from "@ixo/impactxclient-sdk/codegen/ixo/iid/v1beta1/query.rpc.Query";
 *
 * const rpc = await createRpc(RPC_URL);
 * const iid = new QueryClientImpl(rpc);
 * const doc = await iid.iidDocument({ id });
 * ```
 */
export declare const createRpc: (rpcEndpoint: string) => Promise<ProtobufRpcClient>;
