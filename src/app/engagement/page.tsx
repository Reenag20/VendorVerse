"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import DashboardShell from "@/components/layout/DashboardShell";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { 
  MessageSquare, 
  Send, 
  Search, 
  Plus, 
  Clock, 
  FileCheck, 
  ArrowUpRight,
  MoreHorizontal
} from "lucide-react";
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
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";

const INITIAL_INTERACTIONS = [
  {
    id: "T-8821",
    subject: "RFQ Submission for IT Infrastructure Upgrade",
    vendor: "TechNova Solutions",
    status: "Open",
    priority: "High",
    lastMessage: "Looking forward to your technical specifications.",
    timestamp: "2 hours ago"
  },
  {
    id: "T-8819",
    subject: "Contract Renewal Discussion - Q3 2024",
    vendor: "Swift Logistics",
    status: "Resolved",
    priority: "Medium",
    lastMessage: "Renewal documents have been signed and uploaded.",
    timestamp: "1 day ago"
  },
  {
    id: "T-8815",
    subject: "Compliance Document Clarification",
    vendor: "Global Prime Build",
    status: "Awaiting Reply",
    priority: "Urgent",
    lastMessage: "Missing PAN details for local registration.",
    timestamp: "3 days ago"
  }
];

export default function EngagementPage() {
  const [interactions, setInteractions] = useState(INITIAL_INTERACTIONS);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredInteractions = interactions.filter(item => 
    item.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.vendor.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateInteraction = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const newInteraction = {
      id: `T-${8821 + interactions.length + 1}`,
      subject: formData.get("subject") as string,
      vendor: formData.get("vendor") as string,
      status: "Open",
      priority: formData.get("priority") as string,
      lastMessage: formData.get("message") as string,
      timestamp: "Just now"
    };

    setInteractions([newInteraction, ...interactions]);
    setIsCreateOpen(false);
    toast({
      title: "Thread Created",
      description: `New interaction with ${newInteraction.vendor} has been initialized.`,
    });
  };

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Engagement & Comms</h1>
            <p className="text-muted-foreground mt-1">Structured interaction tracking and RFQ management.</p>
          </div>
          
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2 bg-primary">
                <Plus className="h-4 w-4" />
                <span>Create New Interaction</span>
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <form onSubmit={handleCreateInteraction}>
                <DialogHeader>
                  <DialogTitle>New Interaction Thread</DialogTitle>
                  <DialogDescription>Start a new communication thread with a vendor.</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="vendor">Vendor Name</Label>
                    <Input id="vendor" name="vendor" placeholder="e.g. TechNova Solutions" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input id="subject" name="subject" placeholder="e.g. Quality Issue Report" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="priority">Priority Level</Label>
                    <Select name="priority" defaultValue="Medium">
                      <SelectTrigger>
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Low">Low</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="High">High</SelectItem>
                        <SelectItem value="Urgent">Urgent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Initial Message</Label>
                    <Textarea id="message" name="message" placeholder="Describe the reason for this interaction..." required className="min-h-[100px]" />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit" className="w-full">Create Thread</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <Tabs defaultValue="tickets" className="w-full">
          <TabsList className="grid w-full max-w-[400px] grid-cols-2 h-12 mb-6">
            <TabsTrigger value="tickets" className="data-[state=active]:bg-background">Tickets & Threads</TabsTrigger>
            <TabsTrigger value="rfqs" className="data-[state=active]:bg-background">RFQs</TabsTrigger>
          </TabsList>
          
          <TabsContent value="tickets" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <Card className="lg:col-span-4 border-none shadow-sm h-[calc(100vh-280px)] overflow-hidden flex flex-col">
                <CardHeader className="p-4 border-b">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                      placeholder="Search threads..." 
                      className="pl-9 h-9 border-border/50" 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </CardHeader>
                <CardContent className="p-0 flex-1 overflow-y-auto">
                  <div className="divide-y divide-border/30">
                    {filteredInteractions.map((item) => (
                      <div key={item.id} className="p-4 hover:bg-secondary/10 cursor-pointer transition-colors group">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] font-bold text-primary font-mono">{item.id}</span>
                          <span className="text-[10px] text-muted-foreground">{item.timestamp}</span>
                        </div>
                        <h4 className="text-sm font-semibold truncate group-hover:text-primary transition-colors">{item.subject}</h4>
                        <p className="text-xs text-muted-foreground truncate mt-1">{item.vendor}</p>
                        <div className="flex items-center gap-2 mt-3">
                          <Badge variant="outline" className="text-[10px] h-5 font-normal px-2">
                            {item.status}
                          </Badge>
                          <Badge 
                            variant="secondary" 
                            className={cn(
                              "text-[10px] h-5 font-normal px-2",
                              item.priority === "Urgent" && "bg-red-50 text-red-600",
                              item.priority === "High" && "bg-amber-50 text-amber-600"
                            )}
                          >
                            {item.priority}
                          </Badge>
                        </div>
                      </div>
                    ))}
                    {filteredInteractions.length === 0 && (
                      <div className="p-8 text-center text-muted-foreground text-sm">
                        No threads found.
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card className="lg:col-span-8 border-none shadow-sm h-[calc(100vh-280px)] flex flex-col overflow-hidden">
                <CardHeader className="p-6 border-b flex flex-row items-center justify-between bg-muted/10">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-10 w-10 border border-border/50">
                      <AvatarImage src="https://picsum.photos/seed/technova/100/100" />
                      <AvatarFallback>TN</AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg">TechNova Solutions</CardTitle>
                      <CardDescription>Subject: RFQ Submission for IT Infrastructure Upgrade</CardDescription>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="icon" className="h-9 w-9">
                      <FileCheck className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" className="h-9 w-9">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 overflow-y-auto p-6 space-y-6 bg-secondary/5">
                  <div className="flex justify-center">
                    <span className="text-[10px] font-bold text-muted-foreground bg-muted px-2 py-1 rounded-full uppercase tracking-widest">March 12, 2024</span>
                  </div>
                  
                  <div className="flex gap-4 items-start max-w-[80%]">
                    <Avatar className="h-8 w-8 shrink-0">
                      <AvatarFallback>AV</AvatarFallback>
                    </Avatar>
                    <div className="bg-card p-4 rounded-2xl rounded-tl-none border shadow-sm">
                      <p className="text-sm leading-relaxed">
                        Hello TechNova Team, we've reviewed your initial proposal. Can you please provide a more detailed breakdown of the licensing costs for the server software?
                      </p>
                      <span className="text-[10px] text-muted-foreground mt-2 block">10:42 AM</span>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start justify-end">
                    <div className="bg-primary text-primary-foreground p-4 rounded-2xl rounded-tr-none shadow-sm max-w-[80%]">
                      <p className="text-sm leading-relaxed">
                        Understood. We are currently recalculating the volume discounts for the Enterprise licenses. We will have the updated RFQ submission ready by EOD today.
                      </p>
                      <span className="text-[10px] text-primary-foreground/70 mt-2 block text-right">11:15 AM</span>
                    </div>
                    <Avatar className="h-8 w-8 shrink-0">
                      <AvatarImage src="https://picsum.photos/seed/technova/100/100" />
                      <AvatarFallback>TN</AvatarFallback>
                    </Avatar>
                  </div>

                  <div className="flex gap-4 items-start max-w-[80%]">
                    <Avatar className="h-8 w-8 shrink-0">
                      <AvatarFallback>AV</AvatarFallback>
                    </Avatar>
                    <div className="bg-card p-4 rounded-2xl rounded-tl-none border shadow-sm">
                      <p className="text-sm leading-relaxed">
                        Looking forward to your technical specifications.
                      </p>
                      <span className="text-[10px] text-muted-foreground mt-2 block">11:45 AM</span>
                    </div>
                  </div>
                </CardContent>
                <div className="p-4 bg-card border-t mt-auto">
                  <div className="flex items-center gap-2">
                    <Input placeholder="Type your response..." className="flex-1 h-11 border-border/50 bg-secondary/10" />
                    <Button size="icon" className="h-11 w-11 rounded-full">
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>
          
          <TabsContent value="rfqs">
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="h-20 w-20 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <ArrowUpRight className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold">RFQ Management</h3>
              <p className="text-muted-foreground max-w-sm mt-2">
                Create Requests for Quotation and track vendor responses in real-time.
              </p>
              <Button className="mt-6" onClick={() => toast({ title: "Coming Soon", description: "RFQ creation module is currently being finalized." })}>
                Create New RFQ
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardShell>
  );
}
