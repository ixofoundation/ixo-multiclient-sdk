import { ChainNetwork } from "./chain.types";
export declare const getContractCodes: (chainNetwork: ChainNetwork, category?: "ixo" | "daodao") => {
    name: string;
    code?: number;
}[];
export declare const getContractCode: (chainNetwork: ChainNetwork, contractName: string) => number | undefined;
export declare const getContractAddress: (chainNetwork: ChainNetwork, contractName: string) => string | undefined;
export declare const getContractData: (chainNetwork: ChainNetwork, contractName: string) => {
    code: number;
    address: string;
    name: string;
    path: string[];
    category: string;
};
export declare const daoContractsByVersion: Record<string, {
    name: string;
    category?: string;
    code: {
        [n in ChainNetwork]: number;
    };
}[]>;
/** Code id for a contract at a specific DAO DAO version (default latest).
 *  Returns undefined when the contract is not uploaded on that network yet. */
export declare const getContractCodeByVersion: (chainNetwork: ChainNetwork, contractName: string, version?: string) => number | undefined;
/** Reverse lookup across ALL known versions — needed because old DAOs keep
 *  running old code ids forever after the v2.7.1 uploads. */
export declare const getContractNameByCodeIdAllVersions: (chainNetwork: ChainNetwork, codeId: number) => string | undefined;
