// NEW: one proto package (all modules of ixo.entity.v1beta1) as a namespace
// via its leaf entry point. Only the members you use stay in the bundle.
import * as entity from "@ixo/impactxclient-sdk/codegen/ixo/entity/v1beta1";

console.log(entity.MsgCreateEntity.fromPartial({}));
