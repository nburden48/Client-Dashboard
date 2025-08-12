"use client"

import { useState, useMemo } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  CheckSquare,
  Clock,
  AlertCircle,
  Calendar,
  MoreHorizontal,
  ChevronDown,
  ChevronUp,
  Search,
  Filter,
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import React from "react"
import { mockApplicants, mockSearches } from "@/lib/mock-data";
import Link from "next/link";

// ===========================================
// APPLICANT LIST COMPONENT
// ===========================================
const ApplicantList = React.memo(function ApplicantList({ onEdit }: { onEdit?: (applicant: any) => void }) {
  // ===========================================
  // COMPONENT STATE
  // ===========================================
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [openApplicant, setOpenApplicant] = useState<string | null>(null)

  // ===========================================
  // COMPUTED VALUES
  // ===========================================
  // Update filtering to use name, email, and status fields from shared mockApplicants
  const filteredApplicants = useMemo(() => {
    return mockApplicants.filter((applicant) => {
      const matchesSearch =
        applicant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        applicant.email.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus =
        statusFilter === "all" || applicant.status.toLowerCase() === statusFilter.toLowerCase();
      return matchesSearch && matchesStatus;
    });
  }, [searchTerm, statusFilter]);

  // ===========================================
  // STATUS ICON MAPPING
  // ===========================================
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckSquare className="h-4 w-4 text-green-500" />
      case "in-progress":
        return <Clock className="h-4 w-4 text-amber-500" />
      case "pending":
        return <AlertCircle className="h-4 w-4 text-red-500" />
      default:
        return null
    }
  }

  // ===========================================
  // STATUS BADGE MAPPING
  // ===========================================
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return (
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            Completed
          </Badge>
        )
      case "in-progress":
        return (
          <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
            In Progress
          </Badge>
        )
      case "pending":
        return (
          <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
            Pending Information
          </Badge>
        )
      default:
        return null
    }
  }

  // ===========================================
  // EVENT HANDLERS
  // ===========================================
  const toggleApplicant = (id: string) => {
    setOpenApplicant(openApplicant === id ? null : id)
  }

  // TODO: Implement these handlers when APIs are ready
  const handleViewProfile = (applicantGuid: string) => {
    console.log("Navigate to applicant profile:", applicantGuid)
    // TODO: Navigate to /applicants/[applicantGuid]
  }

  const handleOrderBackgroundCheck = (applicantGuid: string) => {
    console.log("Order background check for:", applicantGuid)
    // TODO: Call API to initiate background check
    // POST /api/clients/[clientGuid]/orders with applicant data
  }

  const handleDownloadPDF = (applicantGuid: string) => {
    console.log("Download PDF for:", applicantGuid)
    // TODO: Generate and download applicant PDF report
  }

  // Helper to create a URL-safe slug from a name
  function slugify(name: string) {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  }

  return (
    <div className="space-y-4">
      {/* ===========================================
          APPLICANT LIST HEADER & CONTROLS
          =========================================== */}
      <div className="flex flex-col lg:flex-row justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">Your Applicants</h2>
          {/* Removed the descriptive text for a cleaner header */}
        </div>

        {/* Search and Filter Controls */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" style={{ pointerEvents: 'none' }} />
            <Input
              placeholder="Search applicants..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full sm:w-[280px] pl-11"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="in-progress">In Progress</SelectItem>
              <SelectItem value="pending">Pending Information</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* ===========================================
          APPLICANT COUNT SUMMARY
          =========================================== */}
      <div className="flex items-center gap-4 text-sm text-gray-600">
        <span>
          Showing <span className="font-semibold text-gray-900">{filteredApplicants.length}</span> of{" "}
          <span className="font-semibold text-gray-900">{mockApplicants.length}</span> applicants
        </span>
        {searchTerm && (
          <Badge variant="secondary" className="text-xs">
            Filtered by: "{searchTerm}"
          </Badge>
        )}
      </div>

      {/* ===========================================
          APPLICANT VIEW TABS (LIST/GRID)
          =========================================== */}
      <Tabs defaultValue="list" className="w-full">
        <TabsList className="grid w-full max-w-[400px] grid-cols-2">
          <TabsTrigger value="list">📋 List View</TabsTrigger>
          <TabsTrigger value="grid">🔲 Grid View</TabsTrigger>
        </TabsList>

        {/* ===========================================
            LIST VIEW TAB CONTENT
            =========================================== */}
        <TabsContent value="list" className="mt-4">
          <div className="space-y-3 max-h-[700px] overflow-y-auto pr-2">
            {filteredApplicants.length > 0 ? (
              filteredApplicants.map((applicant) => (
                <Collapsible
                  key={applicant.id}
                  open={openApplicant === applicant.id}
                  onOpenChange={() => {}}
                >
                  <Card className="rsi-card hover:shadow-lg transition-all duration-200">
                    <CardHeader className="pb-2 pt-4 px-5">
                      <div className="flex items-start justify-between">
                        <div className="space-y-1 flex-1">
                          <CardTitle className="flex items-center gap-3 text-lg">
                            {getStatusIcon(applicant.status)}
                            <Link href={`/applicants/${applicant.id}`} className="font-semibold text-gray-900 hover:underline">
                              {applicant.name}
                            </Link>
                          </CardTitle>
                          <CardDescription className="text-sm text-gray-600">
                            {applicant.position || "No position specified"} • Applied{" "}
                            {new Date(applicant.dateSubmitted).toLocaleDateString('en-US')}
                          </CardDescription>
                        </div>

                        <div className="flex items-center gap-2">
                          {getStatusBadge(applicant.status)}
                          <CollapsibleTrigger asChild>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0"
                              onClick={() => toggleApplicant(applicant.id)}
                            >
                              {openApplicant === applicant.id ? (
                                <ChevronUp className="h-4 w-4" />
                              ) : (
                                <ChevronDown className="h-4 w-4" />
                              )}
                              <span className="sr-only">Toggle details</span>
                            </Button>
                          </CollapsibleTrigger>

                          {/* Action Menu */}
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                <MoreHorizontal className="h-4 w-4" />
                                <span className="sr-only">Actions</span>
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-48">
                              <DropdownMenuItem asChild>
                                <Link href={`/applicants/${applicant.id}`}>👤 View Full Profile</Link>
                              </DropdownMenuItem>
                              {onEdit && (
                                <DropdownMenuItem onClick={() => onEdit(applicant)}>
                                  ✏️ Edit Applicant
                                </DropdownMenuItem>
                              )}
                              <DropdownMenuItem disabled>
                                🔍 Order Background Check
                              </DropdownMenuItem>
                              <DropdownMenuItem disabled>
                                📄 Download PDF
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                    </CardHeader>

                    {/* Quick Info Footer */}
                    <CardFooter className="flex justify-between text-sm text-gray-500 py-2 px-5 bg-gray-50">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>Submitted: {new Date(applicant.dateSubmitted).toLocaleDateString('en-US')}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span>📧 {applicant.email ? "Email provided" : "No email"}</span>
                        <span>📞 {applicant.phone ? "Phone provided" : "No phone"}</span>
                      </div>
                    </CardFooter>

                    {/* Expandable Details Section */}
                    <CollapsibleContent>
                      <CardContent className="pt-4 pb-5 px-5 border-t border-gray-100">
                        <div className="bg-gray-50 rounded-lg p-4">
                          <h4 className="text-sm font-semibold text-gray-900 mb-3">📋 Applicant Details</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-3">
                              <div>
                                <p className="text-sm font-medium text-gray-700">Email Address</p>
                                <p className="text-sm text-gray-600">{applicant.email || "Not provided"}</p>
                              </div>
                              <div>
                                <p className="text-sm font-medium text-gray-700">Phone Number</p>
                                <p className="text-sm text-gray-600">{applicant.phone || "Not provided"}</p>
                              </div>
                            </div>
                            <div className="space-y-3">
                              <div>
                                <p className="text-sm font-medium text-gray-700">Proposed Position</p>
                                <p className="text-sm text-gray-600">{applicant.position || "Not specified"}</p>
                              </div>
                              <div>
                                <Link href={`/applicants/${applicant.id}`}>
                                  <Button
                                    variant="link"
                                    className="h-auto p-0 text-sm text-primary-600 hover:text-primary-800"
                                  >
                                    🔍 View Background Checks →
                                  </Button>
                                </Link>
                              </div>
                            </div>
                          </div>
                          {/* Searches Table */}
                          <div className="mt-6">
                            <h5 className="text-sm font-semibold text-gray-900 mb-2">Searches for this applicant</h5>
                            {(() => {
                              const searches = mockSearches.filter(s => s.applicantId === applicant.id);
                              if (searches.length === 0) {
                                return <div className="text-gray-500 text-sm">No searches found for this applicant.</div>;
                              }
                              return (
                                <div className="overflow-x-auto">
                                  <table className="min-w-full text-sm border rounded">
                                    <thead>
                                      <tr className="bg-gray-100">
                                        <th className="px-3 py-2 text-left font-medium">Type</th>
                                        <th className="px-3 py-2 text-left font-medium">Status</th>
                                        <th className="px-3 py-2 text-left font-medium">Date Ordered</th>
                                        <th className="px-3 py-2 text-left font-medium">Result</th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      {searches.map(search => (
                                        <tr key={search.id} className="border-b last:border-b-0">
                                          <td className="px-3 py-2">{search.type}</td>
                                          <td className="px-3 py-2">{search.status}</td>
                                          <td className="px-3 py-2">{new Date(search.dateOrdered).toLocaleDateString('en-US')}</td>
                                          <td className="px-3 py-2">{search.result || '-'}</td>
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                </div>
                              );
                            })()}
                          </div>
                        </div>
                      </CardContent>
                    </CollapsibleContent>
                  </Card>
                </Collapsible>
              ))
            ) : (
              /* Empty State for List View */
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No applicants found</h3>
                <p className="text-gray-500 mb-4">
                  {searchTerm
                    ? `No applicants match your search for "${searchTerm}"`
                    : "No applicants found matching your current filters."}
                </p>
                {searchTerm && (
                  <Button variant="outline" onClick={() => setSearchTerm("")}>
                    Clear Search
                  </Button>
                )}
              </div>
            )}
          </div>
        </TabsContent>

        {/* ===========================================
            GRID VIEW TAB CONTENT
            =========================================== */}
        <TabsContent value="grid" className="mt-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 max-h-[700px] overflow-y-auto pr-2">
            {filteredApplicants.length > 0 ? (
              filteredApplicants.map((applicant) => (
                <Card key={applicant.id} className="rsi-card hover:shadow-lg transition-all duration-200">
                  <CardHeader className="pb-2 pt-4 px-4">
                    <div className="flex justify-between items-start mb-2">
                      <CardTitle className="text-base font-semibold text-gray-900 truncate">
                        <Link href={`/applicants/${applicant.id}`} className="hover:underline">
                          {applicant.name}
                        </Link>
                      </CardTitle>
                      {getStatusBadge(applicant.status)}
                    </div>
                    <CardDescription className="text-sm text-gray-600 line-clamp-2">
                      {applicant.position || "No position specified"}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="pb-2 pt-1 px-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <span className="truncate">📧 {applicant.email || "No email provided"}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <span className="truncate">📞 {applicant.phone || "No phone provided"}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <Calendar className="h-3 w-3" />
                        <span>{new Date(applicant.dateSubmitted).toLocaleDateString('en-US')}</span>
                      </div>
                    </div>
                  </CardContent>

                  <CardFooter className="pt-2 pb-4 px-4">
                    <div className="flex gap-2 w-full">
                      <Link href={`/applicants/${applicant.id}`} className="flex-1">
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full text-sm h-8 hover:bg-primary-50"
                        >
                          View Details
                        </Button>
                      </Link>
                      {onEdit && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-sm h-8 px-3"
                          onClick={() => onEdit(applicant)}
                        >
                          ✏️
                        </Button>
                      )}
                    </div>
                  </CardFooter>
                </Card>
              ))
            ) : (
              /* Empty State for Grid View */
              <div className="col-span-full text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No applicants found</h3>
                <p className="text-gray-500 mb-4">
                  {searchTerm
                    ? `No applicants match your search for "${searchTerm}"`
                    : "No applicants found matching your current filters."}
                </p>
                {searchTerm && (
                  <Button variant="outline" onClick={() => setSearchTerm("")}>
                    Clear Search
                  </Button>
                )}
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
})

// Export the memoized component
export { ApplicantList }
