import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, FileText, CheckCircle, AlertCircle, User } from "lucide-react";
import { mockApplicants, mockSearches } from "@/lib/mock-data";
import Link from "next/link";

// Mock audit trail data
const getAuditTrail = (applicantId: string) => {
  const applicant = mockApplicants.find(a => a.id === applicantId);
  if (!applicant) return [];
  
  const baseDate = new Date(applicant.dateSubmitted);
  
  return [
    {
      id: 1,
      date: new Date(baseDate.getTime() + 2 * 24 * 60 * 60 * 1000), // 2 days after submission
      action: "Background check ordered",
      description: "Criminal background check initiated",
      type: "order",
      icon: <FileText className="h-4 w-4 text-blue-500" />
    },
    {
      id: 2,
      date: new Date(baseDate.getTime() + 3 * 24 * 60 * 60 * 1000), // 3 days after
      action: "Status updated",
      description: "Changed from 'Pending' to 'In Progress'",
      type: "status",
      icon: <Clock className="h-4 w-4 text-amber-500" />
    },
    {
      id: 3,
      date: new Date(baseDate.getTime() + 5 * 24 * 60 * 60 * 1000), // 5 days after
      action: "Document uploaded",
      description: "ID verification document received",
      type: "document",
      icon: <FileText className="h-4 w-4 text-green-500" />
    },
    {
      id: 4,
      date: new Date(baseDate.getTime() + 7 * 24 * 60 * 60 * 1000), // 7 days after
      action: "Background check completed",
      description: "Criminal background check results received",
      type: "complete",
      icon: <CheckCircle className="h-4 w-4 text-green-500" />
    }
  ].sort((a, b) => b.date.getTime() - a.date.getTime()); // Most recent first
};

export default function ApplicantDetailPage({ params }: { params: { id?: string } }) {
  console.log('ApplicantDetailPage params:', params);
  if (!params.id || typeof params.id !== 'string') {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold mb-4">Invalid applicant URL</h1>
        <Link href="/applicants" className="text-primary-700 hover:underline">Back to Applicants</Link>
      </div>
    );
  }
  // Use the ID directly
  const id = params.id;
  const applicant = mockApplicants.find(a => a.id === id);
  if (!applicant) {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold mb-4">Applicant Not Found</h1>
        <Link href="/applicants" className="text-primary-700 hover:underline">Back to Applicants</Link>
      </div>
    );
  }
  
  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
        return <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Completed</Badge>;
      case "active":
        return <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">Active</Badge>;
      case "pending":
        return <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">Pending</Badge>;
      default:
        return null;
    }
  };
  
  const searches = mockSearches.filter(s => s.applicantId === applicant.id);
  const auditTrail = getAuditTrail(applicant.id);
  
  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <Link href="/applicants" className="text-primary-700 hover:underline mb-4 inline-block">&larr; Back to Applicants</Link>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main applicant card */}
        <div className="lg:col-span-2">
          <Card className="rsi-card">
            <CardHeader className="pb-2 pt-4 px-5 flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <CardTitle className="text-2xl font-bold text-gray-900 mb-1">{applicant.name}</CardTitle>
                <CardDescription className="text-sm text-gray-600">
                  {applicant.position || "No position specified"} • Applied {new Date(applicant.dateSubmitted).toISOString().slice(0, 10)}
                </CardDescription>
              </div>
              <div className="mt-2 md:mt-0">{getStatusBadge(applicant.status)}</div>
            </CardHeader>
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
                      <p className="text-sm font-medium text-gray-700">Company</p>
                      <p className="text-sm text-gray-600">{applicant.company || "Not specified"}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-700">Position</p>
                      <p className="text-sm text-gray-600">{applicant.position || "Not specified"}</p>
                    </div>
                  </div>
                </div>
                <div className="mt-6">
                  <h5 className="text-sm font-semibold text-gray-900 mb-2">Searches for this applicant</h5>
                  {searches.length === 0 ? (
                    <div className="text-gray-500 text-sm">No searches found for this applicant.</div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="min-w-full text-sm border rounded">
                        <thead>
                          <tr className="bg-gray-100">
                            <th className="px-3 py-2 text-left font-medium">Search ID</th>
                            <th className="px-3 py-2 text-left font-medium">Type</th>
                            <th className="px-3 py-2 text-left font-medium">Status</th>
                            <th className="px-3 py-2 text-left font-medium">Date Ordered</th>
                            <th className="px-3 py-2 text-left font-medium">Result</th>
                          </tr>
                        </thead>
                        <tbody>
                          {searches.map((search, i) => (
                            <tr key={search.id} className="border-b last:border-b-0">
                              <td className="px-3 py-2 font-mono">{(100001 + i).toString()}</td>
                              <td className="px-3 py-2">
                                <Link href={`/searches?search=${search.id}`} className="text-primary-700 hover:underline font-mono">{search.type}</Link>
                              </td>
                              <td className="px-3 py-2">{search.status}</td>
                              <td className="px-3 py-2">{new Date(search.dateOrdered).toISOString().slice(0, 10)}</td>
                              <td className="px-3 py-2">{search.result || '-'}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
                <div className="mt-6">
                  <p className="text-sm font-medium text-gray-700">Notes</p>
                  <p className="text-sm text-gray-600">{applicant.notes || "No notes available."}</p>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between text-sm text-gray-500 py-2 px-5 bg-gray-50">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>Submitted: {new Date(applicant.dateSubmitted).toISOString().slice(0, 10)}</span>
              </div>
              <div className="flex items-center gap-4">
                <span>📧 {applicant.email ? "Email provided" : "No email"}</span>
                <span>📞 {applicant.phone ? "Phone provided" : "No phone"}</span>
              </div>
            </CardFooter>
          </Card>
        </div>

        {/* Audit Trail Sidebar */}
        <div className="lg:col-span-1">
          <Card className="rsi-card">
            <CardHeader className="pb-2 pt-4 px-5">
              <CardTitle className="text-lg font-semibold text-gray-900">📋 Activity History</CardTitle>
              <CardDescription className="text-sm text-gray-600">
                Recent actions and status changes
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-4 pb-5 px-5">
              {auditTrail.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <Clock className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                  <p className="text-sm">No activity recorded yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {auditTrail.map((event, index) => (
                    <div key={event.id} className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                          {event.icon}
                        </div>
                        {index < auditTrail.length - 1 && (
                          <div className="w-0.5 h-8 bg-gray-200 mt-1"></div>
                        )}
                      </div>
                      <div className="flex-1 pb-4">
                        <div className="flex items-center justify-between mb-1">
                          <p className="text-sm font-medium text-gray-900">{event.action}</p>
                          <span className="text-xs text-gray-500">
                            {event.date.toISOString().slice(0, 10)} {event.date.toISOString().slice(11, 16)}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">{event.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
} 