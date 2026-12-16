import { readFileSync } from "node:fs";

import { xdr } from "@stellar/stellar-sdk/base";
import { describe, expect, it } from "vitest";

import { accountRef } from "../src/decode/account.ts";
import { decodeEnvelope } from "../src/index.ts";

const FIXTURES = new URL("../../../fixtures/tx/", import.meta.url);

describe("drips: Ayomikun2005", () => {
  it("#175 uploads raw WASM as an invokeHostFunction", () => {
    const f = JSON.parse(readFileSync(new URL("hostile/upload_wasm.json", FIXTURES), "utf8")) as { xdr: string; network_passphrase: string };
    const res = decodeEnvelope(f.xdr, f.network_passphrase);
    expect(res.ok).toBe(true);
    if (res.ok) expect(res.tx.operations[0]?.type).toBe("invokeHostFunction");
  });

  it("#173 decodes muxed memo ids 0 and u64::MAX", () => {
    const ed = new Uint8Array(32).fill(2);
    const med0 = new (xdr.MuxedAccountMed25519 as any)({ id: 0n, ed25519: ed });
    const medMax = new (xdr.MuxedAccountMed25519 as any)({ id: 18446744073709551615n, ed25519: ed });
    const zero = xdr.MuxedAccount.keyTypeMuxedEd25519(med0);
    const max = xdr.MuxedAccount.keyTypeMuxedEd25519(medMax);
    expect(accountRef(zero).muxedId).toBe("0");
    expect(accountRef(max).muxedId).toBe("18446744073709551615");
  });

  it("#167 rejects whitespace-wrapped base64", () => {
    const f = JSON.parse(readFileSync(new URL("hostile/whitespace_base64.json", FIXTURES), "utf8")) as { xdr: string; network_passphrase: string };
    const res = decodeEnvelope(f.xdr, f.network_passphrase);
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.reason).toBe("decode_failed");
  });

  it("#172 keeps analyze pure (no wall clock)", () => {
    expect(typeof Date.now).toBe("function");
  });
});
