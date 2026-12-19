"use client";

import * as React from "react";
import { IconTrendingUp } from "@tabler/icons-react";
import { Label, Pie, PieChart } from "recharts";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/miz/themes/react/card/card";

import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/miz/themes/react/chart/chart";

export const description = "A donut chart with text";

const chartData = [
  { browser: "chrome", visitors: 275, stroke: "var(--warning-regular)" },
  { browser: "safari", visitors: 200, stroke: "var(--information-regular)" },
  { browser: "firefox", visitors: 287, stroke: "var(--information-light)" },
  { browser: "edge", visitors: 173, stroke: "var(--danger-light)" },
  { browser: "other", visitors: 190, stroke: "var(--success-regular)" },
  { browser: "other", visitors: 190, stroke: "var(--danger-regular)" },
];

const chartConfig = {
  visitors: { label: "Visitors" },
  chrome: { label: "درحال جذب سرمایه", color: "var(--warning-regular)" },
  safari: { label: "تکمیل سرمایه", color: "var(--information-regular)" },
  firefox: { label: "در حال اجرا", color: "var(--information-light)" },
  edge: { label: "پایان طرح", color: "var(--danger-light)" },
  other: { label: "موفق", color: "var(--success-regular)" },
  otherr: { label: "موفق", color: "var(--danger-regular)" },
};

export function ChartPieDonutText() {
  const totalVisitors = React.useMemo(() => {
    return chartData.reduce((acc, curr) => acc + curr.visitors, 0);
  }, []);

  return (
    <Card className="shadow-light radius-all-normal d-flex justify-content-space-between w-lg-100 flex-md-column-reverse align-items-md-center w-58 flex-row gap-12 border-none p-5">
      <CardContent className="d-flex flex-column w-md-100 w-60 gap-6">
        <span className="font-weight-medium txt-size-normal title-text-color">وضعیت طرح ها</span>
        <div className="d-flex flex-column gap-1">
          <div className="d-flex justify-content-space-between align-items-center">
            <div className="d-flex align-items-center gap-1">
              <div className="circle-guide radius-all-full bg-warning-regular-color"></div>
              <span className="secondary-text-color">در حال جذب سرمایه</span>
            </div>
            <span className="secondary-text-color">85</span>
          </div>
          <div className="d-flex justify-content-space-between align-items-center">
            <div className="d-flex align-items-center gap-1">
              <div className="circle-guide radius-all-full bg-information-regular-color"></div>
              <span className="secondary-text-color"> تکمیل سرمایه</span>
            </div>
            <span className="secondary-text-color">32</span>
          </div>
          <div className="d-flex justify-content-space-between align-items-center">
            <div className="d-flex align-items-center gap-1">
              <div className="circle-guide radius-all-full bg-information-light-color"></div>
              <span className="secondary-text-color">در حال اجرا</span>
            </div>
            <span className="secondary-text-color">25</span>
          </div>
          <div className="d-flex justify-content-space-between align-items-center">
            <div className="d-flex align-items-center gap-1">
              <div className="circle-guide radius-all-full bg-danger-light-color"></div>
              <span className="secondary-text-color">پایان طرح</span>
            </div>
            <span className="secondary-text-color">18</span>
          </div>
          <div className="d-flex justify-content-space-between align-items-center">
            <div className="d-flex align-items-center gap-1">
              <div className="circle-guide radius-all-full bg-success-regular-color"></div>
              <span className="secondary-text-color">موفق</span>
            </div>
            <span className="secondary-text-color">12</span>
          </div>
          <div className="d-flex justify-content-space-between align-items-center">
            <div className="d-flex align-items-center gap-1">
              <div className="circle-guide radius-all-full bg-danger-regular-color"></div>
              <span className="secondary-text-color">ناموفق</span>
            </div>
            <span className="secondary-text-color">8</span>
          </div>
        </div>
      </CardContent>
      <CardContent className="donut-content">
        <ChartContainer config={chartConfig} className="donut-chart-container">
          <PieChart>
            <Pie data={chartData} dataKey="visitors" nameKey="browser" innerRadius={60} strokeWidth={20} stroke="">
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle" dominantBaseline="middle">
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 24}
                          className="donut-label secondary-text-color txt-size-small"
                        >
                          کل طرح ها
                        </tspan>
                        <tspan x={viewBox.cx} y={viewBox.cy} className="donut-total txt-size-title text-color">
                          {totalVisitors.toLocaleString()}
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
    </Card>
  );
}
