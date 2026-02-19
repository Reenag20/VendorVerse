
import React from "react";
import DashboardShell from "@/components/layout/DashboardShell";
import { StatCards } from "@/components/dashboard/StatCards";
import { RecentVendors } from "@/components/dashboard/RecentVendors";
import { PerformanceChart } from "@/components/dashboard/PerformanceChart";
import { ExpiringContracts } from "@/components/dashboard/ExpiringContracts";

export default function Home() {
  return (
    <DashboardShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
          <p className="text-muted-foreground mt-1">Welcome back, Admin. Here's a summary of your vendor ecosystem.</p>
        </div>

        <StatCards />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <RecentVendors />
            <PerformanceChart />
          </div>
          <div className="space-y-6">
            <ExpiringContracts />
            <div className="bg-primary/5 rounded-2xl p-6 border border-primary/10">
              <h4 className="font-bold text-primary mb-2">Quick Tip</h4>
              <p className="text-sm text-primary/80 leading-relaxed">
                Regularly reviewing vendor compliance documents can reduce operational risk by up to 30%. Check the compliance tab for updates.
              </p>
              <button className="mt-4 text-xs font-bold text-primary hover:underline">Learn more about compliance</button>
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
