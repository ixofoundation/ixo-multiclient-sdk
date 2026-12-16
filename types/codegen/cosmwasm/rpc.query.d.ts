import { HttpEndpoint } from "@cosmjs/tendermint-rpc";
export declare const createRPCQueryClient: ({ rpcEndpoint }: {
    rpcEndpoint: string | HttpEndpoint;
}) => Promise<{
    cosmos: {
        app: {
            v1alpha1: {
                config(request?: import("../cosmos/app/v1alpha1").QueryConfigRequest): Promise<import("../cosmos/app/v1alpha1").QueryConfigResponse>;
            };
        };
        auth: {
            v1beta1: {
                accounts(request?: import("../cosmos/auth/v1beta1").QueryAccountsRequest): Promise<import("../cosmos/auth/v1beta1").QueryAccountsResponse>;
                account(request: import("../cosmos/auth/v1beta1").QueryAccountRequest): Promise<import("../cosmos/auth/v1beta1").QueryAccountResponse>;
                accountAddressByID(request: import("../cosmos/auth/v1beta1").QueryAccountAddressByIDRequest): Promise<import("../cosmos/auth/v1beta1").QueryAccountAddressByIDResponse>;
                params(request?: import("../cosmos/auth/v1beta1").QueryParamsRequest): Promise<import("../cosmos/auth/v1beta1").QueryParamsResponse>;
                moduleAccounts(request?: import("../cosmos/auth/v1beta1").QueryModuleAccountsRequest): Promise<import("../cosmos/auth/v1beta1").QueryModuleAccountsResponse>;
                moduleAccountByName(request: import("../cosmos/auth/v1beta1").QueryModuleAccountByNameRequest): Promise<import("../cosmos/auth/v1beta1").QueryModuleAccountByNameResponse>;
                bech32Prefix(request?: import("../cosmos/auth/v1beta1").Bech32PrefixRequest): Promise<import("../cosmos/auth/v1beta1").Bech32PrefixResponse>;
                addressBytesToString(request: import("../cosmos/auth/v1beta1").AddressBytesToStringRequest): Promise<import("../cosmos/auth/v1beta1").AddressBytesToStringResponse>;
                addressStringToBytes(request: import("../cosmos/auth/v1beta1").AddressStringToBytesRequest): Promise<import("../cosmos/auth/v1beta1").AddressStringToBytesResponse>;
                accountInfo(request: import("../cosmos/auth/v1beta1").QueryAccountInfoRequest): Promise<import("../cosmos/auth/v1beta1").QueryAccountInfoResponse>;
            };
        };
        authz: {
            v1beta1: {
                grants(request: import("../cosmos/authz/v1beta1").QueryGrantsRequest): Promise<import("../cosmos/authz/v1beta1").QueryGrantsResponse>;
                granterGrants(request: import("../cosmos/authz/v1beta1").QueryGranterGrantsRequest): Promise<import("../cosmos/authz/v1beta1").QueryGranterGrantsResponse>;
                granteeGrants(request: import("../cosmos/authz/v1beta1").QueryGranteeGrantsRequest): Promise<import("../cosmos/authz/v1beta1").QueryGranteeGrantsResponse>;
            };
        };
        autocli: {
            v1: {
                appOptions(request?: import("../cosmos/autocli/v1").AppOptionsRequest): Promise<import("../cosmos/autocli/v1").AppOptionsResponse>;
            };
        };
        bank: {
            v1beta1: {
                balance(request: import("../cosmos/bank/v1beta1").QueryBalanceRequest): Promise<import("../cosmos/bank/v1beta1").QueryBalanceResponse>;
                allBalances(request: import("../cosmos/bank/v1beta1").QueryAllBalancesRequest): Promise<import("../cosmos/bank/v1beta1").QueryAllBalancesResponse>;
                spendableBalances(request: import("../cosmos/bank/v1beta1").QuerySpendableBalancesRequest): Promise<import("../cosmos/bank/v1beta1").QuerySpendableBalancesResponse>;
                spendableBalanceByDenom(request: import("../cosmos/bank/v1beta1").QuerySpendableBalanceByDenomRequest): Promise<import("../cosmos/bank/v1beta1").QuerySpendableBalanceByDenomResponse>;
                totalSupply(request?: import("../cosmos/bank/v1beta1").QueryTotalSupplyRequest): Promise<import("../cosmos/bank/v1beta1").QueryTotalSupplyResponse>;
                supplyOf(request: import("../cosmos/bank/v1beta1").QuerySupplyOfRequest): Promise<import("../cosmos/bank/v1beta1").QuerySupplyOfResponse>;
                params(request?: import("../cosmos/bank/v1beta1").QueryParamsRequest): Promise<import("../cosmos/bank/v1beta1").QueryParamsResponse>;
                denomMetadata(request: import("../cosmos/bank/v1beta1").QueryDenomMetadataRequest): Promise<import("../cosmos/bank/v1beta1").QueryDenomMetadataResponse>;
                denomMetadataByQueryString(request: import("../cosmos/bank/v1beta1").QueryDenomMetadataByQueryStringRequest): Promise<import("../cosmos/bank/v1beta1").QueryDenomMetadataByQueryStringResponse>;
                denomsMetadata(request?: import("../cosmos/bank/v1beta1").QueryDenomsMetadataRequest): Promise<import("../cosmos/bank/v1beta1").QueryDenomsMetadataResponse>;
                denomOwners(request: import("../cosmos/bank/v1beta1").QueryDenomOwnersRequest): Promise<import("../cosmos/bank/v1beta1").QueryDenomOwnersResponse>;
                denomOwnersByQuery(request: import("../cosmos/bank/v1beta1").QueryDenomOwnersByQueryRequest): Promise<import("../cosmos/bank/v1beta1").QueryDenomOwnersByQueryResponse>;
                sendEnabled(request: import("../cosmos/bank/v1beta1").QuerySendEnabledRequest): Promise<import("../cosmos/bank/v1beta1").QuerySendEnabledResponse>;
            };
        };
        base: {
            node: {
                v1beta1: {
                    config(request?: import("../cosmos/base/node/v1beta1").ConfigRequest): Promise<import("../cosmos/base/node/v1beta1").ConfigResponse>;
                    status(request?: import("../cosmos/base/node/v1beta1").StatusRequest): Promise<import("../cosmos/base/node/v1beta1").StatusResponse>;
                };
            };
            tendermint: {
                v1beta1: {
                    getNodeInfo(request?: import("../cosmos/base/tendermint/v1beta1").GetNodeInfoRequest): Promise<import("../cosmos/base/tendermint/v1beta1").GetNodeInfoResponse>;
                    getSyncing(request?: import("../cosmos/base/tendermint/v1beta1").GetSyncingRequest): Promise<import("../cosmos/base/tendermint/v1beta1").GetSyncingResponse>;
                    getLatestBlock(request?: import("../cosmos/base/tendermint/v1beta1").GetLatestBlockRequest): Promise<import("../cosmos/base/tendermint/v1beta1").GetLatestBlockResponse>;
                    getBlockByHeight(request: import("../cosmos/base/tendermint/v1beta1").GetBlockByHeightRequest): Promise<import("../cosmos/base/tendermint/v1beta1").GetBlockByHeightResponse>;
                    getLatestValidatorSet(request?: import("../cosmos/base/tendermint/v1beta1").GetLatestValidatorSetRequest): Promise<import("../cosmos/base/tendermint/v1beta1").GetLatestValidatorSetResponse>;
                    getValidatorSetByHeight(request: import("../cosmos/base/tendermint/v1beta1").GetValidatorSetByHeightRequest): Promise<import("../cosmos/base/tendermint/v1beta1").GetValidatorSetByHeightResponse>;
                    aBCIQuery(request: import("../cosmos/base/tendermint/v1beta1").ABCIQueryRequest): Promise<import("../cosmos/base/tendermint/v1beta1").ABCIQueryResponse>;
                };
            };
        };
        circuit: {
            v1: {
                account(request: import("../cosmos/circuit/v1").QueryAccountRequest): Promise<import("../cosmos/circuit/v1").AccountResponse>;
                accounts(request?: import("../cosmos/circuit/v1").QueryAccountsRequest): Promise<import("../cosmos/circuit/v1").AccountsResponse>;
                disabledList(request?: import("../cosmos/circuit/v1").QueryDisabledListRequest): Promise<import("../cosmos/circuit/v1").DisabledListResponse>;
            };
        };
        consensus: {
            v1: {
                params(request?: import("../cosmos/consensus/v1").QueryParamsRequest): Promise<import("../cosmos/consensus/v1").QueryParamsResponse>;
            };
        };
        distribution: {
            v1beta1: {
                params(request?: import("../cosmos/distribution/v1beta1").QueryParamsRequest): Promise<import("../cosmos/distribution/v1beta1").QueryParamsResponse>;
                validatorDistributionInfo(request: import("../cosmos/distribution/v1beta1").QueryValidatorDistributionInfoRequest): Promise<import("../cosmos/distribution/v1beta1").QueryValidatorDistributionInfoResponse>;
                validatorOutstandingRewards(request: import("../cosmos/distribution/v1beta1").QueryValidatorOutstandingRewardsRequest): Promise<import("../cosmos/distribution/v1beta1").QueryValidatorOutstandingRewardsResponse>;
                validatorCommission(request: import("../cosmos/distribution/v1beta1").QueryValidatorCommissionRequest): Promise<import("../cosmos/distribution/v1beta1").QueryValidatorCommissionResponse>;
                validatorSlashes(request: import("../cosmos/distribution/v1beta1").QueryValidatorSlashesRequest): Promise<import("../cosmos/distribution/v1beta1").QueryValidatorSlashesResponse>;
                delegationRewards(request: import("../cosmos/distribution/v1beta1").QueryDelegationRewardsRequest): Promise<import("../cosmos/distribution/v1beta1").QueryDelegationRewardsResponse>;
                delegationTotalRewards(request: import("../cosmos/distribution/v1beta1").QueryDelegationTotalRewardsRequest): Promise<import("../cosmos/distribution/v1beta1").QueryDelegationTotalRewardsResponse>;
                delegatorValidators(request: import("../cosmos/distribution/v1beta1").QueryDelegatorValidatorsRequest): Promise<import("../cosmos/distribution/v1beta1").QueryDelegatorValidatorsResponse>;
                delegatorWithdrawAddress(request: import("../cosmos/distribution/v1beta1").QueryDelegatorWithdrawAddressRequest): Promise<import("../cosmos/distribution/v1beta1").QueryDelegatorWithdrawAddressResponse>;
                communityPool(request?: import("../cosmos/distribution/v1beta1").QueryCommunityPoolRequest): Promise<import("../cosmos/distribution/v1beta1").QueryCommunityPoolResponse>;
            };
        };
        evidence: {
            v1beta1: {
                evidence(request: import("../cosmos/evidence/v1beta1").QueryEvidenceRequest): Promise<import("../cosmos/evidence/v1beta1").QueryEvidenceResponse>;
                allEvidence(request?: import("../cosmos/evidence/v1beta1").QueryAllEvidenceRequest): Promise<import("../cosmos/evidence/v1beta1").QueryAllEvidenceResponse>;
            };
        };
        feegrant: {
            v1beta1: {
                allowance(request: import("../cosmos/feegrant/v1beta1").QueryAllowanceRequest): Promise<import("../cosmos/feegrant/v1beta1").QueryAllowanceResponse>;
                allowances(request: import("../cosmos/feegrant/v1beta1").QueryAllowancesRequest): Promise<import("../cosmos/feegrant/v1beta1").QueryAllowancesResponse>;
                allowancesByGranter(request: import("../cosmos/feegrant/v1beta1").QueryAllowancesByGranterRequest): Promise<import("../cosmos/feegrant/v1beta1").QueryAllowancesByGranterResponse>;
            };
        };
        gov: {
            v1: {
                constitution(request?: import("../cosmos/gov/v1").QueryConstitutionRequest): Promise<import("../cosmos/gov/v1").QueryConstitutionResponse>;
                proposal(request: import("../cosmos/gov/v1").QueryProposalRequest): Promise<import("../cosmos/gov/v1").QueryProposalResponse>;
                proposals(request: import("../cosmos/gov/v1").QueryProposalsRequest): Promise<import("../cosmos/gov/v1").QueryProposalsResponse>;
                vote(request: import("../cosmos/gov/v1").QueryVoteRequest): Promise<import("../cosmos/gov/v1").QueryVoteResponse>;
                votes(request: import("../cosmos/gov/v1").QueryVotesRequest): Promise<import("../cosmos/gov/v1").QueryVotesResponse>;
                params(request: import("../cosmos/gov/v1").QueryParamsRequest): Promise<import("../cosmos/gov/v1").QueryParamsResponse>;
                deposit(request: import("../cosmos/gov/v1").QueryDepositRequest): Promise<import("../cosmos/gov/v1").QueryDepositResponse>;
                deposits(request: import("../cosmos/gov/v1").QueryDepositsRequest): Promise<import("../cosmos/gov/v1").QueryDepositsResponse>;
                tallyResult(request: import("../cosmos/gov/v1").QueryTallyResultRequest): Promise<import("../cosmos/gov/v1").QueryTallyResultResponse>;
            };
            v1beta1: {
                proposal(request: import("../cosmos/gov/v1beta1").QueryProposalRequest): Promise<import("../cosmos/gov/v1beta1").QueryProposalResponse>;
                proposals(request: import("../cosmos/gov/v1beta1").QueryProposalsRequest): Promise<import("../cosmos/gov/v1beta1").QueryProposalsResponse>;
                vote(request: import("../cosmos/gov/v1beta1").QueryVoteRequest): Promise<import("../cosmos/gov/v1beta1").QueryVoteResponse>;
                votes(request: import("../cosmos/gov/v1beta1").QueryVotesRequest): Promise<import("../cosmos/gov/v1beta1").QueryVotesResponse>;
                params(request: import("../cosmos/gov/v1beta1").QueryParamsRequest): Promise<import("../cosmos/gov/v1beta1").QueryParamsResponse>;
                deposit(request: import("../cosmos/gov/v1beta1").QueryDepositRequest): Promise<import("../cosmos/gov/v1beta1").QueryDepositResponse>;
                deposits(request: import("../cosmos/gov/v1beta1").QueryDepositsRequest): Promise<import("../cosmos/gov/v1beta1").QueryDepositsResponse>;
                tallyResult(request: import("../cosmos/gov/v1beta1").QueryTallyResultRequest): Promise<import("../cosmos/gov/v1beta1").QueryTallyResultResponse>;
            };
        };
        group: {
            v1: {
                groupInfo(request: import("../cosmos/group/v1").QueryGroupInfoRequest): Promise<import("../cosmos/group/v1").QueryGroupInfoResponse>;
                groupPolicyInfo(request: import("../cosmos/group/v1").QueryGroupPolicyInfoRequest): Promise<import("../cosmos/group/v1").QueryGroupPolicyInfoResponse>;
                groupMembers(request: import("../cosmos/group/v1").QueryGroupMembersRequest): Promise<import("../cosmos/group/v1").QueryGroupMembersResponse>;
                groupsByAdmin(request: import("../cosmos/group/v1").QueryGroupsByAdminRequest): Promise<import("../cosmos/group/v1").QueryGroupsByAdminResponse>;
                groupPoliciesByGroup(request: import("../cosmos/group/v1").QueryGroupPoliciesByGroupRequest): Promise<import("../cosmos/group/v1").QueryGroupPoliciesByGroupResponse>;
                groupPoliciesByAdmin(request: import("../cosmos/group/v1").QueryGroupPoliciesByAdminRequest): Promise<import("../cosmos/group/v1").QueryGroupPoliciesByAdminResponse>;
                proposal(request: import("../cosmos/group/v1").QueryProposalRequest): Promise<import("../cosmos/group/v1").QueryProposalResponse>;
                proposalsByGroupPolicy(request: import("../cosmos/group/v1").QueryProposalsByGroupPolicyRequest): Promise<import("../cosmos/group/v1").QueryProposalsByGroupPolicyResponse>;
                voteByProposalVoter(request: import("../cosmos/group/v1").QueryVoteByProposalVoterRequest): Promise<import("../cosmos/group/v1").QueryVoteByProposalVoterResponse>;
                votesByProposal(request: import("../cosmos/group/v1").QueryVotesByProposalRequest): Promise<import("../cosmos/group/v1").QueryVotesByProposalResponse>;
                votesByVoter(request: import("../cosmos/group/v1").QueryVotesByVoterRequest): Promise<import("../cosmos/group/v1").QueryVotesByVoterResponse>;
                groupsByMember(request: import("../cosmos/group/v1").QueryGroupsByMemberRequest): Promise<import("../cosmos/group/v1").QueryGroupsByMemberResponse>;
                tallyResult(request: import("../cosmos/group/v1").QueryTallyResultRequest): Promise<import("../cosmos/group/v1").QueryTallyResultResponse>;
                groups(request?: import("../cosmos/group/v1").QueryGroupsRequest): Promise<import("../cosmos/group/v1").QueryGroupsResponse>;
            };
        };
        mint: {
            v1beta1: {
                params(request?: import("../cosmos/mint/v1beta1").QueryParamsRequest): Promise<import("../cosmos/mint/v1beta1").QueryParamsResponse>;
                inflation(request?: import("../cosmos/mint/v1beta1").QueryInflationRequest): Promise<import("../cosmos/mint/v1beta1").QueryInflationResponse>;
                annualProvisions(request?: import("../cosmos/mint/v1beta1").QueryAnnualProvisionsRequest): Promise<import("../cosmos/mint/v1beta1").QueryAnnualProvisionsResponse>;
            };
        };
        nft: {
            v1beta1: {
                balance(request: import("../cosmos/nft/v1beta1").QueryBalanceRequest): Promise<import("../cosmos/nft/v1beta1").QueryBalanceResponse>;
                owner(request: import("../cosmos/nft/v1beta1").QueryOwnerRequest): Promise<import("../cosmos/nft/v1beta1").QueryOwnerResponse>;
                supply(request: import("../cosmos/nft/v1beta1").QuerySupplyRequest): Promise<import("../cosmos/nft/v1beta1").QuerySupplyResponse>;
                nFTs(request: import("../cosmos/nft/v1beta1").QueryNFTsRequest): Promise<import("../cosmos/nft/v1beta1").QueryNFTsResponse>;
                nFT(request: import("../cosmos/nft/v1beta1").QueryNFTRequest): Promise<import("../cosmos/nft/v1beta1").QueryNFTResponse>;
                class(request: import("../cosmos/nft/v1beta1").QueryClassRequest): Promise<import("../cosmos/nft/v1beta1").QueryClassResponse>;
                classes(request?: import("../cosmos/nft/v1beta1").QueryClassesRequest): Promise<import("../cosmos/nft/v1beta1").QueryClassesResponse>;
            };
        };
        orm: {
            query: {
                v1alpha1: {
                    get(request: import("../cosmos/orm/query/v1alpha1").GetRequest): Promise<import("../cosmos/orm/query/v1alpha1").GetResponse>;
                    list(request: import("../cosmos/orm/query/v1alpha1").ListRequest): Promise<import("../cosmos/orm/query/v1alpha1").ListResponse>;
                };
            };
        };
        params: {
            v1beta1: {
                params(request: import("../cosmos/params/v1beta1").QueryParamsRequest): Promise<import("../cosmos/params/v1beta1").QueryParamsResponse>;
                subspaces(request?: import("../cosmos/params/v1beta1").QuerySubspacesRequest): Promise<import("../cosmos/params/v1beta1").QuerySubspacesResponse>;
            };
        };
        slashing: {
            v1beta1: {
                params(request?: import("../cosmos/slashing/v1beta1").QueryParamsRequest): Promise<import("../cosmos/slashing/v1beta1").QueryParamsResponse>;
                signingInfo(request: import("../cosmos/slashing/v1beta1").QuerySigningInfoRequest): Promise<import("../cosmos/slashing/v1beta1").QuerySigningInfoResponse>;
                signingInfos(request?: import("../cosmos/slashing/v1beta1").QuerySigningInfosRequest): Promise<import("../cosmos/slashing/v1beta1").QuerySigningInfosResponse>;
            };
        };
        staking: {
            v1beta1: {
                validators(request: import("../cosmos/staking/v1beta1").QueryValidatorsRequest): Promise<import("../cosmos/staking/v1beta1").QueryValidatorsResponse>;
                validator(request: import("../cosmos/staking/v1beta1").QueryValidatorRequest): Promise<import("../cosmos/staking/v1beta1").QueryValidatorResponse>;
                validatorDelegations(request: import("../cosmos/staking/v1beta1").QueryValidatorDelegationsRequest): Promise<import("../cosmos/staking/v1beta1").QueryValidatorDelegationsResponse>;
                validatorUnbondingDelegations(request: import("../cosmos/staking/v1beta1").QueryValidatorUnbondingDelegationsRequest): Promise<import("../cosmos/staking/v1beta1").QueryValidatorUnbondingDelegationsResponse>;
                delegation(request: import("../cosmos/staking/v1beta1").QueryDelegationRequest): Promise<import("../cosmos/staking/v1beta1").QueryDelegationResponse>;
                unbondingDelegation(request: import("../cosmos/staking/v1beta1").QueryUnbondingDelegationRequest): Promise<import("../cosmos/staking/v1beta1").QueryUnbondingDelegationResponse>;
                delegatorDelegations(request: import("../cosmos/staking/v1beta1").QueryDelegatorDelegationsRequest): Promise<import("../cosmos/staking/v1beta1").QueryDelegatorDelegationsResponse>;
                delegatorUnbondingDelegations(request: import("../cosmos/staking/v1beta1").QueryDelegatorUnbondingDelegationsRequest): Promise<import("../cosmos/staking/v1beta1").QueryDelegatorUnbondingDelegationsResponse>;
                redelegations(request: import("../cosmos/staking/v1beta1").QueryRedelegationsRequest): Promise<import("../cosmos/staking/v1beta1").QueryRedelegationsResponse>;
                delegatorValidators(request: import("../cosmos/staking/v1beta1").QueryDelegatorValidatorsRequest): Promise<import("../cosmos/staking/v1beta1").QueryDelegatorValidatorsResponse>;
                delegatorValidator(request: import("../cosmos/staking/v1beta1").QueryDelegatorValidatorRequest): Promise<import("../cosmos/staking/v1beta1").QueryDelegatorValidatorResponse>;
                historicalInfo(request: import("../cosmos/staking/v1beta1").QueryHistoricalInfoRequest): Promise<import("../cosmos/staking/v1beta1").QueryHistoricalInfoResponse>;
                pool(request?: import("../cosmos/staking/v1beta1").QueryPoolRequest): Promise<import("../cosmos/staking/v1beta1").QueryPoolResponse>;
                params(request?: import("../cosmos/staking/v1beta1").QueryParamsRequest): Promise<import("../cosmos/staking/v1beta1").QueryParamsResponse>;
            };
        };
        tx: {
            v1beta1: {
                simulate(request: import("../cosmos/tx/v1beta1").SimulateRequest): Promise<import("../cosmos/tx/v1beta1").SimulateResponse>;
                getTx(request: import("../cosmos/tx/v1beta1").GetTxRequest): Promise<import("../cosmos/tx/v1beta1").GetTxResponse>;
                broadcastTx(request: import("../cosmos/tx/v1beta1").BroadcastTxRequest): Promise<import("../cosmos/tx/v1beta1").BroadcastTxResponse>;
                getTxsEvent(request: import("../cosmos/tx/v1beta1").GetTxsEventRequest): Promise<import("../cosmos/tx/v1beta1").GetTxsEventResponse>;
                getBlockWithTxs(request: import("../cosmos/tx/v1beta1").GetBlockWithTxsRequest): Promise<import("../cosmos/tx/v1beta1").GetBlockWithTxsResponse>;
                txDecode(request: import("../cosmos/tx/v1beta1").TxDecodeRequest): Promise<import("../cosmos/tx/v1beta1").TxDecodeResponse>;
                txEncode(request: import("../cosmos/tx/v1beta1").TxEncodeRequest): Promise<import("../cosmos/tx/v1beta1").TxEncodeResponse>;
                txEncodeAmino(request: import("../cosmos/tx/v1beta1").TxEncodeAminoRequest): Promise<import("../cosmos/tx/v1beta1").TxEncodeAminoResponse>;
                txDecodeAmino(request: import("../cosmos/tx/v1beta1").TxDecodeAminoRequest): Promise<import("../cosmos/tx/v1beta1").TxDecodeAminoResponse>;
            };
        };
        upgrade: {
            v1beta1: {
                currentPlan(request?: import("../cosmos/upgrade/v1beta1").QueryCurrentPlanRequest): Promise<import("../cosmos/upgrade/v1beta1").QueryCurrentPlanResponse>;
                appliedPlan(request: import("../cosmos/upgrade/v1beta1").QueryAppliedPlanRequest): Promise<import("../cosmos/upgrade/v1beta1").QueryAppliedPlanResponse>;
                upgradedConsensusState(request: import("../cosmos/upgrade/v1beta1").QueryUpgradedConsensusStateRequest): Promise<import("../cosmos/upgrade/v1beta1").QueryUpgradedConsensusStateResponse>;
                moduleVersions(request: import("../cosmos/upgrade/v1beta1").QueryModuleVersionsRequest): Promise<import("../cosmos/upgrade/v1beta1").QueryModuleVersionsResponse>;
                authority(request?: import("../cosmos/upgrade/v1beta1").QueryAuthorityRequest): Promise<import("../cosmos/upgrade/v1beta1").QueryAuthorityResponse>;
            };
        };
    };
    cosmwasm: {
        wasm: {
            v1: {
                contractInfo(request: import("./wasm/v1").QueryContractInfoRequest): Promise<import("./wasm/v1").QueryContractInfoResponse>;
                contractHistory(request: import("./wasm/v1").QueryContractHistoryRequest): Promise<import("./wasm/v1").QueryContractHistoryResponse>;
                contractsByCode(request: import("./wasm/v1").QueryContractsByCodeRequest): Promise<import("./wasm/v1").QueryContractsByCodeResponse>;
                allContractState(request: import("./wasm/v1").QueryAllContractStateRequest): Promise<import("./wasm/v1").QueryAllContractStateResponse>;
                rawContractState(request: import("./wasm/v1").QueryRawContractStateRequest): Promise<import("./wasm/v1").QueryRawContractStateResponse>;
                smartContractState(request: import("./wasm/v1").QuerySmartContractStateRequest): Promise<import("./wasm/v1").QuerySmartContractStateResponse>;
                code(request: import("./wasm/v1").QueryCodeRequest): Promise<import("./wasm/v1").QueryCodeResponse>;
                codes(request?: import("./wasm/v1").QueryCodesRequest): Promise<import("./wasm/v1").QueryCodesResponse>;
                pinnedCodes(request?: import("./wasm/v1").QueryPinnedCodesRequest): Promise<import("./wasm/v1").QueryPinnedCodesResponse>;
                params(request?: import("./wasm/v1").QueryParamsRequest): Promise<import("./wasm/v1").QueryParamsResponse>;
                contractsByCreator(request: import("./wasm/v1").QueryContractsByCreatorRequest): Promise<import("./wasm/v1").QueryContractsByCreatorResponse>;
            };
        };
    };
}>;
