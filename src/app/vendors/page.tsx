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
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Filter, 
  Download, 
  MoreVertical, 
  Eye, 
  Edit, 
  Trash2, 
  ShieldCheck,
  MapPin
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const vendors = [
  { id: "V-1001", name: "Apex Solutions", category: "Technology", location: "New York, USA", compliance: "Active", contact: "John Smith" },
  { id: "V-1002", name: "Swift Logistics", category: "Transportation", location: "London, UK", compliance: "Pending", contact: "Emma Watson" },
  { id: "V-1003", name: "Green Earth Paper", category: "Office Supplies", location: "Berlin, DE", compliance: "Active", contact: "Hans Müller" },
  { id: "V-1004", name: "Secure Systems", category: "Security", location: "Tokyo, JP", compliance: "Expired", contact: "Yuki Tanaka" },
  { id: "V-1005", name: "Prime Global Build", category: "Construction", location: "Dubai, UAE", compliance: "Active", contact: "Ahmed Ali" },
  { id: "V-1006", name: "Nordic Tech", category: "Software", location: "Oslo, NO", compliance: "Blacklisted", contact: "Ingrid Bakke" },
  { id: "V-1007", name: "Atlas Food Service", category: "Catering", location: "Sydney, AU", compliance: "Active", contact: "Mark Owen" },
];

export default function VendorsPage() {
  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Vendor Database</h1>
            <p className="text-muted-foreground mt-1">Manage and track your global vendor network.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="gap-2 border-border/50">
              <Download className="h-4 w-4" />
              <span>Export CSV</span>
            </Button>
            <Button className="gap-2 bg-primary hover:bg-primary/90">
              <span>Register New Vendor</span>
            </Button>
          </div>
        </div>

        <div className="bg-card rounded-2xl shadow-sm border border-border/40 overflow-hidden">
          <div className="p-4 border-b border-border/40 flex flex-col sm:flex-row items-center justify-between gap-4 bg-muted/20">
            <div className="relative w-full sm:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search vendors..." className="pl-10 h-10 border-border/50 bg-background" />
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Button variant="outline" size="sm" className="h-10 gap-2 border-border/50">
                <Filter className="h-4 w-4" />
                <span>Filters</span>
              </Button>
              <div className="h-8 w-px bg-border/50 mx-1 hidden sm:block"></div>
              <p className="text-xs text-muted-foreground whitespace-nowrap">Showing 7 of 1248 vendors</p>
            </div>
          </div>

          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent bg-secondary/10">
                <TableHead className="w-[80px]">ID</TableHead>
                <TableHead>Vendor Info</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Region</TableHead>
                <TableHead>Compliance</TableHead>
                <TableHead>Main Contact</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {vendors.map((vendor) => (
                <TableRow key={vendor.id} className="group transition-colors">
                  <TableCell className="font-mono text-xs">{vendor.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9 border border-border/50">
                        <AvatarImage src={`https://picsum.photos/seed/${vendor.name}/100/100`} />
                        <AvatarFallback>{vendor.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="font-semibold text-sm group-hover:text-primary transition-colors">{vendor.name}</span>
                        <span className="text-xs text-muted-foreground">reg_2024_{vendor.id.toLowerCase()}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="font-normal bg-secondary/30">{vendor.category}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      {vendor.location}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      className={cn(
                        "font-normal",
                        vendor.compliance === "Active" && "bg-green-100 text-green-700 hover:bg-green-200",
                        vendor.compliance === "Pending" && "bg-amber-100 text-amber-700 hover:bg-amber-200",
                        vendor.compliance === "Expired" && "bg-red-100 text-red-700 hover:bg-red-200",
                        vendor.compliance === "Blacklisted" && "bg-slate-800 text-slate-100 hover:bg-slate-900"
                      )}
                    >
                      {vendor.compliance}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm font-medium">{vendor.contact}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuLabel>Vendor Actions</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="gap-2">
                          <Eye className="h-4 w-4" /> View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2">
                          <Edit className="h-4 w-4" /> Edit Profile
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2">
                          <ShieldCheck className="h-4 w-4" /> Compliance Check
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="gap-2 text-destructive">
                          <Trash2 className="h-4 w-4" /> Archive Vendor
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          
          <div className="p-4 border-t border-border/40 flex items-center justify-between">
            <Button variant="ghost" size="sm" disabled>Previous</Button>
            <div className="flex items-center gap-1">
              {[1, 2, 3, "...", 12].map((p, i) => (
                <Button 
                  key={i} 
                  variant={p === 1 ? "default" : "ghost"} 
                  size="sm" 
                  className="h-8 w-8 p-0"
                >
                  {p}
                </Button>
              ))}
            </div>
            <Button variant="ghost" size="sm">Next</Button>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}