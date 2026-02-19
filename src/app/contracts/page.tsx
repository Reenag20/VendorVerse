"use client";

import React, { useState, useMemo } from "react";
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
import { 
  Download, 
  Plus, 
  MoreVertical, 
  Eye, 
  FileEdit, 
  Clock,
  Search,
  FilePlus
} from "lucide-react";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";

const INITIAL_CONTRACTS = [
  { id: "C-4412", vendor: "TechNova Solutions", title: "Managed Services Agreement", status: "Active", expiry: "2025-03-12", value: "$45,000" },
  { id: "C-4415", vendor: "Swift Logistics", title: "Master Service Agreement", status: "Expiring", expiry: "2024-04-01", value: "$12,500" },
  { id: "C-4418", vendor: "Pure Water Systems", title: "Maintenance Contract", status: "Draft", expiry: "2024-12-31", value: "$3,200" },
  { id: "C-4420", vendor: "Global Prime Build", title: "Facility Lease", status: "Active", expiry: "2026-06-30", value: "$120,000" },
  { id: "C-4422", vendor: "Apex Solutions", title: "Software Licensing", status: "Terminated", expiry: "2023-12-31", value: "$8,000" },
];

export default function ContractsPage() {
  const [contracts, setContracts] = useState(INITIAL_CONTRACTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const filteredContracts = useMemo(() => {
    return contracts.filter(c => 
      c.vendor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.id.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [contracts, searchQuery]);

  const handleExportCSV = () => {
    const headers = ["Contract ID", "Vendor", "Title", "Status", "Value", "Expiry"];
    const rows = filteredContracts.map(c => [c.id, c.vendor, c.title, c.status, c.value, c.expiry]);
    const csvContent = [headers.join(","), ...rows.map(row => row.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `contracts_registry_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast({
      title: "Export Successful",
      description: `CSV generated for ${filteredContracts.length} contracts.`,
    });
  };

  const handleCreateContract = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const newContract = {
      id: `C-${4422 + contracts.length + 1}`,
      vendor: formData.get("vendor") as string,
      title: formData.get("title") as string,
      status: "Draft",
      value: `$${formData.get("value")}`,
      expiry: formData.get("expiry") as string,
    };

    setContracts([newContract, ...contracts]);
    setIsCreateOpen(false);
    toast({
      title: "Contract Created",
      description: `Draft for ${newContract.title} has been added.`,
    });
  };

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Contracts Registry</h1>
            <p className="text-muted-foreground mt-1">Lifecycle management for all active and pending agreements.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="gap-2 border-border/50" onClick={handleExportCSV}>
              <Download className="h-4 w-4" />
              <span>Export</span>
            </Button>
            
            <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2 bg-primary">
                  <Plus className="h-4 w-4" />
                  <span>Create Contract</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <form onSubmit={handleCreateContract}>
                  <DialogHeader>
                    <DialogTitle>Create New Contract</DialogTitle>
                    <DialogDescription>Initialize a new agreement record in the registry.</DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="vendor" className="text-right text-xs">Vendor</Label>
                      <Input id="vendor" name="vendor" placeholder="Company Name" className="col-span-3 h-9" required />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="title" className="text-right text-xs">Title</Label>
                      <Input id="title" name="title" placeholder="Agreement Title" className="col-span-3 h-9" required />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="value" className="text-right text-xs">Value ($)</Label>
                      <Input id="value" name="value" type="number" placeholder="5000" className="col-span-3 h-9" required />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="expiry" className="text-right text-xs">Expiry</Label>
                      <Input id="expiry" name="expiry" type="date" className="col-span-3 h-9" required />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="submit" className="w-full">Create Draft</Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="bg-card rounded-2xl shadow-sm border border-border/40 overflow-hidden">
          <div className="p-4 border-b border-border/40 bg-muted/20">
            <div className="relative max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search contracts..." 
                className="pl-10 h-10 border-border/50 bg-background"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          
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
              {filteredContracts.length > 0 ? (
                filteredContracts.map((contract) => (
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
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
                    No contracts found matching your search.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </DashboardShell>
  );
}
