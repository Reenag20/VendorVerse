"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MoreHorizontal, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const recentVendors = [
  {
    id: "V-1029",
    name: "TechNova Solutions",
    category: "IT Services",
    status: "Approved",
    score: 4.8,
    onboardingDate: "2024-03-12"
  },
  {
    id: "V-1030",
    name: "Swift Logistics Co.",
    category: "Logistics",
    status: "Pending",
    score: 0.0,
    onboardingDate: "2024-03-15"
  },
  {
    id: "V-1031",
    name: "Global Prime Build",
    category: "Construction",
    status: "Approved",
    score: 4.2,
    onboardingDate: "2024-03-10"
  },
  {
    id: "V-1032",
    name: "Creative Pulse Agency",
    category: "Marketing",
    status: "Rejected",
    score: 2.1,
    onboardingDate: "2024-03-08"
  },
  {
    id: "V-1033",
    name: "Pure Water Systems",
    category: "Facility Management",
    status: "Approved",
    score: 4.9,
    onboardingDate: "2024-03-05"
  }
];

export function RecentVendors() {
  return (
    <Card className="border-none shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between border-b border-border/50 px-6 py-4">
        <CardTitle className="text-lg font-semibold">Recent Vendor Activity</CardTitle>
        <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">View All</Button>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-[100px] font-semibold">Vendor ID</TableHead>
              <TableHead className="font-semibold">Company Name</TableHead>
              <TableHead className="font-semibold">Category</TableHead>
              <TableHead className="font-semibold">Status</TableHead>
              <TableHead className="font-semibold">Rating</TableHead>
              <TableHead className="text-right font-semibold">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentVendors.map((vendor) => (
              <TableRow key={vendor.id} className="group cursor-pointer">
                <TableCell className="font-mono text-xs text-muted-foreground">{vendor.id}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={`https://picsum.photos/seed/${vendor.name}/100/100`} />
                      <AvatarFallback>{vendor.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{vendor.name}</span>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">{vendor.category}</TableCell>
                <TableCell>
                  <Badge 
                    variant={vendor.status === "Approved" ? "default" : vendor.status === "Pending" ? "secondary" : "destructive"}
                    className={cn(
                      "font-normal",
                      vendor.status === "Approved" && "bg-green-500 hover:bg-green-600 text-white",
                      vendor.status === "Pending" && "bg-amber-100 text-amber-700 hover:bg-amber-200"
                    )}
                  >
                    {vendor.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <Star className={cn("h-4 w-4", vendor.score > 0 ? "text-amber-400 fill-amber-400" : "text-muted")} />
                    <span className="text-sm font-medium">{vendor.score > 0 ? vendor.score : "N/A"}</span>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
