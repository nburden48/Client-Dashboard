import { SearchOverview } from "@/components/search-overview";
import { ApplicantList } from "@/components/applicant-list";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bell, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  // Mock announcements
  const announcements = [
    {
      id: 1,
      title: "System Maintenance",
      message: "Scheduled maintenance on April 20, 2025 from 2-4 AM EST.",
      time: "2 hours ago",
    },
    {
      id: 2,
      title: "New Feature: Bulk Processing",
      message: "You can now process multiple background checks at once.",
      time: "1 day ago",
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Top Row: Overview (3/4) + Announcements (1/4) */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Background Check Overview - 3/4 width */}
        <div className="xl:col-span-3">
          <div className="bg-gradient-to-r from-primary-50 to-accent-50 border-2 border-primary-200 rounded-xl p-6 shadow-sm">
            <SearchOverview />
          </div>
        </div>
        {/* Announcements - 1/4 width */}
        <div className="xl:col-span-1">
          <Card className="rsi-card-secondary shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center text-lg text-secondary-800">
                <Bell className="mr-2 h-5 w-5 text-secondary-600" /> Announcements
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-0">
              {announcements.slice(0, 2).map((a) => (
                <div key={a.id} className="border-l-4 border-secondary-500 bg-secondary-50 pl-4 py-3 rounded-r-lg">
                  <h4 className="font-semibold text-sm text-secondary-800">{a.title}</h4>
                  <p className="text-sm text-secondary-700 mt-1">{a.message}</p>
                  <span className="text-xs text-secondary-500">{a.time}</span>
                </div>
              ))}
              <Link href="/announcements" className="block text-primary-700 hover:underline text-sm mt-2">View All Announcements</Link>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Applicant Management Center - Full Width */}
      <div className="bg-gradient-to-r from-primary-50 to-accent-50 border-2 border-primary-200 rounded-xl p-6 shadow-sm">
        <div className="flex items-center mb-4">
          <h2 className="text-xl text-accent-800 font-bold">Applicant Management Center</h2>
        </div>
        <ApplicantList />
      </div>
      <div className="h-4"></div>
    </div>
  );
}
