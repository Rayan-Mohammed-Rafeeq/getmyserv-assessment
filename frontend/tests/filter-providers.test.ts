import assert from "node:assert/strict";
import { test } from "node:test";
import { filterProviders } from "../src/filter-providers";
import type { Provider } from "../src/providers";

const providers: Provider[] = [
  {
    id: 1,
    name: "Paper Lane",
    city: "Dubai",
    category: "Accounting",
    description: "Bookkeeping",
  },
  {
    id: 2,
    name: "Harbor IT",
    city: "Dubai",
    category: "IT Services",
    description: "IT support",
  },
  {
    id: 3,
    name: "Maple IT",
    city: "Sharjah",
    category: "IT Services",
    description: "IT support",
  },
];

test("search matches name, city, and category without regard to case or padding", () => {
  assert.deepEqual(filterProviders(providers, "  pApEr ", ""), [providers[0]]);
  assert.deepEqual(
    filterProviders(providers, "DUBAI", ""),
    providers.slice(0, 2),
  );
  assert.deepEqual(
    filterProviders(providers, "services", ""),
    providers.slice(1),
  );
});

test("search and category are intersected", () => {
  assert.deepEqual(filterProviders(providers, "Dubai", "IT Services"), [
    providers[1],
  ]);
});

test("no match returns an empty array and clearing filters restores the full list", () => {
  assert.deepEqual(filterProviders(providers, "unknown", "IT Services"), []);
  assert.deepEqual(filterProviders(providers, "", ""), providers);
});
