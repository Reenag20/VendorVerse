"use client";

import React from "react";
import { cn } from "@/lib/utils";
import DashboardShell from "@/components/layout/DashboardShell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  ResponsiveContainer, 
  Cell,
  LineChart,
  Line,
  AreaChart,
  Area
} from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ArrowUpRight, ArrowDownRight, TrendingUp, ShieldAlert, Award } from "lucide-react";

const performanceData = [
  { category: "Delivery", score: 92 },
  { category: "Quality", score: 88 },
  { category: "SLA", score: 95 },
  { category: "Response", score: 79 },
  { category: "Compliance", score: 100 },
];

const trendData = [
  { month: "Jan", score: 82 },
  { month: "Feb", score: 85 },
  { month: "Mar", score: 84 },
  { month: "Apr", score: 89 },
  { month: "May", score: 91 },
  { month: "Jun", score: 92 },
];

export default function PerformancePage() {
  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Performance Analytics</h1>
            <p className="text-muted-foreground mt-1">Data-driven vendor assessment and risk flagging.</p>
          </div>
          <div className="flex gap-2">
            <Badge variant="outline" className="bg-green-50 text-green-700 px-3 py-1 border-green-200">
              <TrendingUp className="h-3 w-3 mr-1" /> Ecosystem Health: Excellent
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-none shadow-sm">
            <CardHeader className="pb-2">
              <CardDescription>Average Vendor Score</CardDescription>
              <CardTitle className="text-4xl font-bold">88.4</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-1 text-green-600 text-sm font-bold">
                <ArrowUpRight className="h-4 w-4" />
                4.2% from last quarter
              </div>
              <Progress value={88.4} className="mt-4 h-2" />
            </CardContent>
          </Card>
          
          <Card className="border-none shadow-sm">
            <CardHeader className="pb-2">
              <CardDescription>Compliance Rate</CardDescription>
              <CardTitle className="text-4xl font-bold">96.2%</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-1 text-amber-600 text-sm font-bold">
                <ArrowDownRight className="h-4 w-4" />
                0.8% from last month
              </div>
              <Progress value={96.2} className="mt-4 h-2" />
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader className="pb-2">
              <CardDescription>Active Risk Alerts</CardDescription>
              <CardTitle className="text-4xl font-bold text-red-500">12</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-1 text-red-600 text-sm font-bold">
                <ShieldAlert className="h-4 w-4" />
                3 critical renewals pending
              </div>
              <div className="flex gap-1 mt-4">
                {[1, 2, 3, 4, 5, 6, 7].map((_, i) => (
                  <div key={i} className={cn("h-2 flex-1 rounded-full", i < 3 ? "bg-red-500" : "bg-muted")} />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Performance Breakdown</CardTitle>
              <CardDescription>Score by key performance indicator (KPI)</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full">
                <ChartContainer config={{ score: { label: "Score", color: "hsl(var(--primary))" } }}>
                  <BarChart data={performanceData}>
                    <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.3} />
                    <XAxis dataKey="category" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} domain={[0, 100]} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                      {performanceData.map((entry, index) => (
                        <Cell 
                          key={`cell-${index}`} 
                          fill={entry.score > 90 ? "hsl(var(--chart-1))" : entry.score > 80 ? "hsl(var(--chart-2))" : "hsl(var(--destructive))"} 
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ChartContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Efficiency Trend</CardTitle>
              <CardDescription>Monthly operational efficiency index</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full">
                <ChartContainer config={{ score: { label: "Efficiency", color: "hsl(var(--primary))" } }}>
                  <AreaChart data={trendData}>
                    <defs>
                      <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.3} />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} domain={[0, 100]} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Area type="monotone" dataKey="score" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorScore)" strokeWidth={3} />
                  </AreaChart>
                </ChartContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Top Performing Vendors</CardTitle>
            <CardDescription>Recognition for outstanding service quality</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {[
                { name: "TechNova Solutions", rating: 4.9, category: "IT Infrastructure", badge: "Preferred" },
                { name: "Pure Water Systems", rating: 4.8, category: "Facilities", badge: "Reliable" },
                { name: "Swift Logistics", rating: 4.7, category: "Logistics", badge: "Strategic" },
              ].map((v, i) => (
                <div key={i} className="flex items-center justify-between p-4 hover:bg-secondary/10">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center">
                      <Award className="h-6 w-6 text-accent-foreground" />
                    </div>
                    <div>
                      <p className="font-bold">{v.name}</p>
                      <p className="text-xs text-muted-foreground">{v.category}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Badge variant="secondary" className="font-normal">{v.badge}</Badge>
                    <div className="text-right">
                      <p className="text-lg font-bold text-primary">{v.rating}</p>
                      <p className="text-[10px] text-muted-foreground uppercase font-bold">Score</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}