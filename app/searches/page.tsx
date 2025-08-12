"use client";
import Link from "next/link";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { mockSearches } from "@/lib/mock-data";
import { useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { mockApplicants } from "@/lib/mock-data";
import { useToast } from "@/components/ui/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { FileSearch, Clock, FileText, CheckCircle, AlertCircle, User, Search } from "lucide-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { MoreVertical } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem
} from "@/components/ui/dropdown-menu";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

// Mock product list with details and costs
const PRODUCTS = [
  { name: "County Criminal Search", code: "county-crim", cost: 45, details: "County-level criminal record search. Turnaround: 1-3 days." },
  { name: "National Criminal Database", code: "nat-crim", cost: 30, details: "Nationwide database search for criminal records. Turnaround: Instant." },
  { name: "Employment Verification", code: "emp-verify", cost: 25, details: "Verification of past employment. Turnaround: 1-2 days." },
  { name: "Education Verification", code: "edu-verify", cost: 20, details: "Verification of education credentials. Turnaround: 1-2 days." },
  { name: "Reference Check", code: "ref-check", cost: 18, details: "Reference interviews with provided contacts. Turnaround: 1-2 days." },
  { name: "5-Panel Drug Test", code: "drug-5", cost: 40, details: "Lab-based 5-panel drug screening. Turnaround: 1-2 days." },
  { name: "10-Panel Drug Test", code: "drug-10", cost: 60, details: "Lab-based 10-panel drug screening. Turnaround: 1-2 days." },
  { name: "Motor Vehicle Report", code: "mvr", cost: 22, details: "Driving record from state DMV. Turnaround: Instant." },
];

function getProduct(code: string) {
  return PRODUCTS.find((p) => p.code === code) || { name: code, code, cost: 0, details: "" };
}

// Mock researchers
const RESEARCHERS = [
  { name: "Alex Johnson", email: "alex.johnson@rsi.com" },
  { name: "Maria Lee", email: "maria.lee@rsi.com" },
  { name: "Automated", email: "noreply@rsi.com" },
];

// Assign random product, researcher, and fees to each search
function enrichSearches(searches: any[]) {
  return searches.map((s: any, idx: number) => {
    const product = PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)];
    const researcher = RESEARCHERS[Math.floor(Math.random() * RESEARCHERS.length)];
    const baseCost = product.cost;
    // Random fees for demo
    const courtFee = Math.random() > 0.7 ? 15 + Math.floor(Math.random() * 20) : 0;
    const total = baseCost + courtFee;
    return {
      ...s,
      productCode: product.code,
      productName: product.name,
      productDetails: product.details,
      baseCost,
      courtFee,
      total,
      researcher,
    };
  });
}

// Mock audit trail data for searches
const getSearchAuditTrail = () => {
  const baseDate = new Date();
  return [
    {
      id: 1,
      date: new Date(baseDate.getTime() - 2 * 60 * 60 * 1000), // 2 hours ago
      action: "Search completed",
      description: "Criminal background check for John Smith completed",
      searchId: "100001",
      type: "complete",
      icon: <CheckCircle className="h-4 w-4 text-green-500" />
    },
    {
      id: 2,
      date: new Date(baseDate.getTime() - 4 * 60 * 60 * 1000), // 4 hours ago
      action: "Search ordered",
      description: "Employment verification ordered for Jane Doe",
      searchId: "100002",
      type: "order",
      icon: <FileText className="h-4 w-4 text-blue-500" />
    },
    {
      id: 3,
      date: new Date(baseDate.getTime() - 6 * 60 * 60 * 1000), // 6 hours ago
      action: "Status updated",
      description: "Education verification for Alice Johnson in progress",
      searchId: "100003",
      type: "status",
      icon: <Clock className="h-4 w-4 text-amber-500" />
    },
    {
      id: 4,
      date: new Date(baseDate.getTime() - 8 * 60 * 60 * 1000), // 8 hours ago
      action: "Search ordered",
      description: "Reference check ordered for Bob Wilson",
      searchId: "100004",
      type: "order",
      icon: <FileText className="h-4 w-4 text-blue-500" />
    }
  ].sort((a, b) => b.date.getTime() - a.date.getTime()); // Most recent first
};

export default function SearchesPage() {
  // All hooks at the top!
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState("date");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [open, setOpen] = useState(false);
  const [selectedApplicant, setSelectedApplicant] = useState<string>("");
  const [addNew, setAddNew] = useState(false);
  const [newApplicant, setNewApplicant] = useState({ name: "", email: "" });
  const [selectedProduct, setSelectedProduct] = useState<string>("");
  const [showSummary, setShowSummary] = useState(false);
  const [loading, setLoading] = useState(true);
  useEffect(() => { setTimeout(() => setLoading(false), 800); }, []);
  const pageSize = 10;

  const monthFilter = searchParams.get("month");
  const filteredSearches = monthFilter === "current"
    ? mockSearches.slice(0, 15)
    : mockSearches;
  const enrichedSearches = enrichSearches(filteredSearches);

  const applicantObj = mockApplicants.find((a: any) => a.id === selectedApplicant);
  const productObj = PRODUCTS.find((p) => p.code === selectedProduct);

  const isValid = (
    (addNew ? newApplicant.name.trim() && newApplicant.email.trim() : selectedApplicant) &&
    selectedProduct
  );

  const handleOrder = () => {
    setShowSummary(false);
    setOpen(false);
    setSelectedApplicant("");
    setAddNew(false);
    setNewApplicant({ name: "", email: "" });
    setSelectedProduct("");
    toast({
      title: "Order Placed",
      description: "Your background check order has been submitted.",
    });
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto py-8 px-4">
        <Skeleton className="h-12 w-full mb-4" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }
  if (enrichedSearches.length === 0) {
    return (
      <div className="max-w-5xl mx-auto py-8 px-4 flex flex-col items-center justify-center text-center">
        <FileSearch className="h-12 w-12 text-accent-200 mb-4" />
        <h2 className="text-xl font-semibold mb-2">No searches found</h2>
        <p className="text-muted-foreground mb-4">Try adjusting your filters or order a new search to get started.</p>
      </div>
    );
  }

  // Filter and sort
  let filtered = enrichedSearches.filter((s: any) => {
    const applicant = mockApplicants.find((a: any) => a.id === s.applicantId);
    return (
      (applicant && applicant.name.toLowerCase().includes(search.toLowerCase())) ||
      getProduct(s.productCode).name.toLowerCase().includes(search.toLowerCase())
    );
  });
  filtered = filtered.sort((a: any, b: any) => {
    let valA, valB;
    if (sortBy === "date") {
      valA = new Date(a.date || a.dateOrdered);
      valB = new Date(b.date || b.dateOrdered);
    } else if (sortBy === "applicant") {
      valA = mockApplicants.find((x: any) => x.id === a.applicantId)?.name || "";
      valB = mockApplicants.find((x: any) => x.id === b.applicantId)?.name || "";
    } else if (sortBy === "product") {
      valA = getProduct(a.productCode).name;
      valB = getProduct(b.productCode).name;
    } else if (sortBy === "status") {
      valA = a.status;
      valB = b.status;
    }
    if (valA < valB) return sortDir === "asc" ? -1 : 1;
    if (valA > valB) return sortDir === "asc" ? 1 : -1;
    return 0;
  });
  const totalPages = Math.ceil(filtered.length / pageSize);
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);
  const auditTrail = getSearchAuditTrail();

  return (
    <TooltipProvider>
      <div className="max-w-6xl mx-auto py-8 px-4">
        <h1 className="text-3xl font-bold text-accent-800 mb-8">Background Searches</h1>
        {monthFilter && (
          <div className="mb-4 p-3 rounded bg-accent-50 border border-accent-200 text-accent-800 font-medium flex items-center gap-2">
            Showing {monthFilter.replace(/-/g, " ")} searches
            <Link href="/searches" className="ml-4 text-xs underline text-primary-700">Clear filter</Link>
          </div>
        )}
        
        {/* Recent Activity Summary */}
        <div className="mb-8">
          <Card className="rsi-card">
            <CardHeader className="pb-2 pt-4 px-5">
              <CardTitle className="text-lg font-semibold text-gray-900">📋 Recent Activity</CardTitle>
              <CardDescription className="text-sm text-gray-600">
                Latest search orders and status updates
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-4 pb-5 px-5">
              {auditTrail.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <Clock className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                  <p className="text-sm">No recent activity</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {auditTrail.slice(0, 3).map((event, index) => (
                    <div key={event.id} className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                          {event.icon}
                        </div>
                        {index < Math.min(3, auditTrail.length) - 1 && (
                          <div className="w-0.5 h-8 bg-gray-200 mt-1"></div>
                        )}
                      </div>
                      <div className="flex-1 pb-4">
                        <div className="flex items-center justify-between mb-1">
                          <p className="text-sm font-medium text-gray-900">{event.action}</p>
                          <span className="text-xs text-gray-500">
                            {event.date.toLocaleDateString('en-US', { 
                              month: 'short', 
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">{event.description}</p>
                        <p className="text-xs text-gray-500 mt-1">Search ID: {event.searchId}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Order New Search Button and Modal */}
        <div className="mb-8">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button onClick={() => setOpen(true)} className="bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-700">Order New Search</Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Order a new background check for an applicant</p>
            </TooltipContent>
          </Tooltip>
          <Dialog open={open} onOpenChange={(v) => { setOpen(v); setShowSummary(false); }}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Order New Background Check</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                {!showSummary ? (
                  <>
                    <div>
                      <label className="block mb-1 font-medium">Applicant</label>
                      <Select value={selectedApplicant} onValueChange={(val) => { setSelectedApplicant(val); setAddNew(val === "__new"); }}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select applicant..." />
                        </SelectTrigger>
                        <SelectContent>
                          {mockApplicants.map((a: any) => (
                            <SelectItem key={a.id} value={a.id}>{a.name}</SelectItem>
                          ))}
                          <SelectItem value="__new">Add New Applicant</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    {addNew && (
                      <div className="space-y-2">
                        <Input
                          placeholder="Applicant Name"
                          value={newApplicant.name}
                          onChange={e => setNewApplicant({ ...newApplicant, name: e.target.value })}
                          required
                        />
                        <Input
                          placeholder="Applicant Email"
                          value={newApplicant.email}
                          onChange={e => setNewApplicant({ ...newApplicant, email: e.target.value })}
                          required
                          type="email"
                        />
                      </div>
                    )}
                    <div>
                      <label className="block mb-1 font-medium">Search Type</label>
                      <Select value={selectedProduct} onValueChange={setSelectedProduct}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select search type..." />
                        </SelectTrigger>
                        <SelectContent>
                          {PRODUCTS.map((p) => (
                            <SelectItem key={p.code} value={p.code}>{p.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </>
                ) : (
                  <div className="bg-accent-50 border border-accent-200 rounded p-4 space-y-2">
                    <div className="font-medium text-accent-800">Order Summary</div>
                    <div>
                      <span className="font-semibold">Applicant:</span> {addNew ? `${newApplicant.name} (${newApplicant.email})` : applicantObj?.name}
                    </div>
                    <div>
                      <span className="font-semibold">Search Type:</span> {productObj?.name}
                    </div>
                    <div className="text-xs text-muted-foreground mt-2">Please confirm the details before submitting your order.</div>
                  </div>
                )}
              </div>
              <DialogFooter className="mt-4">
                <DialogClose asChild>
                  <Button type="button" variant="outline">Cancel</Button>
                </DialogClose>
                {!showSummary ? (
                  <Button type="button" onClick={() => setShowSummary(true)} disabled={!isValid}>
                    Review Order
                  </Button>
                ) : (
                  <Button type="button" onClick={handleOrder}>
                    Confirm & Place Order
                  </Button>
                )}
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
        {/* Above the table: */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-2">
          <Input
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search by applicant or product..."
            className="w-full md:w-64"
            aria-label="Search searches"
          />
          <div className="flex items-center gap-2">
            <Button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} aria-label="Previous page"><ChevronLeft /></Button>
            <span className="text-sm">Page {page} of {totalPages}</span>
            <Button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} aria-label="Next page"><ChevronRight /></Button>
          </div>
        </div>
        {/* Table with background */}
        <div className="bg-white border border-accent-200 rounded-lg shadow p-4 mt-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Search ID</TableHead>
                <TableHead onClick={() => { setSortBy("date"); setSortDir(sortDir === "asc" ? "desc" : "asc"); }} className="cursor-pointer">Date</TableHead>
                <TableHead onClick={() => { setSortBy("applicant"); setSortDir(sortDir === "asc" ? "desc" : "asc"); }} className="cursor-pointer">Applicant</TableHead>
                <TableHead onClick={() => { setSortBy("product"); setSortDir(sortDir === "asc" ? "desc" : "asc"); }} className="cursor-pointer">Product</TableHead>
                <TableHead>Details</TableHead>
                <TableHead>Researcher</TableHead>
                <TableHead onClick={() => { setSortBy("status"); setSortDir(sortDir === "asc" ? "desc" : "asc"); }} className="cursor-pointer">Status</TableHead>
                <TableHead className="text-right">Base Cost</TableHead>
                <TableHead className="text-right">Court Fee</TableHead>
                <TableHead className="text-right">Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paged.map((s: any, i: number) => (
                <TableRow key={i}>
                  <TableCell className="font-mono">{(100001 + i).toString()}</TableCell>
                  <TableCell>{s.date || "2025-04-0" + ((i % 9) + 1)}</TableCell>
                  <TableCell>{
                      (() => {
                        const applicant = mockApplicants.find((a: any) => a.id === s.applicantId);
                        return applicant ? applicant.name : "-";
                      })()
                    }</TableCell>
                  <TableCell>{getProduct(s.productCode).name}</TableCell>
                  <TableCell className="max-w-xs whitespace-pre-line text-xs text-muted-foreground">{getProduct(s.productCode).details}</TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-medium">{s.researcher.name}</span>
                      <span className="text-xs text-muted-foreground">{s.researcher.email}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={
                      s.status === "Completed"
                        ? "default"
                        : s.status === "In Progress"
                        ? "secondary"
                        : "destructive"
                    }>
                      {s.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">${s.baseCost.toFixed(2)}</TableCell>
                  <TableCell className="text-right">{s.courtFee ? `$${s.courtFee.toFixed(2)}` : "-"}</TableCell>
                  <TableCell className="text-right font-semibold">${s.total.toFixed(2)}</TableCell>
                  <TableCell>
                    <Button
                      size="sm"
                      variant="outline"
                      aria-label="Mark as complete"
                      className="mr-2"
                      onClick={() => toast({ title: "Marked as complete", description: `Search ${(100001 + i).toString()} marked as complete.` })}
                    >
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button size="icon" variant="ghost" aria-label="More actions">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => toast({ title: "Edit", description: `Edit search ${(100001 + i).toString()}` })}>Edit</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => toast({ title: "Delete", description: `Delete search ${(100001 + i).toString()}` })}>Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </TooltipProvider>
  );
} 