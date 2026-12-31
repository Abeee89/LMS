import { describe, expect, it } from "vitest";

import {
  dashboardPathFor,
  getNavItems,
} from "../../src/components/layout/navigation.ts";

describe("role navigation", () => {
  it("maps each role to its own dashboard", () => {
    expect(dashboardPathFor("admin")).toBe("/admin/dashboard");
    expect(dashboardPathFor("teacher")).toBe("/teacher/dashboard");
    expect(dashboardPathFor("student")).toBe("/dashboard");
  });

  it("keeps navigation scoped to the role boundary", () => {
    for (const [role, prefix] of [
      ["admin", "/admin"],
      ["teacher", "/teacher"],
    ] as const) {
      for (const item of getNavItems(role)) {
        expect(item.href.startsWith(prefix)).toBe(true);
        expect(item.label.length).toBeGreaterThan(0);
      }
    }
    expect(getNavItems("student").every((i) => !i.href.startsWith("/admin"))).toBe(true);
  });
});
