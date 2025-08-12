"use client";

import { useSearchParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { TrendingUp } from "lucide-react";
import { mockSearches } from "@/lib/mock-data";

// Mock product list with costs
const PRODUCTS = [
  { name: "County Criminal Search", code: "county-crim", cost: 45 },
  { name: "National Criminal Database", code: "nat-crim", cost: 30 },
  { name: "Employment Verification", code: "emp-verify", cost: 25 },
  { name: "Education Verification", code: "edu-verify", cost: 20 },
  { name: "Reference Check", code: "ref-check", cost: 18 },
  { name: "5-Panel Drug Test", code: "drug-5", cost: 40 },
  { name: "10-Panel Drug Test", code: "drug-10", cost: 60 },
  { name: "Motor Vehicle Report", code: "mvr", cost: 22 },
];

// Helper to get product info by code
function getProduct(code: string) {
  return PRODUCTS.find((p) => p.code === code) || { name: code, code, cost: 0 };
}

// Mock: assign a random product to each search for demo
function assignProductsToSearches(searches: any[]) {
  return searches.map((s, idx) => {
    const product = PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)];
    return { ...s, productCode: product.code, productName: product.name, cost: product.cost, searchId: 100001 + idx };
  });
}

export default function SpendPage() {
  const searchParams = useSearchParams();
  // For demo, just filter by current month (could use date-fns for real date logic)
  const month = searchParams.get("month") || "current";
  // In a real app, filter by date range for the current month
  const allSearches = assignProductsToSearches(mockSearches);
  const currentMonthSearches = allSearches.slice(0, 15); // Demo: just take first 15
  const totalSpend = currentMonthSearches.reduce((sum, s) => sum + (s.cost || 0), 0);

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            Monthly Spend
            <Badge variant="outline" className="ml-2 text-base font-normal">{month === "current" ? "This Month" : month}</Badge>
          </CardTitle>
          <CardDescription>
            Detailed breakdown of all background checks and drug tests ordered this month, including costs.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-6 mb-6">
            <div>
              <div className="text-4xl font-bold text-primary-700">${totalSpend.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">Total Spend This Month</div>
            </div>
            <div className="flex items-center gap-2 text-green-600">
              <TrendingUp className="h-5 w-5" />
              <span className="font-medium">+8%</span>
              <span className="text-xs text-muted-foreground ml-1">from last month</span>
            </div>
          </div>
          <Separator className="mb-4" />
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Search ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Applicant</TableHead>
                <TableHead>Product</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Cost</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentMonthSearches.map((s, i) => (
                <TableRow key={i}>
                  <TableCell>{s.searchId}</TableCell>
                  <TableCell>{s.date || "2025-04-0" + ((i % 9) + 1)}</TableCell>
                  <TableCell>{s.applicantName || s.applicant || "-"}</TableCell>
                  <TableCell>{getProduct(s.productCode).name}</TableCell>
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
                  <TableCell className="text-right font-semibold">${s.cost.toFixed(2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
} 