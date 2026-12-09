import { describe, expect, it } from "vitest";

import robots from "./robots";

describe("robots", () => {
  it("disallows crawling of the whole site", () => {
    expect(robots()).toEqual({ rules: { userAgent: "*", disallow: "/" } });
  });
});
