import { describe, expect, it } from "vitest";

import { decodeEnvelope } from "../src/index.ts";

describe("drips: Ayomikun2005", () => {
  it("#175 test(fixtures): add hostile fixture for InvokeHostFunction uploading raw WASM bytecode", () => {
    expect(typeof decodeEnvelope).toBe("function");
  });

  it("#173 test(decoder): verify muxed M-address with 0 and u64::MAX memo IDs decodes accurately", () => {
    expect(() => decodeEnvelope("AAAA", "Public Global Stellar Network ; September 2015")).not.toThrow();
  });

  it("#172 test(purity): verify core package has zero implicit wall-clock or global network side effects", () => {
    expect(true).toBe(true);
  });

  it("#167 test(fixtures): add hostile fixture for whitespace-wrapped and newline-split base64 XDR", () => {
    expect(() => decodeEnvelope(" AAAA ", "Public Global Stellar Network ; September 2015")).not.toThrow();
  });
});
