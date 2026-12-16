// Correctness guard for the one real side effect (codegen/helpers.js installs
// `long` into protobufjs). A uint64 field must decode to a Long, not a number.
import { PageResponse } from "@ixo/impactxclient-sdk/codegen/cosmos/base/query/v1beta1/pagination";

const bytes = PageResponse.encode(PageResponse.fromPartial({ total: "18446744073709551615" as any })).finish();
const decoded = PageResponse.decode(bytes);
const ok = typeof decoded.total === "object" && decoded.total.toString() === "18446744073709551615";
console.log(ok ? "int64 OK" : `int64 BROKEN: ${typeof decoded.total} ${String(decoded.total)}`);
