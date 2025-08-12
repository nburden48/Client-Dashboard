"use client";
import { ApplicantList } from "@/components/applicant-list";
import { useSearchParams } from "next/navigation";
import { mockApplicants } from "@/lib/mock-data";
import { useState, useEffect } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Users, ChevronLeft, ChevronRight, Search, Plus, MoreVertical, CheckCircle } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem
} from "@/components/ui/dropdown-menu";

export default function ApplicantsPage() {
  // All hooks at the top!
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState("name");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingApplicant, setEditingApplicant] = useState<typeof mockApplicants[0] | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    status: "pending",
    company: "",
    position: "",
    notes: ""
  });

  useEffect(() => { setTimeout(() => setLoading(false), 800); }, []);

  const statusFilter = searchParams.get("status");
  const filteredApplicants = statusFilter
    ? mockApplicants.filter((a: any) => a.status.toLowerCase() === statusFilter.toLowerCase())
    : mockApplicants;

  const handleAddApplicant = () => {
    setEditingApplicant(null);
    setFormData({
      name: "",
      email: "",
      phone: "",
      status: "pending",
      company: "",
      position: "",
      notes: ""
    });
    setIsModalOpen(true);
  };

  const handleEditApplicant = (applicant: typeof mockApplicants[0]) => {
    setEditingApplicant(applicant);
    setFormData({
      name: applicant.name,
      email: applicant.email,
      phone: applicant.phone,
      status: applicant.status.toLowerCase(),
      company: applicant.company,
      position: applicant.position,
      notes: applicant.notes
    });
    setIsModalOpen(true);
  };

  const handleSaveApplicant = () => {
    if (!formData.name || !formData.email) {
      toast({
        title: "Validation Error",
        description: "Name and email are required.",
        variant: "destructive"
      });
      return;
    }

    if (editingApplicant) {
      // Update existing applicant
      toast({
        title: "Applicant Updated",
        description: `${formData.name} has been updated successfully.`
      });
    } else {
      // Add new applicant
      toast({
        title: "Applicant Added",
        description: `${formData.name} has been added successfully.`
      });
    }
    
    setIsModalOpen(false);
    // Reset form data
    setFormData({
      name: "",
      email: "",
      phone: "",
      status: "pending",
      company: "",
      position: "",
      notes: ""
    });
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    // Reset form data
    setFormData({
      name: "",
      email: "",
      phone: "",
      status: "pending",
      company: "",
      position: "",
      notes: ""
    });
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto py-8 px-4">
        <Skeleton className="h-12 w-full mb-4" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (filteredApplicants.length === 0) {
    return (
      <div className="max-w-6xl mx-auto py-8 px-4 flex flex-col items-center justify-center text-center">
        <Users className="h-12 w-12 text-accent-200 mb-4" />
        <h2 className="text-xl font-semibold mb-2">No applicants found</h2>
        <p className="text-muted-foreground mb-4">Try adjusting your filters or add a new applicant to get started.</p>
        <Button onClick={handleAddApplicant}>
          <Plus className="mr-2 h-4 w-4" />
          Add Applicant
        </Button>
      </div>
    );
  }

  const pageSize = 10;
  // Filter and sort
  let filtered = filteredApplicants.filter((a: any) =>
    a.name.toLowerCase().includes(search.toLowerCase()) ||
    a.email.toLowerCase().includes(search.toLowerCase())
  );
  filtered = filtered.sort((a: any, b: any) => {
    let valA = a[sortBy];
    let valB = b[sortBy];
    if (sortBy === "dateSubmitted") {
      valA = new Date(valA);
      valB = new Date(valB);
    }
    if (valA < valB) return sortDir === "asc" ? -1 : 1;
    if (valA > valB) return sortDir === "asc" ? 1 : -1;
    return 0;
  });
  const totalPages = Math.ceil(filtered.length / pageSize);
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <TooltipProvider>
      <div className="max-w-6xl mx-auto py-8 px-4">
        <div className="flex items-center justify-end mb-8">
          <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <DialogTrigger asChild>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button onClick={handleAddApplicant}>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Applicant
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Add a new applicant to your system</p>
                </TooltipContent>
              </Tooltip>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>
                  {editingApplicant ? "Edit Applicant" : "Add New Applicant"}
                </DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter full name"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Enter email address"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="Enter phone number"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="status">Status</Label>
                  <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="in_progress">In Progress</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="failed">Failed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="company">Company</Label>
                  <Input
                    id="company"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Enter company name"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="position">Position</Label>
                  <Input
                    id="position"
                    value={formData.position}
                    onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                    placeholder="Enter position title"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="notes">Notes</Label>
                  <Input
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Enter any notes"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={handleCloseModal}>
                  Cancel
                </Button>
                <Button onClick={handleSaveApplicant}>
                  {editingApplicant ? "Update" : "Add"} Applicant
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
        <ApplicantList onEdit={handleEditApplicant} />
      </div>
    </TooltipProvider>
  );
} 