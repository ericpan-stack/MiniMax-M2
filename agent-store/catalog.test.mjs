import test from "node:test";
import assert from "node:assert/strict";
import { agents, categories, filterAgents, getAgent } from "./catalog.mjs";

test("agent ids are unique and categories are valid", () => {
  const ids = new Set(agents.map((agent) => agent.id));
  assert.equal(ids.size, agents.length);

  for (const agent of agents) {
    assert.ok(categories.includes(agent.category));
  }
});

test("filters by category", () => {
  const codingAgents = filterAgents({ category: "Coding" });
  assert.deepEqual(
    codingAgents.map((agent) => agent.id).sort(),
    ["bug-sentinel", "code-companion"],
  );
});

test("matches queries case-insensitively across agent fields", () => {
  assert.deepEqual(
    filterAgents({ query: "PROMPTCRAFT" }).map((agent) => agent.id),
    ["promptcraft"],
  );
  assert.ok(
    filterAgents({ query: "security" }).some((agent) => agent.id === "bug-sentinel"),
  );
});

test("combines query and category filters", () => {
  assert.deepEqual(
    filterAgents({ query: "security", category: "Coding" }).map((agent) => agent.id),
    ["bug-sentinel"],
  );
  assert.deepEqual(filterAgents({ query: "security", category: "Writing" }), []);
});

test("returns an empty list when nothing matches", () => {
  assert.deepEqual(filterAgents({ query: "no-such-agent" }), []);
});

test("finds agents by id", () => {
  assert.equal(getAgent("deep-research")?.name, "DeepResearch");
  assert.equal(getAgent("missing"), undefined);
});
