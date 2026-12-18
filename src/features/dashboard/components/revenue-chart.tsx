"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { formatKes } from "@/lib/format";

import type { MonthlyRevenue } from "../queries";

const config = {
  totalKes: { label: "Paid", color: "var(--chart-1)" },
} satisfies ChartConfig;

const compact = new Intl.NumberFormat("en-KE", { notation: "compact" });

function monthName(month: string, style: "short" | "long") {
  return new Date(`${month}-01T12:00:00Z`).toLocaleDateString("en-KE", {
    month: style,
    year: style === "long" ? "numeric" : undefined,
    timeZone: "UTC",
  });
}

export function RevenueChart({ data }: { data: MonthlyRevenue }) {
  return (
    <figure className="flex flex-col gap-4">
      <ChartContainer config={config} className="aspect-auto h-64 w-full">
        <BarChart
          data={data}
          accessibilityLayer
          margin={{ top: 8, right: 8, left: 8 }}
        >
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="month"
            tickLine={false}
            axisLine={false}
            tickFormatter={(month: string) => monthName(month, "short")}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            width={56}
            tickFormatter={(value: number) => `KES ${compact.format(value)}`}
          />
          <ChartTooltip
            cursor={false}
            content={
              <ChartTooltipContent
                indicator="line"
                labelFormatter={(_, [item]) =>
                  monthName(item?.payload.month, "long")
                }
                formatter={(value) => (
                  <span className="font-mono font-medium tabular-nums">
                    {formatKes(Number(value))}
                  </span>
                )}
              />
            }
          />
          <Bar
            dataKey="totalKes"
            fill="var(--color-totalKes)"
            maxBarSize={48}
          />
        </BarChart>
      </ChartContainer>

      {/* The same numbers as a table, for screen readers. */}
      <table className="sr-only">
        <caption>Money paid each month</caption>
        <thead>
          <tr>
            <th scope="col">Month</th>
            <th scope="col">Paid</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.month}>
              <th scope="row">{monthName(row.month, "long")}</th>
              <td>{formatKes(row.totalKes)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
