import { describe, expect, it } from "vitest";

import { filterProvidersByService } from "../src/lib/service-search";

const names = ["Fashion and Beauty", "Events and Catering", "Plumbing"];
const make = (name: string, categoryName: string | null, headline: string | null = null) => ({ name, profession: "Professional", headline, categoryName, location: "Lagos" });
const providers = [
  make("Ada", "Fashion and Beauty"),
  make("Bola", "Events and Catering", "Beauty of a well planned event"),
  make("Chidi", "Plumbing"),
];

describe("service search", () => {
  it("returns only providers in the selected category", () => {
    expect(filterProvidersByService(providers, "Fashion and Beauty", names).map((p) => p.name)).toEqual(["Ada"]);
    expect(filterProvidersByService(providers, "Fashion & Beauty", names).map((p) => p.name)).toEqual(["Ada"]);
  });
  it("keeps keyword search for text that is not a category", () => {
    expect(filterProvidersByService(providers, "beauty", names).map((p) => p.name)).toEqual(["Ada", "Bola"]);
  });
  it("returns everyone when no service is chosen", () => {
    expect(filterProvidersByService(providers, "  ", names)).toHaveLength(3);
  });
});
