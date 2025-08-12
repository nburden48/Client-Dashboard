"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Bell } from "lucide-react";

// Mock announcements (same as dashboard)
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
  {
    id: 3,
    title: "Holiday Support Hours",
    message: "Our support team will be available with limited hours during the holidays.",
    time: "3 days ago",
  },
  {
    id: 4,
    title: "Security Update",
    message: "We have updated our security protocols for enhanced protection.",
    time: "1 week ago",
  },
];

export default function AnnouncementsPage() {
  return (
    <div className="max-w-3xl mx-auto py-8 px-4 space-y-6">
      <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
        <Bell className="h-7 w-7 text-primary-700" /> Announcements
      </h1>
      <div className="space-y-4">
        {announcements.map((a) => (
          <Card key={a.id} className="shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg text-secondary-800 flex items-center gap-2">
                <Bell className="h-5 w-5 text-secondary-600" /> {a.title}
              </CardTitle>
              <CardDescription className="text-xs text-muted-foreground">{a.time}</CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-secondary-700 text-base leading-relaxed">{a.message}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
} 