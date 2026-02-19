"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Users, CheckCircle, Clock, FileWarning, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

const stats = [
  {
    label: "Total Vendors",
    value: "1,248",
    change: "+12%",
    trend: "up",
    icon: Users,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    href: "/vendors"
  },
  {
    label: "Active Vendors",
    value: "842",
    change: "+5%",
    trend: "up",
    icon: CheckCircle,
    color: "text-green-500",
    bg: "bg-green-500/10",
    href: "/vendors?compliance=Active"
  },
  {
    label: "Pending Approvals",
    value: "32",
    change: "-2%",
    trend: "down",
    icon: Clock,
    color: "text-amber-500",
    bg: "bg-amber-500/10",
    href: "/vendors?compliance=Pending"
  },
  {
    label: "Expiring Soon",
    value: "14",
    change: "+8%",
    trend: "up",
    icon: FileWarning,
    color: "text-red-500",
    bg: "bg-red-500/10",
    href: "/contracts"
  }
];

export function StatCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, i) => (
        <Link key={i} href={stat.href} className="block">
          <Card className="border-none shadow-sm overflow-hidden group hover:shadow-md transition-all duration-300 hover:-translate-y-1 cursor-pointer">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className={cn("p-2 rounded-xl transition-colors duration-300", stat.bg)}>
                  <stat.icon className={cn("h-6 w-6", stat.color)} />
                </div>
                <div className={cn(
                  "flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full",
                  stat.trend === "up" ? "text-green-600 bg-green-50" : "text-red-600 bg-red-50"
                )}>
                  {stat.trend === "up" ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                  {stat.change}
                </div>
              </div>
              <div className="mt-4">
                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                <h3 className="text-2xl font-bold mt-1 tracking-tight">{stat.value}</h3>
              </div>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}
