"use client";

import * as React from "react";
import { IconTrendingUp } from "@tabler/icons-react";
import { Label, Pie, PieChart } from "recharts";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/miz/themes/react/card/card";

import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/miz/themes/react/chart/chart";

export const description = "A donut chart with text";

const chartData = [
  { browser: "chrome", visitors: 275, fill: "var(--color-chrome)" },
  { browser: "safari", visitors: 200, fill: "var(--color-safari)" },
  { browser: "firefox", visitors: 287, fill: "var(--color-firefox)" },
  { browser: "edge", visitors: 173, fill: "var(--color-edge)" },
  { browser: "other", visitors: 190, fill: "var(--color-other)" },
];

const chartConfig = {
  visitors: { label: "Visitors" },
  chrome: { label: "Chrome", color: "var(--primary)" },
  safari: { label: "Safari", color: "var(--secondary)" },
  firefox: { label: "Firefox", color: "var(--primary-light)" },
  edge: { label: "Edge", color: "var(--secondary-light)" },
  other: { label: "Other", color: "var(--chart-5)" },
};

export default function ChartPieDonutText() {
  const totalVisitors = React.useMemo(() => {
    return chartData.reduce((acc, curr) => acc + curr.visitors, 0);
  }, []);

  return (
    <Card className="donut-card shadow-light w-60">
      <CardHeader className="donut-header">
        <CardTitle className="donut-title">Pie Chart - Donut with Text</CardTitle>

        <CardDescription className="donut-description">January - June 2024</CardDescription>
      </CardHeader>

      <CardContent className="donut-content">
        <ChartContainer config={chartConfig} className="donut-chart-container">
          <PieChart>
            <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />

            <Pie data={chartData} dataKey="visitors" nameKey="browser" innerRadius={60} strokeWidth={5}>
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle" dominantBaseline="middle">
                        <tspan x={viewBox.cx} y={viewBox.cy} className="donut-total">
                          {totalVisitors.toLocaleString()}
                        </tspan>

                        <tspan x={viewBox.cx} y={(viewBox.cy || 0) + 24} className="donut-label">
                          Visitors
                        </tspan>
                      </text>
                    );
                  }

                  return null;
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>

      <CardFooter className="donut-footer">
        <div className="donut-trend">
          Trending up by 5.2% this month
          <IconTrendingUp className="donut-trend-icon" />
        </div>

        <div className="donut-footer-description">Showing total visitors for the last 6 months</div>
      </CardFooter>
    </Card>
  );
}
