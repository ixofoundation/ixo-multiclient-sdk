import { HttpEndpoint } from "@cosmjs/tendermint-rpc";
export declare const createRPCQueryClient: ({ rpcEndpoint }: {
    rpcEndpoint: string | HttpEndpoint;
}) => Promise<{
    cosmos: {
        app: {
            v1alpha1: {
                config(request?: import("./app/v1alpha1").QueryConfigRequest): Promise<import("./app/v1alpha1").QueryConfigResponse>;
            };
        };
        auth: {
            v1beta1: {
                accounts(request?: import("./auth/v1beta1").QueryAccountsRequest): Promise<import("./auth/v1beta1").QueryAccountsResponse>;
                account(request: import("./auth/v1beta1").QueryAccountRequest): Promise<import("./auth/v1beta1").QueryAccountResponse>;
                accountAddressByID(request: import("./auth/v1beta1").QueryAccountAddressByIDRequest): Promise<import("./auth/v1beta1").QueryAccountAddressByIDResponse>;
                params(request?: import("./auth/v1beta1").QueryParamsRequest): Promise<import("./auth/v1beta1").QueryParamsResponse>;
                moduleAccounts(request?: import("./auth/v1beta1").QueryModuleAccountsRequest): Promise<import("./auth/v1beta1").QueryModuleAccountsResponse>;
                moduleAccountByName(request: import("./auth/v1beta1").QueryModuleAccountByNameRequest): Promise<import("./auth/v1beta1").QueryModuleAccountByNameResponse>;
                bech32Prefix(request?: import("./auth/v1beta1").Bech32PrefixRequest): Promise<import("./auth/v1beta1").Bech32PrefixResponse>;
                addressBytesToString(request: import("./auth/v1beta1").AddressBytesToStringRequest): Promise<import("./auth/v1beta1").AddressBytesToStringResponse>;
                addressStringToBytes(request: import("./auth/v1beta1").AddressStringToBytesRequest): Promise<import("./auth/v1beta1").AddressStringToBytesResponse>;
                accountInfo(request: import("./auth/v1beta1").QueryAccountInfoRequest): Promise<import("./auth/v1beta1").QueryAccountInfoResponse>;
            };
        };
        authz: {
            v1beta1: {
                grants(request: import("./authz/v1beta1").QueryGrantsRequest): Promise<import("./authz/v1beta1").QueryGrantsResponse>;
                granterGrants(request: import("./authz/v1beta1").QueryGranterGrantsRequest): Promise<import("./authz/v1beta1").QueryGranterGrantsResponse>;
                granteeGrants(request: import("./authz/v1beta1").QueryGranteeGrantsRequest): Promise<import("./authz/v1beta1").QueryGranteeGrantsResponse>;
            };
        };
        autocli: {
            v1: {
                appOptions(request?: import("./autocli/v1").AppOptionsRequest): Promise<import("./autocli/v1").AppOptionsResponse>;
            };
        };
        bank: {
            v1beta1: {
                balance(request: import("./bank/v1beta1").QueryBalanceRequest): Promise<import("./bank/v1beta1").QueryBalanceResponse>;
                allBalances(request: import("./bank/v1beta1").QueryAllBalancesRequest): Promise<import("./bank/v1beta1").QueryAllBalancesResponse>;
                spendableBalances(request: import("./bank/v1beta1").QuerySpendableBalancesRequest): Promise<import("./bank/v1beta1").QuerySpendableBalancesResponse>;
                spendableBalanceByDenom(request: import("./bank/v1beta1").QuerySpendableBalanceByDenomRequest): Promise<import("./bank/v1beta1").QuerySpendableBalanceByDenomResponse>;
                totalSupply(request?: import("./bank/v1beta1").QueryTotalSupplyRequest): Promise<import("./bank/v1beta1").QueryTotalSupplyResponse>;
                supplyOf(request: import("./bank/v1beta1").QuerySupplyOfRequest): Promise<import("./bank/v1beta1").QuerySupplyOfResponse>;
                params(request?: import("./bank/v1beta1").QueryParamsRequest): Promise<import("./bank/v1beta1").QueryParamsResponse>;
                denomMetadata(request: import("./bank/v1beta1").QueryDenomMetadataRequest): Promise<import("./bank/v1beta1").QueryDenomMetadataResponse>;
                denomMetadataByQueryString(request: import("./bank/v1beta1").QueryDenomMetadataByQueryStringRequest): Promise<import("./bank/v1beta1").QueryDenomMetadataByQueryStringResponse>;
                denomsMetadata(request?: import("./bank/v1beta1").QueryDenomsMetadataRequest): Promise<import("./bank/v1beta1").QueryDenomsMetadataResponse>;
                denomOwners(request: import("./bank/v1beta1").QueryDenomOwnersRequest): Promise<import("./bank/v1beta1").QueryDenomOwnersResponse>;
                denomOwnersByQuery(request: import("./bank/v1beta1").QueryDenomOwnersByQueryRequest): Promise<import("./bank/v1beta1").QueryDenomOwnersByQueryResponse>;
                sendEnabled(request: import("./bank/v1beta1").QuerySendEnabledRequest): Promise<import("./bank/v1beta1").QuerySendEnabledResponse>;
            };
        };
        base: {
            node: {
                v1beta1: {
                    config(request?: import("./base/node/v1beta1").ConfigRequest): Promise<import("./base/node/v1beta1").ConfigResponse>;
                    status(request?: import("./base/node/v1beta1").StatusRequest): Promise<import("./base/node/v1beta1").StatusResponse>;
                };
            };
            tendermint: {
                v1beta1: {
                    getNodeInfo(request?: import("./base/tendermint/v1beta1").GetNodeInfoRequest): Promise<import("./base/tendermint/v1beta1").GetNodeInfoResponse>;
                    getSyncing(request?: import("./base/tendermint/v1beta1").GetSyncingRequest): Promise<import("./base/tendermint/v1beta1").GetSyncingResponse>;
                    getLatestBlock(request?: import("./base/tendermint/v1beta1").GetLatestBlockRequest): Promise<import("./base/tendermint/v1beta1").GetLatestBlockResponse>;
                    getBlockByHeight(request: import("./base/tendermint/v1beta1").GetBlockByHeightRequest): Promise<import("./base/tendermint/v1beta1").GetBlockByHeightResponse>;
                    getLatestValidatorSet(request?: import("./base/tendermint/v1beta1").GetLatestValidatorSetRequest): Promise<import("./base/tendermint/v1beta1").GetLatestValidatorSetResponse>;
                    getValidatorSetByHeight(request: import("./base/tendermint/v1beta1").GetValidatorSetByHeightRequest): Promise<import("./base/tendermint/v1beta1").GetValidatorSetByHeightResponse>;
                    aBCIQuery(request: import("./base/tendermint/v1beta1").ABCIQueryRequest): Promise<import("./base/tendermint/v1beta1").ABCIQueryResponse>;
                };
            };
        };
        circuit: {
            v1: {
                account(request: import("./circuit/v1").QueryAccountRequest): Promise<import("./circuit/v1").AccountResponse>;
                accounts(request?: import("./circuit/v1").QueryAccountsRequest): Promise<import("./circuit/v1").AccountsResponse>;
                disabledList(request?: import("./circuit/v1").QueryDisabledListRequest): Promise<import("./circuit/v1").DisabledListResponse>;
            };
        };
        consensus: {
            v1: {
                params(request?: import("./consensus/v1").QueryParamsRequest): Promise<import("./consensus/v1").QueryParamsResponse>;
            };
        };
        distribution: {
            v1beta1: {
                params(request?: import("./distribution/v1beta1").QueryParamsRequest): Promise<import("./distribution/v1beta1").QueryParamsResponse>;
                validatorDistributionInfo(request: import("./distribution/v1beta1").QueryValidatorDistributionInfoRequest): Promise<import("./distribution/v1beta1").QueryValidatorDistributionInfoResponse>;
                validatorOutstandingRewards(request: import("./distribution/v1beta1").QueryValidatorOutstandingRewardsRequest): Promise<import("./distribution/v1beta1").QueryValidatorOutstandingRewardsResponse>;
                validatorCommission(request: import("./distribution/v1beta1").QueryValidatorCommissionRequest): Promise<import("./distribution/v1beta1").QueryValidatorCommissionResponse>;
                validatorSlashes(request: import("./distribution/v1beta1").QueryValidatorSlashesRequest): Promise<import("./distribution/v1beta1").QueryValidatorSlashesResponse>;
                delegationRewards(request: import("./distribution/v1beta1").QueryDelegationRewardsRequest): Promise<import("./distribution/v1beta1").QueryDelegationRewardsResponse>;
                delegationTotalRewards(request: import("./distribution/v1beta1").QueryDelegationTotalRewardsRequest): Promise<import("./distribution/v1beta1").QueryDelegationTotalRewardsResponse>;
                delegatorValidators(request: import("./distribution/v1beta1").QueryDelegatorValidatorsRequest): Promise<import("./distribution/v1beta1").QueryDelegatorValidatorsResponse>;
                delegatorWithdrawAddress(request: import("./distribution/v1beta1").QueryDelegatorWithdrawAddressRequest): Promise<import("./distribution/v1beta1").QueryDelegatorWithdrawAddressResponse>;
                communityPool(request?: import("./distribution/v1beta1").QueryCommunityPoolRequest): Promise<import("./distribution/v1beta1").QueryCommunityPoolResponse>;
            };
        };
        evidence: {
            v1beta1: {
                evidence(request: import("./evidence/v1beta1").QueryEvidenceRequest): Promise<import("./evidence/v1beta1").QueryEvidenceResponse>;
                allEvidence(request?: import("./evidence/v1beta1").QueryAllEvidenceRequest): Promise<import("./evidence/v1beta1").QueryAllEvidenceResponse>;
            };
        };
        feegrant: {
            v1beta1: {
                allowance(request: import("./feegrant/v1beta1").QueryAllowanceRequest): Promise<import("./feegrant/v1beta1").QueryAllowanceResponse>;
                allowances(request: import("./feegrant/v1beta1").QueryAllowancesRequest): Promise<import("./feegrant/v1beta1").QueryAllowancesResponse>;
                allowancesByGranter(request: import("./feegrant/v1beta1").QueryAllowancesByGranterRequest): Promise<import("./feegrant/v1beta1").QueryAllowancesByGranterResponse>;
            };
        };
        gov: {
            v1: {
                constitution(request?: import("./gov/v1").QueryConstitutionRequest): Promise<import("./gov/v1").QueryConstitutionResponse>;
                proposal(request: import("./gov/v1").QueryProposalRequest): Promise<import("./gov/v1").QueryProposalResponse>;
                proposals(request: import("./gov/v1").QueryProposalsRequest): Promise<import("./gov/v1").QueryProposalsResponse>;
                vote(request: import("./gov/v1").QueryVoteRequest): Promise<import("./gov/v1").QueryVoteResponse>;
                votes(request: import("./gov/v1").QueryVotesRequest): Promise<import("./gov/v1").QueryVotesResponse>;
                params(request: import("./gov/v1").QueryParamsRequest): Promise<import("./gov/v1").QueryParamsResponse>;
                deposit(request: import("./gov/v1").QueryDepositRequest): Promise<import("./gov/v1").QueryDepositResponse>;
                deposits(request: import("./gov/v1").QueryDepositsRequest): Promise<import("./gov/v1").QueryDepositsResponse>;
                tallyResult(request: import("./gov/v1").QueryTallyResultRequest): Promise<import("./gov/v1").QueryTallyResultResponse>;
            };
            v1beta1: {
                proposal(request: import("./gov/v1beta1").QueryProposalRequest): Promise<import("./gov/v1beta1").QueryProposalResponse>;
                proposals(request: import("./gov/v1beta1").QueryProposalsRequest): Promise<import("./gov/v1beta1").QueryProposalsResponse>;
                vote(request: import("./gov/v1beta1").QueryVoteRequest): Promise<import("./gov/v1beta1").QueryVoteResponse>;
                votes(request: import("./gov/v1beta1").QueryVotesRequest): Promise<import("./gov/v1beta1").QueryVotesResponse>;
                params(request: import("./gov/v1beta1").QueryParamsRequest): Promise<import("./gov/v1beta1").QueryParamsResponse>;
                deposit(request: import("./gov/v1beta1").QueryDepositRequest): Promise<import("./gov/v1beta1").QueryDepositResponse>;
                deposits(request: import("./gov/v1beta1").QueryDepositsRequest): Promise<import("./gov/v1beta1").QueryDepositsResponse>;
                tallyResult(request: import("./gov/v1beta1").QueryTallyResultRequest): Promise<import("./gov/v1beta1").QueryTallyResultResponse>;
            };
        };
        group: {
            v1: {
                groupInfo(request: import("./group/v1").QueryGroupInfoRequest): Promise<import("./group/v1").QueryGroupInfoResponse>;
                groupPolicyInfo(request: import("./group/v1").QueryGroupPolicyInfoRequest): Promise<import("./group/v1").QueryGroupPolicyInfoResponse>;
                groupMembers(request: import("./group/v1").QueryGroupMembersRequest): Promise<import("./group/v1").QueryGroupMembersResponse>;
                groupsByAdmin(request: import("./group/v1").QueryGroupsByAdminRequest): Promise<import("./group/v1").QueryGroupsByAdminResponse>;
                groupPoliciesByGroup(request: import("./group/v1").QueryGroupPoliciesByGroupRequest): Promise<import("./group/v1").QueryGroupPoliciesByGroupResponse>;
                groupPoliciesByAdmin(request: import("./group/v1").QueryGroupPoliciesByAdminRequest): Promise<import("./group/v1").QueryGroupPoliciesByAdminResponse>;
                proposal(request: import("./group/v1").QueryProposalRequest): Promise<import("./group/v1").QueryProposalResponse>;
                proposalsByGroupPolicy(request: import("./group/v1").QueryProposalsByGroupPolicyRequest): Promise<import("./group/v1").QueryProposalsByGroupPolicyResponse>;
                voteByProposalVoter(request: import("./group/v1").QueryVoteByProposalVoterRequest): Promise<import("./group/v1").QueryVoteByProposalVoterResponse>;
                votesByProposal(request: import("./group/v1").QueryVotesByProposalRequest): Promise<import("./group/v1").QueryVotesByProposalResponse>;
                votesByVoter(request: import("./group/v1").QueryVotesByVoterRequest): Promise<import("./group/v1").QueryVotesByVoterResponse>;
                groupsByMember(request: import("./group/v1").QueryGroupsByMemberRequest): Promise<import("./group/v1").QueryGroupsByMemberResponse>;
                tallyResult(request: import("./group/v1").QueryTallyResultRequest): Promise<import("./group/v1").QueryTallyResultResponse>;
                groups(request?: import("./group/v1").QueryGroupsRequest): Promise<import("./group/v1").QueryGroupsResponse>;
            };
        };
        mint: {
            v1beta1: {
                params(request?: import("./mint/v1beta1").QueryParamsRequest): Promise<import("./mint/v1beta1").QueryParamsResponse>;
                inflation(request?: import("./mint/v1beta1").QueryInflationRequest): Promise<import("./mint/v1beta1").QueryInflationResponse>;
                annualProvisions(request?: import("./mint/v1beta1").QueryAnnualProvisionsRequest): Promise<import("./mint/v1beta1").QueryAnnualProvisionsResponse>;
            };
        };
        nft: {
            v1beta1: {
                balance(request: import("./nft/v1beta1").QueryBalanceRequest): Promise<import("./nft/v1beta1").QueryBalanceResponse>;
                owner(request: import("./nft/v1beta1").QueryOwnerRequest): Promise<import("./nft/v1beta1").QueryOwnerResponse>;
                supply(request: import("./nft/v1beta1").QuerySupplyRequest): Promise<import("./nft/v1beta1").QuerySupplyResponse>;
                nFTs(request: import("./nft/v1beta1").QueryNFTsRequest): Promise<import("./nft/v1beta1").QueryNFTsResponse>;
                nFT(request: import("./nft/v1beta1").QueryNFTRequest): Promise<import("./nft/v1beta1").QueryNFTResponse>;
                class(request: import("./nft/v1beta1").QueryClassRequest): Promise<import("./nft/v1beta1").QueryClassResponse>;
                classes(request?: import("./nft/v1beta1").QueryClassesRequest): Promise<import("./nft/v1beta1").QueryClassesResponse>;
            };
        };
        orm: {
            query: {
                v1alpha1: {
                    get(request: import("./orm/query/v1alpha1").GetRequest): Promise<import("./orm/query/v1alpha1").GetResponse>;
                    list(request: import("./orm/query/v1alpha1").ListRequest): Promise<import("./orm/query/v1alpha1").ListResponse>;
                };
            };
        };
        params: {
            v1beta1: {
                params(request: import("./params/v1beta1").QueryParamsRequest): Promise<import("./params/v1beta1").QueryParamsResponse>;
                subspaces(request?: import("./params/v1beta1").QuerySubspacesRequest): Promise<import("./params/v1beta1").QuerySubspacesResponse>;
            };
        };
        slashing: {
            v1beta1: {
                params(request?: import("./slashing/v1beta1").QueryParamsRequest): Promise<import("./slashing/v1beta1").QueryParamsResponse>;
                signingInfo(request: import("./slashing/v1beta1").QuerySigningInfoRequest): Promise<import("./slashing/v1beta1").QuerySigningInfoResponse>;
                signingInfos(request?: import("./slashing/v1beta1").QuerySigningInfosRequest): Promise<import("./slashing/v1beta1").QuerySigningInfosResponse>;
            };
        };
        staking: {
            v1beta1: {
                validators(request: import("./staking/v1beta1").QueryValidatorsRequest): Promise<import("./staking/v1beta1").QueryValidatorsResponse>;
                validator(request: import("./staking/v1beta1").QueryValidatorRequest): Promise<import("./staking/v1beta1").QueryValidatorResponse>;
                validatorDelegations(request: import("./staking/v1beta1").QueryValidatorDelegationsRequest): Promise<import("./staking/v1beta1").QueryValidatorDelegationsResponse>;
                validatorUnbondingDelegations(request: import("./staking/v1beta1").QueryValidatorUnbondingDelegationsRequest): Promise<import("./staking/v1beta1").QueryValidatorUnbondingDelegationsResponse>;
                delegation(request: import("./staking/v1beta1").QueryDelegationRequest): Promise<import("./staking/v1beta1").QueryDelegationResponse>;
                unbondingDelegation(request: import("./staking/v1beta1").QueryUnbondingDelegationRequest): Promise<import("./staking/v1beta1").QueryUnbondingDelegationResponse>;
                delegatorDelegations(request: import("./staking/v1beta1").QueryDelegatorDelegationsRequest): Promise<import("./staking/v1beta1").QueryDelegatorDelegationsResponse>;
                delegatorUnbondingDelegations(request: import("./staking/v1beta1").QueryDelegatorUnbondingDelegationsRequest): Promise<import("./staking/v1beta1").QueryDelegatorUnbondingDelegationsResponse>;
                redelegations(request: import("./staking/v1beta1").QueryRedelegationsRequest): Promise<import("./staking/v1beta1").QueryRedelegationsResponse>;
                delegatorValidators(request: import("./staking/v1beta1").QueryDelegatorValidatorsRequest): Promise<import("./staking/v1beta1").QueryDelegatorValidatorsResponse>;
                delegatorValidator(request: import("./staking/v1beta1").QueryDelegatorValidatorRequest): Promise<import("./staking/v1beta1").QueryDelegatorValidatorResponse>;
                historicalInfo(request: import("./staking/v1beta1").QueryHistoricalInfoRequest): Promise<import("./staking/v1beta1").QueryHistoricalInfoResponse>;
                pool(request?: import("./staking/v1beta1").QueryPoolRequest): Promise<import("./staking/v1beta1").QueryPoolResponse>;
                params(request?: import("./staking/v1beta1").QueryParamsRequest): Promise<import("./staking/v1beta1").QueryParamsResponse>;
            };
        };
        tx: {
            v1beta1: {
                simulate(request: import("./tx/v1beta1").SimulateRequest): Promise<import("./tx/v1beta1").SimulateResponse>;
                getTx(request: import("./tx/v1beta1").GetTxRequest): Promise<import("./tx/v1beta1").GetTxResponse>;
                broadcastTx(request: import("./tx/v1beta1").BroadcastTxRequest): Promise<import("./tx/v1beta1").BroadcastTxResponse>;
                getTxsEvent(request: import("./tx/v1beta1").GetTxsEventRequest): Promise<import("./tx/v1beta1").GetTxsEventResponse>;
                getBlockWithTxs(request: import("./tx/v1beta1").GetBlockWithTxsRequest): Promise<import("./tx/v1beta1").GetBlockWithTxsResponse>;
                txDecode(request: import("./tx/v1beta1").TxDecodeRequest): Promise<import("./tx/v1beta1").TxDecodeResponse>;
                txEncode(request: import("./tx/v1beta1").TxEncodeRequest): Promise<import("./tx/v1beta1").TxEncodeResponse>;
                txEncodeAmino(request: import("./tx/v1beta1").TxEncodeAminoRequest): Promise<import("./tx/v1beta1").TxEncodeAminoResponse>;
                txDecodeAmino(request: import("./tx/v1beta1").TxDecodeAminoRequest): Promise<import("./tx/v1beta1").TxDecodeAminoResponse>;
            };
        };
        upgrade: {
            v1beta1: {
                currentPlan(request?: import("./upgrade/v1beta1").QueryCurrentPlanRequest): Promise<import("./upgrade/v1beta1").QueryCurrentPlanResponse>;
                appliedPlan(request: import("./upgrade/v1beta1").QueryAppliedPlanRequest): Promise<import("./upgrade/v1beta1").QueryAppliedPlanResponse>;
                upgradedConsensusState(request: import("./upgrade/v1beta1").QueryUpgradedConsensusStateRequest): Promise<import("./upgrade/v1beta1").QueryUpgradedConsensusStateResponse>;
                moduleVersions(request: import("./upgrade/v1beta1").QueryModuleVersionsRequest): Promise<import("./upgrade/v1beta1").QueryModuleVersionsResponse>;
                authority(request?: import("./upgrade/v1beta1").QueryAuthorityRequest): Promise<import("./upgrade/v1beta1").QueryAuthorityResponse>;
            };
        };
    };
}>;
