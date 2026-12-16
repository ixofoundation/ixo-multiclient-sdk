import { Verification } from "../codegen/ixo/iid/v1beta1/tx";
import { Context, VerificationMethod } from "../codegen/ixo/iid/v1beta1/types";
export type KeyTypes = "ed" | "secp";
/**
 * Only use SECP generated creds!!!
 */
export declare const createVerificationMethod: (did: string, pubkey: Uint8Array, controller: string, type?: KeyTypes) => VerificationMethod;
type createIidVerificationMethodsProps = {
    did: string;
    pubkey: Uint8Array;
    address: string;
    controller: string;
    type?: KeyTypes;
};
/**
 * Only use SECP generated user creds!!!
 */
export declare const createIidVerificationMethods: ({ did, pubkey, controller, address, type, }: createIidVerificationMethodsProps) => Verification[];
export declare const createAgentIidContext: (contexts?: [{
    key: string;
    val: string;
}]) => Context[];
export {};
