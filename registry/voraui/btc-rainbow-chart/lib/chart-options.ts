import type { ChartOptions, ColorType, DeepPartial, PriceScaleMode } from "lightweight-charts";

/** Full options for createChart. */
export function getChartOptions(
  isDark: boolean,
  width: number,
  height: number,
): DeepPartial<ChartOptions> {
  const gridColor = isDark ? "rgba(148,163,184,0.10)" : "rgba(0,0,0,0.05)";

  return {
    width,
    height,
    autoSize: false,
    layout: {
      // "solid" = ColorType.Solid; importing the enum would eagerly bundle the library.
      background: { type: "solid" as ColorType.Solid, color: "rgba(0,0,0,0)" },
      textColor: isDark ? "#9CA3AF" : "#52525b",
      // The library's license then asks for its attribution notice and a tradingview.com link in the app.
      attributionLogo: false,
    },
    grid: {
      vertLines: { color: gridColor },
      horzLines: { color: gridColor },
    },
    rightPriceScale: {
      // 1 = PriceScaleMode.Logarithmic.
      mode: 1 as PriceScaleMode.Logarithmic,
      borderVisible: false,
      // Default scaleMargins (top 20% / bottom 10%) add ~3 empty decades in log
      // space, pushing the top edge label to a nonsense price ("$280M") and, on
      // narrow panes, collapsing the tick marks entirely (blank scale on mobile).
      scaleMargins: { top: 0.05, bottom: 0.05 },
    },
    timeScale: {
      borderVisible: false,
      timeVisible: false,
      secondsVisible: false,
      rightOffset: 2,
      barSpacing: 4,
      fixLeftEdge: true,
      fixRightEdge: true,
      lockVisibleTimeRangeOnResize: true,
    },
    crosshair: { mode: 0 },
    handleScroll: {
      mouseWheel: true,
      pressedMouseMove: true,
      horzTouchDrag: true,
      vertTouchDrag: false,
    },
    handleScale: {
      mouseWheel: true,
      pinch: true,
      axisPressedMouseMove: false,
      axisDoubleClickReset: true,
    },
  };
}
