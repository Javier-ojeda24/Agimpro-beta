import { describe, expect, it } from "vitest";
import { REDIRECTS } from "./redirects";

describe("redirects", () => {
  it("never redirects a path to itself and has no duplicate sources", () => {
    const sources = REDIRECTS.map((r) => r.source);
    expect(new Set(sources).size).toBe(sources.length);
    for (const r of REDIRECTS) expect(r.source).not.toBe(r.destination);
  });

  it("maps the known old URLs to the new routes", () => {
    const map = Object.fromEntries(REDIRECTS.map((r) => [r.source, r.destination]));
    expect(map["/licencias/adquiere-tu-licencia"]).toBe("/licencias");
    expect(map["/isrc-agency-guatemala"]).toBe("/isrc");
  });
});
