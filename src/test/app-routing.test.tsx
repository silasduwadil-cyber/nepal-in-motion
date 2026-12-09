import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { destinations, getDestination } from "@/lib/destinations";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
function makeRouter() {
  return createRouter({ routeTree, context: { queryClient: new QueryClient() } });
}

describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const matches = makeRouter().matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches the place page for every name in the moving strip", () => {
    const router = makeRouter();

    expect(new Set(destinations.map((d) => d.slug)).size).toBe(destinations.length);

    for (const d of destinations) {
      expect(router.matchRoutes(`/places/${d.slug}`).at(-1)?.routeId).toBe("/places/$slug");
    }
  });

  it("resolves a tapped place to its own info", () => {
    const mustang = getDestination("mustang");

    expect(mustang?.name).toBe("Mustang");
    expect(mustang?.gettingThere).toContain("Jomsom");
    expect(getDestination("nowhere")).toBeUndefined();
  });
});

describe("New sections", () => {
  it.each(["/treks", "/treks/everest-base-camp", "/seasons", "/explore"])("matches %s", (path) => {
    expect(makeRouter().matchRoutes(path).at(-1)?.routeId).not.toBe(rootRouteId);
  });
});
