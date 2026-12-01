import { describe, expect, it } from "vitest";
import { getChartOptions, getThemeOptions } from "@/registry/voraui/trading-chart/lib/chart-options";

describe("trading chart options", () => {
  it("draws no attribution logo over the plot", () => {
    expect(getChartOptions("light", 420).layout?.attributionLogo).toBe(false);
    expect(getChartOptions("dark", 420).layout?.attributionLogo).toBe(false);
  });

  it("keeps the logo off when the theme is reapplied", () => {
    expect(getThemeOptions("dark").layout?.attributionLogo).toBe(false);
  });
});
