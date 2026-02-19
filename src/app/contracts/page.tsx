"use client";

import React from "react";
import { cn } from "@/lib/utils";
import DashboardShell from "@/components/layout/DashboardShell";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Plus, MoreVertical, Eye, FileEdit, Clock } from "lucide-react";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";

const contracts = [
  { id: "C-4412", vendor: "TechNova Solutions", title: "Managed Services Agreement", status: "Active", expiry: "2025-03-12", value: "$45,000" },
  { id: "C-4415", vendor: "Swift Logistics", title: "Master Service Agreement", status: "Expiring", expiry: "2024-04-01", value: "$12,500" },
  { id: "C-4418", vendor: "Pure Water Systems", title: "Maintenance Contract", status: "Draft", expiry: "2024-12-31", value: "$3,200" },
  { id: "C-4420", vendor: "Global Prime Build", title: "Facility Lease", status: "Active", expiry: "2026-06-30", value: "$120,000" },
  { id: "C-4422", vendor: "Apex Solutions", title: "Software Licensing", status: "Terminated", expiry: "2023-12-31", value: "$8,000" },
];

export default function ContractsPage() {
  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Contracts Registry</h1>
            <p className="text-muted-foreground mt-1">Lifecycle management for all active and pending agreements.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="gap-2 border-border/50">
              <Download className="h-4 w-4" />
              <span>Export</span>
            </Button>
            <Button className="gap-2 bg-primary">
              <Plus className="h-4 w-4" />
              <span>Create Contract</span>
            </Button>
          </div>
        </div>

        <div className="bg-card rounded-2xl shadow-sm border border-border/40 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-secondary/10 hover:bg-transparent">
                <TableHead className="w-[120px]">Contract ID</TableHead>
                <TableHead>Vendor</TableHead>
                <TableHead>Agreement Title</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Value</TableHead>
                <TableHead>Expiry Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {contracts.map((contract) => (
                <TableRow key={contract.id} className="group transition-colors">
                  <TableCell className="font-mono text-xs text-muted-foreground">{contract.id}</TableCell>
                  <TableCell className="font-semibold">{contract.vendor}</TableCell>
                  <TableCell className="text-sm">{contract.title}</TableCell>
                  <TableCell>
                    <Badge 
                      variant="outline"
                      className={cn(
                        "font-normal",
                        contract.status === "Active" && "bg-green-50 text-green-700 border-green-200",
                        contract.status === "Expiring" && "bg-amber-50 text-amber-700 border-amber-200",
                        contract.status === "Draft" && "bg-blue-50 text-blue-700 border-blue-200",
                        contract.status === "Terminated" && "bg-red-50 text-red-700 border-red-200"
                      )}
                    >
                      {contract.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm font-medium">{contract.value}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {contract.expiry}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Manage Agreement</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="gap-2">
                          <Eye className="h-4 w-4" /> View PDF
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2">
                          <FileEdit className="h-4 w-4" /> Edit Terms
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="gap-2 text-destructive">
                          Terminate
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </DashboardShell>
  );
}
