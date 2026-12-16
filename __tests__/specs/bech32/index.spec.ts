/**
 * Offline test: @cosmjs/encoding's fromBech32 without a limit.
 *
 * cosmjs 0.37 to 0.39 passes `Infinity` as the default limit, and
 * @scure/base 2.3.0 and later throws "limit: expected safe integer, got
 * Infinity" on it. The copy cosmjs uses is pinned to 2.2.0 (see
 * `resolutions` in package.json) until cosmjs releases its fix.
 */
import { fromBech32, toBech32 } from "@cosmjs/encoding";

describe("fromBech32 without a limit", () => {
  it("round-trips an ixo address", () => {
    const bytes = new Uint8Array(20).map((_, i) => i + 1);
    const address = toBech32("ixo", bytes);

    const decoded = fromBech32(address);

    expect(decoded.prefix).toBe("ixo");
    expect(Array.from(decoded.data)).toEqual(Array.from(bytes));
  });
});
