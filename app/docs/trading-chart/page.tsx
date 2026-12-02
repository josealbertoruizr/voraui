import { ComponentPreview } from "@/components/site/component-preview";
import { DemoPreview } from "@/components/site/demo-preview";
import { InstallTabs } from "@/components/site/install-tabs";
import { ManualInstall } from "@/components/site/manual-install";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PropsTable } from "@/components/site/props-table";
import { TradingChartDemo } from "@/components/site/trading-chart-demo";
import { TradingChartSkeleton } from "@/registry/voraui/trading-chart";

export const metadata = { title: "Trading Chart" };

export default function Page() {
  return (
    <main className="max-w-3xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Trading Chart</h1>
        <p className="mt-2 text-muted-foreground">
          A candlestick chart for showing your trades on live market data: B/S markers with
          same-candle clustering (3B), hover tooltips with trade details, infinite history on
          scroll, and live candle updates.
        </p>
      </div>

      <DemoPreview source="components/site/trading-chart-demo.tsx">
        <TradingChartDemo />
      </DemoPreview>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Skeleton</h2>
        <p className="text-sm text-muted-foreground">
          TradingChart shows this shaped skeleton automatically while its bundled fetcher loads.
          Import TradingChartSkeleton directly for a React Suspense fallback or an SSR placeholder.
        </p>
        <ComponentPreview className="block min-h-0">
          <TradingChartSkeleton height={360} />
        </ComponentPreview>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Installation</h2>
        <Tabs defaultValue="cli">
          <TabsList>
            <TabsTrigger value="cli">CLI</TabsTrigger>
            <TabsTrigger value="manual">Manual</TabsTrigger>
          </TabsList>
          <TabsContent value="cli">
            <InstallTabs args="add @voraui/trading-chart" />
          </TabsContent>
          <TabsContent value="manual">
            <ManualInstall name="trading-chart" />
          </TabsContent>
        </Tabs>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Props</h2>
        <PropsTable
          rows={[
            { name: "symbol", type: "string", defaultValue: '"BTCUSDT"', description: "Binance spot symbol." },
            {
              name: "timeframe",
              type: "Timeframe",
              defaultValue: '"1h"',
              description: 'One of "1m" | "5m" | "15m" | "1h" | "4h" | "8h" | "1d" | "1w" | "1M".',
            },
            {
              name: "trades",
              type: "TradeSignal[]",
              defaultValue: "[]",
              description: "Your trades and indicator signals, rendered as chart markers.",
            },
            {
              name: "candles",
              type: "OhlcvCandle[]",
              description:
                "Your own candle data. When set, the bundled Binance fetcher and live polling are disabled.",
            },
            { name: "live", type: "boolean", defaultValue: "true", description: "Poll Binance for live candle updates." },
            { name: "height", type: "number", defaultValue: "500", description: "Chart height in pixels." },
            { name: "limit", type: "number", defaultValue: "500", description: "Candles for the initial load (max 1000)." },
            { name: "showTooltips", type: "boolean", defaultValue: "true", description: "Show trade tooltips on hover." },
            { name: "className", type: "string", description: "Extra classes for the wrapper." },
          ]}
        />
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Data source</h2>
        <p className="text-sm text-muted-foreground">
          GET https://api.binance.com/api/v3/klines. Free, keyless, CORS-enabled. Trades are always
          your own data, passed via the trades prop. Dark mode styling requires a next-themes
          ThemeProvider; without one the chart renders with its light theme.
        </p>
        <p className="text-sm text-muted-foreground">
          The chart is drawn with{" "}
          <a
            href="https://www.tradingview.com/lightweight-charts/"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-foreground underline hover:no-underline"
          >
            Lightweight Charts
          </a>{" "}
          by TradingView with its logo turned off. Its license asks for that credit in return, so
          show the attribution notice from the library&apos;s NOTICE file and a link to
          tradingview.com somewhere in your app.
        </p>
      </section>
    </main>
  );
}
