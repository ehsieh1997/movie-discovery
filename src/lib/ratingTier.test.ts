import { describe, expect, it } from "vitest";
import { getRatingTier } from "./ratingTier";

describe("getRatingTier", () => {
  it("features highly rated movies", () => {
    expect(getRatingTier(7.5)).toBe("featured");
    expect(getRatingTier(9)).toBe("featured");
  });

  it("keeps everything else standard", () => {
    expect(getRatingTier(7.4)).toBe("standard");
    expect(getRatingTier(0)).toBe("standard");
  });
});
