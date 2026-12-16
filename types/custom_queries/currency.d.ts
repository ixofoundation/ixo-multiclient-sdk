import type { QueryClientImpl as IbcTransferQueryClientImpl } from "../codegen/ibc/applications/transfer/v1/query.rpc.Query";
import { IbcTokenAsset, TokenAsset, TokenAssetHistory, TokenAssetInfo } from "./currency.types";
/**
 * The part of a query client the IBC lookups below use. The SDK's
 * `QueryClient` satisfies it, and so does a client composed of only the
 * transfer query module (`createRpc` + its `QueryClientImpl`).
 */
export interface IbcTransferQueryClient {
    ibc: {
        applications: {
            transfer: {
                v1: Pick<IbcTransferQueryClientImpl, "denomTrace">;
            };
        };
    };
}
export declare const findTokenFromDenom: (denom: string) => TokenAsset | undefined;
export declare const findIbcTokenFromHash: (queryClient: IbcTransferQueryClient, ibcHash: string) => Promise<IbcTokenAsset | undefined>;
export declare const findIbcTokensFromHashes: (queryClient: IbcTransferQueryClient, ibcHashes: string[]) => Promise<Array<IbcTokenAsset | undefined>>;
/**
 * LOCAL USE ONLY
 * Fetch a list of currencies as defined in keplr chain registry:
 * https://github.com/chainapsis/keplr-chain-registry/tree/main/cosmos
 */
export declare const findTokenInfoFromDenom: (denom: string, cacheResult?: boolean, baseUrl?: string) => Promise<TokenAssetInfo | undefined>;
export declare const findTokensInfoFromDenoms: (denoms: string[]) => Promise<Array<TokenAssetInfo | undefined>>;
export declare const findTokenHistoryFromDenom: (denom: string, startDate: string, endDate: string, samples?: number, cacheResult?: boolean, baseUrl?: string) => Promise<TokenAssetHistory | undefined>;
export declare const findTokensHistoryFromDenoms: (denoms: string[], startDate: string, endDate: string, samples?: number, cacheResult?: boolean) => Promise<Array<TokenAssetHistory | undefined>>;
