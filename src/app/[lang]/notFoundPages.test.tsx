import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  listAllObjects,
  listAllProjects,
  searchCatalog,
} from "@/clients/search";

import CatalogItemPage from "./[itemType]/[slug]/page";
import CartPage from "./cart/page";
import CatalogPage from "./catalog/page";
import IndexPage from "./page";

vi.mock("next/navigation", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next/navigation")>()),
  notFound: vi.fn(() => {
    throw new Error("NEXT_NOT_FOUND");
  }),
}));

vi.mock("@/clients/search", () => ({
  listAllProjects: vi.fn(),
  listAllObjects: vi.fn(),
  searchCatalog: vi.fn(),
}));

const params = <T,>(value: T) => ({ params: Promise.resolve(value) });

describe("[lang] pages with an unknown language", () => {
  beforeEach(() => {
    vi.mocked(searchCatalog).mockResolvedValue({
      hits: { hits: [] },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } as any);
    vi.mocked(listAllProjects).mockResolvedValue([]);
    vi.mocked(listAllObjects).mockResolvedValue([]);
  });

  it.each([
    ["index", IndexPage],
    ["catalog", CatalogPage],
    ["cart", CartPage],
  ])("%s page returns 404 for /robots.txt", async (_, Page) => {
    await expect(Page(params({ lang: "robots.txt" }))).rejects.toThrow(
      "NEXT_NOT_FOUND",
    );
  });

  it("index page renders for a supported language", async () => {
    await expect(IndexPage(params({ lang: "fr" }))).resolves.toBeTruthy();
  });
});

describe("[lang]/[itemType]/[slug] page", () => {
  beforeEach(() => {
    vi.mocked(listAllProjects).mockResolvedValue([]);
    vi.mocked(listAllObjects).mockResolvedValue([]);
  });

  it("returns 404 for a bot probe on an unknown language", async () => {
    await expect(
      CatalogItemPage(
        params({
          lang: "api",
          itemType: "secretsManager",
          slug: "listSecrets",
        }),
      ),
    ).rejects.toThrow("NEXT_NOT_FOUND");
  });

  it("returns 404 for an unknown item type", async () => {
    await expect(
      CatalogItemPage(
        params({ lang: "fr", itemType: "unknown", slug: "anything" }),
      ),
    ).rejects.toThrow("NEXT_NOT_FOUND");
  });

  it("returns 404 for an unknown slug", async () => {
    await expect(
      CatalogItemPage(params({ lang: "en", itemType: "project", slug: "x" })),
    ).rejects.toThrow("NEXT_NOT_FOUND");
  });
});
