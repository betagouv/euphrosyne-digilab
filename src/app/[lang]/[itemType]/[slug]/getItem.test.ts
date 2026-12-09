import { beforeEach, describe, expect, it, vi } from "vitest";

import { listAllObjects, listAllProjects } from "@/clients/search";

import { getItem } from "./getItem";

vi.mock("@/clients/search", () => ({
  listAllProjects: vi.fn(),
  listAllObjects: vi.fn(),
}));

const project = { slug: "my-project", category: "project" };
const object = { slug: "my-object", category: "object" };

describe("getItem", () => {
  beforeEach(() => {
    vi.mocked(listAllProjects)
      .mockReset()
      .mockResolvedValue([
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        { _source: project } as any,
      ]);
    vi.mocked(listAllObjects)
      .mockReset()
      .mockResolvedValue([
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        { _source: object } as any,
      ]);
  });

  it("finds a project or an object by localized type and slug", async () => {
    await expect(
      getItem({ lang: "fr", itemType: "projet", slug: "my-project" }),
    ).resolves.toBe(project);
    await expect(
      getItem({ lang: "en", itemType: "object", slug: "my-object" }),
    ).resolves.toBe(object);
  });

  it("returns null for an unknown language without querying", async () => {
    await expect(
      getItem({ lang: "api", itemType: "secretsManager", slug: "listSecrets" }),
    ).resolves.toBeNull();
    expect(listAllProjects).not.toHaveBeenCalled();
    expect(listAllObjects).not.toHaveBeenCalled();
  });

  it("returns null for an unknown item type", async () => {
    await expect(
      getItem({ lang: "fr", itemType: "secretsManager", slug: "my-project" }),
    ).resolves.toBeNull();
    // a type from the other language is unknown too
    await expect(
      getItem({ lang: "fr", itemType: "project", slug: "my-project" }),
    ).resolves.toBeNull();
  });

  it("returns null for an unknown slug", async () => {
    await expect(
      getItem({ lang: "fr", itemType: "projet", slug: "unknown" }),
    ).resolves.toBeNull();
  });
});
