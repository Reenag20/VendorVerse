
"use client";

import React from "react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { 
  Bar, 
  BarChart, 
  CartesianGrid, 
  ResponsiveContainer, 
  XAxis, 
  YAxis, 
  Tooltip,
  Legend
} from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

const data = [
  { name: "Jan", target: 85, achieved: 78 },
  { name: "Feb", target: 85, achieved: 82 },
  { name: "Mar", target: 85, achieved: 88 },
  { name: "Apr", target: 90, achieved: 85 },
  { name: "May", target: 90, achieved: 92 },
  { name: "Jun", target: 90, achieved: 89 },
];

export function PerformanceChart() {
  return (
    <Card className="border-none shadow-sm h-full">
      <CardHeader className="border-b border-border/50 pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg font-semibold">SLA Adherence</CardTitle>
            <CardDescription>Monthly performance vs Target</CardDescription>
          </div>
          <div className="text-right">
            <span className="text-2xl font-bold text-primary">94%</span>
            <p className="text-xs text-muted-foreground">Current Avg</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="h-[240px] w-full">
          <ChartContainer 
            config={{
              target: { label: "Target %", color: "hsl(var(--muted-foreground))" },
              achieved: { label: "Achieved %", color: "hsl(var(--primary))" }
            }}
          >
            <BarChart data={data}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.3} />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{fontSize: 12, fill: "hsl(var(--muted-foreground))"}} 
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{fontSize: 12, fill: "hsl(var(--muted-foreground))"}}
                domain={[0, 100]}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="achieved" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              <Bar dataKey="target" fill="hsl(var(--muted))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
}
