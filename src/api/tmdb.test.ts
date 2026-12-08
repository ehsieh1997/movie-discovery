import { describe, expect, it } from "vitest";
import { buildDiscoverUrl } from "./tmdb";

const TODAY = new Date("2026-12-04T12:00:00Z");

function parse(url: string) {
  return new URL(url).searchParams;
}

describe("buildDiscoverUrl", () => {
  it("includes the genre filter and sort order", () => {
    const query = parse(
      buildDiscoverUrl({ genreId: 878, sortBy: "popularity.desc" }, "key", TODAY),
    );
    expect(query.get("with_genres")).toBe("878");
    expect(query.get("sort_by")).toBe("popularity.desc");
    expect(query.get("api_key")).toBe("key");
    expect(query.get("page")).toBe("1");
  });

  it("omits with_genres when no genre is selected", () => {
    const query = parse(
      buildDiscoverUrl({ genreId: null, sortBy: "popularity.desc" }, "key", TODAY),
    );
    expect(query.has("with_genres")).toBe(false);
  });

  it("requires a minimum vote count when sorting by rating", () => {
    const query = parse(
      buildDiscoverUrl({ genreId: null, sortBy: "vote_average.desc" }, "key", TODAY),
    );
    expect(query.get("vote_count.gte")).toBe("500");
  });

  it("excludes unreleased movies", () => {
    const query = parse(
      buildDiscoverUrl({ genreId: null, sortBy: "primary_release_date.desc" }, "key", TODAY),
    );
    expect(query.get("primary_release_date.lte")).toBe("2026-12-04");
  });
});
