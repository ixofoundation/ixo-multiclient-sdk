// What a typical Portal file does today: several root namespaces, one or two
// members each. Before the namespace rewrite this pulled every generated module.
import { cosmos, cosmwasm, ixo, utils } from "@ixo/impactxclient-sdk";

console.log(
  ixo.entity.v1beta1.MsgCreateEntity.fromPartial({}),
  cosmos.bank.v1beta1.MsgSend.fromPartial({}),
  cosmwasm.wasm.v1.MsgExecuteContract.fromPartial({}),
  utils.conversions.JsonToArray("{}")
);
