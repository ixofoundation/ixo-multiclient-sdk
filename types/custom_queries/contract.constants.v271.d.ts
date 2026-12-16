/**
 * DAO DAO v2.7.1 contract generation — versioned code-ID registry.
 *
 * Full documentation (sources, per-contract rationale, upload mechanics,
 * deliberate exclusions): assets/contracts/daodao_v271/README.md
 *
 * Artifacts (official GitHub release builds, checksums verified):
 *   assets/contracts/daodao_v271/   dao-contracts v2.7.1 (DA0-DA0/dao-contracts)
 *   assets/contracts/cwplus_112/    cw-plus v1.1.2 (cw4_group, cw20_base)
 *   assets/contracts/cwnfts_0180/   cw-nfts v0.18.0 (cw721_base)
 *
 * Code IDs:
 *   devnet:  REAL on-chain IDs 88–109 (gov proposals 117–138, 2026-07-29)
 *   testnet: REAL on-chain IDs 52–73  (gov proposals 110–131, 2026-07-29)
 *   Both verified by matching each code's on-chain data_hash against the
 *   artifact checksums.
 *   mainnet: PRE-FILLED with the deterministic IDs 51–72 — proposals 483–504
 *   execute in order when their 5-day voting ends 2026-08-03, and uploads are
 *   gov-only with no other store proposals in flight, so the sequence is
 *   known ahead of tally. VERIFY each code's data_hash against the artifact
 *   checksums after 2026-08-03 before publishing/deploying anything that
 *   depends on the mainnet column.
 *   NOTE: the ixo-testing-harness daodao suite ran against a fresh local
 *   chain where these same artifacts landed at IDs 30–51 — re-running those
 *   specs requires a local override (see daodao/reconcile-code-ids.sh).
 *
 * NOTE on upload gas: dao_proposal_single.wasm and dao_proposal_multiple.wasm
 * exceed 100M store gas — submit ALL MsgStoreCode gov proposals with ~160M
 * gas (see MsgSubmitProposalStoreCW's gas param) or those two fail and every
 * later code id shifts.
 *
 * The array order below is the CANONICAL upload order — uploading in array
 * order yields sequential code ids (88..109 on devnet; 30..51 on the fresh
 * harness chain).
 */
export declare const DAO_VERSION_OLD = "2.0.3";
export declare const DAO_VERSION_LATEST = "2.7.1";
export declare const contractsV271: {
    name: string;
    path: string[];
    category: string;
    code: {
        devnet: number;
        testnet: number;
        mainnet: number;
    };
}[];
