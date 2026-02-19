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
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem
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
  MapPin,
  Plus,
  X
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";

const INITIAL_VENDORS = [
  { id: "V-1001", name: "Apex Solutions", category: "Technology", location: "New York, USA", compliance: "Active", contact: "John Smith" },
  { id: "V-1002", name: "Swift Logistics", category: "Transportation", location: "London, UK", compliance: "Pending", contact: "Emma Watson" },
  { id: "V-1003", name: "Green Earth Paper", category: "Office Supplies", location: "Berlin, DE", compliance: "Active", contact: "Hans Müller" },
  { id: "V-1004", name: "Secure Systems", category: "Security", location: "Tokyo, JP", compliance: "Expired", contact: "Yuki Tanaka" },
  { id: "V-1005", name: "Prime Global Build", category: "Construction", location: "Dubai, UAE", compliance: "Active", contact: "Ahmed Ali" },
  { id: "V-1006", name: "Nordic Tech", category: "Software", location: "Oslo, NO", compliance: "Blacklisted", contact: "Ingrid Bakke" },
  { id: "V-1007", name: "Atlas Food Service", category: "Catering", location: "Sydney, AU", compliance: "Active", contact: "Mark Owen" },
  { id: "V-1008", name: "Blue Sky Energy", category: "Utilities", location: "Toronto, CA", compliance: "Active", contact: "Sarah Jones" },
  { id: "V-1009", name: "Pacific Marine", category: "Logistics", location: "Singapore, SG", compliance: "Pending", contact: "Chen Wei" },
  { id: "V-1010", name: "Mountain Peak Co", category: "Outdoor", location: "Denver, USA", compliance: "Active", contact: "David Miller" },
  { id: "V-1011", name: "Quantum Leap AI", category: "Technology", location: "San Francisco, USA", compliance: "Active", contact: "Sarah Chen" },
  { id: "V-1012", name: "EuroFreight Ltd", category: "Transportation", location: "Paris, FR", compliance: "Active", contact: "Jean Dupont" },
  { id: "V-1013", name: "Solaris Power", category: "Utilities", location: "Madrid, ES", compliance: "Pending", contact: "Elena Garcia" },
  { id: "V-1014", name: "CyberGuard Inc", category: "Security", location: "Tel Aviv, IL", compliance: "Active", contact: "Avi Cohen" },
  { id: "V-1015", name: "Builders Choice", category: "Construction", location: "Melbourne, AU", compliance: "Expired", contact: "Bruce Wayne" },
  { id: "V-1016", name: "SoftWorks Pro", category: "Software", location: "Seattle, USA", compliance: "Active", contact: "Bill Gates" },
  { id: "V-1017", name: "Global Grain", category: "Catering", location: "Chicago, USA", compliance: "Active", contact: "Michael Jordan" },
  { id: "V-1018", name: "Oceanic Shipping", category: "Logistics", location: "Hamburg, DE", compliance: "Pending", contact: "Klaus Schmidt" },
  { id: "V-1019", name: "Vista Media", category: "Technology", location: "Mumbai, IN", compliance: "Active", contact: "Raj Patel" },
  { id: "V-1020", name: "Summit Supplies", category: "Office Supplies", location: "Vancouver, CA", compliance: "Active", contact: "Justin Trudeau" },
];

const ITEMS_PER_PAGE = 5;

const CATEGORIES = ["Technology", "Transportation", "Office Supplies", "Security", "Construction", "Software", "Utilities", "Logistics", "Catering"];
const COMPLIANCE_STATUSES = ["Active", "Pending", "Expired", "Blacklisted"];

export default function VendorsPage() {
  const [vendors, setVendors] = useState(INITIAL_VENDORS);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  
  // Filters
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [complianceFilter, setComplianceFilter] = useState<string>("All");

  // Filter vendors based on search and selected filters
  const filteredVendors = useMemo(() => {
    return vendors.filter(v => {
      const matchesSearch = v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            v.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            v.contact.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = categoryFilter === "All" || v.category === categoryFilter;
      const matchesCompliance = complianceFilter === "All" || v.compliance === complianceFilter;
      
      return matchesSearch && matchesCategory && matchesCompliance;
    });
  }, [vendors, searchQuery, categoryFilter, complianceFilter]);

  // Pagination logic
  const totalPages = Math.ceil(filteredVendors.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedVendors = filteredVendors.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handleRegisterVendor = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const newVendor = {
      id: `V-${1000 + vendors.length + 1}`,
      name: formData.get("name") as string,
      category: formData.get("category") as string,
      location: formData.get("location") as string,
      compliance: "Pending",
      contact: formData.get("contact") as string,
    };

    setVendors([newVendor, ...vendors]);
    setIsRegisterOpen(false);
    setCurrentPage(1);
    toast({
      title: "Vendor Registered",
      description: `${newVendor.name} has been added to the database.`,
    });
  };

  const handleExportCSV = () => {
    const headers = ["ID", "Name", "Category", "Location", "Compliance", "Contact"];
    const rows = filteredVendors.map(v => [
      v.id,
      v.name,
      v.category,
      v.location,
      v.compliance,
      v.contact
    ]);
    
    const csvContent = [
      headers.join(","),
      ...rows.map(row => row.join(","))
    ].join("\n");
    
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `vendor_export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast({
      title: "Export Successful",
      description: `CSV file with ${filteredVendors.length} records has been generated.`,
    });
  };

  const clearFilters = () => {
    setCategoryFilter("All");
    setComplianceFilter("All");
    setSearchQuery("");
    setCurrentPage(1);
  };

  const hasActiveFilters = categoryFilter !== "All" || complianceFilter !== "All" || searchQuery !== "";

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Vendor Database</h1>
            <p className="text-muted-foreground mt-1">Manage and track your global vendor network.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              className="gap-2 border-border/50"
              onClick={handleExportCSV}
            >
              <Download className="h-4 w-4" />
              <span>Export CSV</span>
            </Button>
            
            <Dialog open={isRegisterOpen} onOpenChange={setIsRegisterOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2 bg-primary hover:bg-primary/90">
                  <Plus className="h-4 w-4" />
                  <span>Register New Vendor</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <form onSubmit={handleRegisterVendor}>
                  <DialogHeader>
                    <DialogTitle>Register New Vendor</DialogTitle>
                    <DialogDescription>
                      Enter the details of the new vendor to add them to the system.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="name" className="text-right text-xs">Name</Label>
                      <Input id="name" name="name" placeholder="Acme Corp" className="col-span-3 h-9" required />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="category" className="text-right text-xs">Category</Label>
                      <Select name="category" required>
                        <SelectTrigger className="col-span-3 h-9">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {CATEGORIES.map(cat => (
                            <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="location" className="text-right text-xs">Region</Label>
                      <Input id="location" name="location" placeholder="City, Country" className="col-span-3 h-9" required />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="contact" className="text-right text-xs">Contact</Label>
                      <Input id="contact" name="contact" placeholder="Main contact name" className="col-span-3 h-9" required />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="submit" className="w-full">Register Vendor</Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="bg-card rounded-2xl shadow-sm border border-border/40 overflow-hidden">
          <div className="p-4 border-b border-border/40 flex flex-col sm:flex-row items-center justify-between gap-4 bg-muted/20">
            <div className="relative w-full sm:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search vendors..." 
                className="pl-10 h-10 border-border/50 bg-background" 
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
              />
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className={cn("h-10 gap-2 border-border/50", (categoryFilter !== "All" || complianceFilter !== "All") && "bg-primary/10 border-primary/50 text-primary")}>
                    <Filter className="h-4 w-4" />
                    <span>Filters</span>
                    {(categoryFilter !== "All" || complianceFilter !== "All") && <Badge variant="secondary" className="ml-1 h-5 px-1.5 bg-primary/20 text-primary border-none">Active</Badge>}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>Filter by Category</DropdownMenuLabel>
                  <DropdownMenuRadioGroup value={categoryFilter} onValueChange={(val) => { setCategoryFilter(val); setCurrentPage(1); }}>
                    <DropdownMenuRadioItem value="All">All Categories</DropdownMenuRadioItem>
                    {CATEGORIES.map(cat => (
                      <DropdownMenuRadioItem key={cat} value={cat}>{cat}</DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuLabel>Filter by Compliance</DropdownMenuLabel>
                  <DropdownMenuRadioGroup value={complianceFilter} onValueChange={(val) => { setComplianceFilter(val); setCurrentPage(1); }}>
                    <DropdownMenuRadioItem value="All">All Statuses</DropdownMenuRadioItem>
                    {COMPLIANCE_STATUSES.map(status => (
                      <DropdownMenuRadioItem key={status} value={status}>{status}</DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                  {hasActiveFilters && (
                    <>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={clearFilters} className="text-destructive gap-2">
                        <X className="h-4 w-4" /> Clear All Filters
                      </DropdownMenuItem>
                    </>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
              
              <div className="h-8 w-px bg-border/50 mx-1 hidden sm:block"></div>
              <p className="text-xs text-muted-foreground whitespace-nowrap">
                Showing {filteredVendors.length > 0 ? startIndex + 1 : 0} to {Math.min(startIndex + ITEMS_PER_PAGE, filteredVendors.length)} of {filteredVendors.length} vendors
              </p>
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
              {paginatedVendors.length > 0 ? (
                paginatedVendors.map((vendor) => (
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
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
                    No vendors found matching your criteria.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
          
          <div className="p-4 border-t border-border/40 flex items-center justify-between">
            <Button 
              variant="ghost" 
              size="sm" 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => prev - 1)}
            >
              Previous
            </Button>
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <Button 
                  key={p} 
                  variant={p === currentPage ? "default" : "ghost"} 
                  size="sm" 
                  className="h-8 w-8 p-0"
                  onClick={() => setCurrentPage(p)}
                >
                  {p}
                </Button>
              ))}
            </div>
            <Button 
              variant="ghost" 
              size="sm"
              disabled={currentPage === totalPages || totalPages === 0}
              onClick={() => setCurrentPage(prev => prev + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}