import { describe, expect, it } from "vitest";

import { getPathnameLangKey, isLang } from "./i18n";

describe("isLang", () => {
  it.each(["fr", "en"])("accepts supported language %s", (lang) => {
    expect(isLang(lang)).toBe(true);
  });

  it.each(["robots.txt", "api", "", "FR", undefined, null])(
    "rejects %s",
    (value) => {
      expect(isLang(value)).toBe(false);
    },
  );
});

describe("getPathnameLangKey", () => {
  it("falls back to the default language for unknown segments", () => {
    expect(getPathnameLangKey("/robots.txt")).toBe("fr");
    expect(getPathnameLangKey("/en/catalog")).toBe("en");
  });
});
