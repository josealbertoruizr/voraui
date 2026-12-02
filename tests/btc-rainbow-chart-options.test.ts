import { describe, expect, it } from "vitest";
import { getChartOptions } from "@/registry/voraui/btc-rainbow-chart/lib/chart-options";

describe("btc rainbow chart options", () => {
  it("draws no attribution logo over the plot", () => {
    expect(getChartOptions(false, 800, 420).layout?.attributionLogo).toBe(false);
    expect(getChartOptions(true, 800, 420).layout?.attributionLogo).toBe(false);
  });

  it("sizes the chart to its container on a logarithmic price scale", () => {
    const options = getChartOptions(false, 800, 420);
    expect(options.width).toBe(800);
    expect(options.height).toBe(420);
    expect(options.rightPriceScale?.mode).toBe(1);
  });
});
