import React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { CheckSquare, Clock, AlertCircle, TrendingUp, TrendingDown } from "lucide-react"
import Link from "next/link"
import { mockApplicants } from "@/lib/mock-data"

// ===========================================
// SEARCH OVERVIEW COMPONENT
// ===========================================
export const SearchOverview = React.memo(function SearchOverview() {
  // Count active applicants
  const activeApplicants = mockApplicants.filter(a => a.status.toLowerCase() === "active").length;

  return (
    <TooltipProvider>
      <div className="space-y-4">
        {/* ===========================================
            OVERVIEW HEADER
            =========================================== */}
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">Background Check Overview</h2>
          {/* Removed the descriptive text for a cleaner header */}
        </div>

        {/* ===========================================
            STATISTICS CARDS GRID
            ===========================================  */}
        <div className="flex justify-center">
          <div className="grid gap-6 grid-cols-1 md:grid-cols-3 w-full max-w-5xl">
            {/* Completed Searches Card */}
            <Tooltip>
              <TooltipTrigger asChild>
                <Link href="/searches?status=completed" className="block">
                  <Card className="border-t-4 border-t-green-500 hover:shadow-lg transition-shadow cursor-pointer w-full">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3 pt-4 px-4">
                      <CardTitle className="text-sm font-semibold text-gray-700">Completed Searches</CardTitle>
                      <CheckSquare className="h-5 w-5 text-green-500" />
                    </CardHeader>
                    <CardContent className="px-4 pb-4 pt-0">
                      <div className="text-3xl font-bold text-green-600 mb-1">24</div>
                      <div className="flex items-center text-sm">
                        <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                        <span className="text-green-600 font-medium">+5</span>
                        <span className="text-gray-500 ml-1">from last week</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">Click to view all completed</p>
                    </CardContent>
                  </Card>
                </Link>
              </TooltipTrigger>
              <TooltipContent>
                <p>View all completed background checks and their results</p>
              </TooltipContent>
            </Tooltip>

            {/* In Progress Card */}
            <Tooltip>
              <TooltipTrigger asChild>
                <Link href="/searches?status=in-progress" className="block">
                  <Card className="border-t-4 border-t-amber-500 hover:shadow-lg transition-shadow cursor-pointer w-full">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3 pt-4 px-4">
                      <CardTitle className="text-sm font-semibold text-gray-700">In Progress</CardTitle>
                      <Clock className="h-5 w-5 text-amber-500" />
                    </CardHeader>
                    <CardContent className="px-4 pb-4 pt-0">
                      <div className="text-3xl font-bold text-amber-600 mb-1">13</div>
                      <div className="flex items-center text-sm">
                        <TrendingDown className="h-4 w-4 text-amber-500 mr-1" />
                        <span className="text-amber-600 font-medium">-2</span>
                        <span className="text-gray-500 ml-1">from last week</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">Click to view all in progress</p>
                    </CardContent>
                  </Card>
                </Link>
              </TooltipTrigger>
              <TooltipContent>
                <p>Track background checks currently being processed</p>
              </TooltipContent>
            </Tooltip>

            {/* Pending Information Card */}
            <Tooltip>
              <TooltipTrigger asChild>
                <Link href="/searches?status=pending" className="block">
                  <Card className="border-t-4 border-t-red-500 hover:shadow-lg transition-shadow cursor-pointer w-full">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3 pt-4 px-4">
                      <CardTitle className="text-sm font-semibold text-gray-700">Pending Information</CardTitle>
                      <AlertCircle className="h-5 w-5 text-red-500" />
                    </CardHeader>
                    <CardContent className="px-4 pb-4 pt-0">
                      <div className="text-3xl font-bold text-red-600 mb-1">5</div>
                      <div className="flex items-center text-sm">
                        <TrendingUp className="h-4 w-4 text-red-500 mr-1" />
                        <span className="text-red-600 font-medium">+1</span>
                        <span className="text-gray-500 ml-1">from last week</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">Click to view all pending</p>
                    </CardContent>
                  </Card>
                </Link>
              </TooltipTrigger>
              <TooltipContent>
                <p>View searches waiting for additional information or documents</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </div>

        {/* ===========================================
            ADDITIONAL METRICS ROW
            ===========================================  */}
        <div className="flex justify-center mt-2">
          <div className="grid gap-4 grid-cols-1 md:grid-cols-3 w-full max-w-3xl text-center">
            <Tooltip>
              <TooltipTrigger asChild>
                <Link href="/applicants?status=active" className="block group">
                  <div className="bg-white rounded-lg border p-4 cursor-pointer group-hover:shadow-lg transition-shadow">
                    <div className="text-2xl font-bold text-primary-600">{activeApplicants}</div>
                    <div className="text-sm text-gray-600">Active Applicants</div>
                    <div className="text-xs text-muted-foreground mt-1">Click to view details</div>
                  </div>
                </Link>
              </TooltipTrigger>
              <TooltipContent>
                <p>View all active applicants in your system</p>
              </TooltipContent>
            </Tooltip>
            
            <Tooltip>
              <TooltipTrigger asChild>
                <Link href="/searches?month=current" className="block group">
                  <div className="bg-white rounded-lg border p-4 cursor-pointer group-hover:shadow-lg transition-shadow">
                    <div className="text-2xl font-bold text-accent-600">127</div>
                    <div className="text-sm text-gray-600">Total This Month</div>
                    <div className="text-xs text-muted-foreground mt-1">Click to view details</div>
                  </div>
                </Link>
              </TooltipTrigger>
              <TooltipContent>
                <p>View all background checks ordered this month</p>
              </TooltipContent>
            </Tooltip>
            
            <Tooltip>
              <TooltipTrigger asChild>
                <Link href="/spend?month=current" className="block group">
                  <div className="bg-white rounded-lg border p-4 cursor-pointer group-hover:shadow-lg transition-shadow">
                    <div className="text-2xl font-bold text-gray-600">$2,340</div>
                    <div className="text-sm text-gray-600">Monthly Spend</div>
                    <div className="text-xs text-muted-foreground mt-1">Click to view details</div>
                  </div>
                </Link>
              </TooltipTrigger>
              <TooltipContent>
                <p>View detailed breakdown of this month's spending</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </div>
      </div>
    </TooltipProvider>
  )
})
