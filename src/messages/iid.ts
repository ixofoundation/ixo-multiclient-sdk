import { toHex } from "@cosmjs/encoding";
import { Verification } from "../codegen/ixo/iid/v1beta1/tx";
import { Context, VerificationMethod } from "../codegen/ixo/iid/v1beta1/types";
import base58 from "bs58";

export type KeyTypes = "ed" | "secp";

/**
 * Only use SECP generated creds!!!
 */
export const createVerificationMethod = (
  did: string,
  pubkey: Uint8Array,
  controller: string,
  // this param is only for testing, ONLY USE SECP!
  type: KeyTypes = "secp"
) => {
  const pubkeyBase58 = base58.encode(pubkey);

  return VerificationMethod.fromPartial({
    id: did + "#" + pubkeyBase58,
    type:
      type === "ed"
        ? "Ed25519VerificationKey2018"
        : "EcdsaSecp256k1VerificationKey2019",
    publicKeyBase58: pubkeyBase58,
    controller: controller,
  });
};

type createIidVerificationMethodsProps = {
  did: string;
  pubkey: Uint8Array;
  address: string; // Bech32 encoded address
  controller: string; // Did of controller
  type?: KeyTypes;
};
/**
 * Only use SECP generated user creds!!!
 */
export const createIidVerificationMethods = ({
  did,
  pubkey,
  controller,
  address,
  // this param is only for testing, ONLY USE SECP!
  type = "secp",
}: createIidVerificationMethodsProps) => {
  const pubkeyHex = toHex(pubkey);
  const pubkeyBase58 = base58.encode(pubkey);

  return [
    Verification.fromPartial({
      relationships: ["authentication"],
      method: VerificationMethod.fromPartial({
        id: did,
        type:
          type === "ed"
            ? "Ed25519VerificationKey2018"
            : "EcdsaSecp256k1VerificationKey2019",
        publicKeyBase58: pubkeyBase58,
        controller: controller,
      }),
    }),
    Verification.fromPartial({
      relationships: ["authentication"],
      method: VerificationMethod.fromPartial({
        id: did + "#" + pubkeyHex,
        type:
          type === "ed"
            ? "Ed25519VerificationKey2018"
            : "EcdsaSecp256k1VerificationKey2019",
        publicKeyMultibase: "F" + pubkeyHex,
        controller: controller,
      }),
    }),
    Verification.fromPartial({
      relationships: ["authentication"],
      method: VerificationMethod.fromPartial({
        id: did + "#" + pubkeyBase58,
        type:
          type === "ed"
            ? "Ed25519VerificationKey2018"
            : "EcdsaSecp256k1VerificationKey2019",
        publicKeyBase58: pubkeyBase58,
        controller: controller,
      }),
    }),
    Verification.fromPartial({
      relationships: ["authentication"],
      method: VerificationMethod.fromPartial({
        id: did + "#" + address,
        type: "CosmosAccountAddress",
        blockchainAccountID: address,
        controller: controller,
      }),
    }),
  ];
};

export const createAgentIidContext = (
  contexts?: [{ key: string; val: string }]
) => [
  Context.fromPartial({
    key: "ixo",
    val: "https://w3id.org/ixo/context/v1",
    // val: "https://w3id.org/ixo/ns/context/v1",
  }),
  ...(contexts
    ? contexts.map(({ key, val }) =>
        Context.fromPartial({
          key,
          val,
        })
      )
    : []),
];
