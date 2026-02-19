"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const contracts = [
  {
    vendor: "TechNova Solutions",
    type: "IT Maintenance",
    expiry: "In 5 days",
    critical: true
  },
  {
    vendor: "Swift Logistics Co.",
    type: "Shipping Service",
    expiry: "In 12 days",
    critical: false
  },
  {
    vendor: "Global Prime Build",
    type: "Facility Lease",
    expiry: "In 28 days",
    critical: false
  }
];

export function ExpiringContracts() {
  return (
    <Card className="border-none shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between border-b border-border/50 px-6 py-4">
        <CardTitle className="text-lg font-semibold">Action Required</CardTitle>
        <Badge variant="outline" className="text-red-500 border-red-200 bg-red-50">3 Alerts</Badge>
      </CardHeader>
      <CardContent className="p-4">
        <div className="space-y-4">
          {contracts.map((contract, i) => (
            <div key={i} className="flex items-start gap-4 p-3 rounded-xl border border-border/50 hover:bg-secondary/20 transition-colors">
              <div className={cn(
                "h-10 w-10 rounded-lg flex items-center justify-center shrink-0",
                contract.critical ? "bg-red-100" : "bg-blue-100"
              )}>
                {contract.critical ? (
                  <AlertCircle className="h-5 w-5 text-red-600" />
                ) : (
                  <Calendar className="h-5 w-5 text-blue-600" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">{contract.vendor}</p>
                <p className="text-xs text-muted-foreground">{contract.type}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className={cn(
                    "text-[10px] font-bold uppercase",
                    contract.critical ? "text-red-600" : "text-muted-foreground"
                  )}>
                    Expires: {contract.expiry}
                  </span>
                </div>
              </div>
              <Button size="sm" variant="outline" className="h-8 text-xs">Renew</Button>
            </div>
          ))}
          <Button className="w-full mt-2 h-9 text-xs variant-ghost bg-secondary/50 text-secondary-foreground">
            View All Documentation
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}