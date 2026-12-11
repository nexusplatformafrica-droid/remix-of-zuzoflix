import { describe, expect, it } from "vitest";
import { filterLuganda, lugandaFilterOptions } from "../lib/luganda-filters";

const items = [
  { id: "1", vj: "VJ Mark", genre: ["Action", "Comedy"] },
  { id: "2", vj: "VJ Junior", genre: ["Drama"] },
  { id: "3", vj: "VJ Mark", genre: "Drama · Thriller" },
];

describe("Luganda filters", () => {
  it("filters by VJ across the catalog", () => {
    expect(filterLuganda(items, "VJ Mark", "").map((item) => item.id)).toEqual(["1", "3"]);
  });
  it("filters by an individual genre", () => {
    expect(filterLuganda(items, "", "Drama").map((item) => item.id)).toEqual(["2", "3"]);
  });
  it("requires both selected filters to match", () => {
    expect(filterLuganda(items, "VJ Mark", "Drama").map((item) => item.id)).toEqual(["3"]);
  });
  it("offers all unique VJs and genres", () => {
    expect(lugandaFilterOptions(items)).toEqual({
      vjs: ["VJ Junior", "VJ Mark"], genres: ["Action", "Comedy", "Drama", "Thriller"],
    });
  });
  it("clears both filters to restore the catalog", () => {
    expect(filterLuganda(items, "", "")).toEqual(items);
  });
});