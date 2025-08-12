"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { HelpCircle, BookOpen, Link as LinkIcon, Search } from "lucide-react";
import Link from "next/link";

const FAQS = [
  {
    question: "How do I order a new background check?",
    answer:
      "Go to the 'Searches' page, fill out the applicant and search type, and click 'Order Search'. You will receive a notification when the search is complete.",
  },
  {
    question: "How do I add or remove users from my account?",
    answer:
      "User management is handled by your account administrator. Please contact your admin or reach out to our support team for assistance.",
  },
  {
    question: "How do I update my billing information?",
    answer:
      "Navigate to the 'Settings' page and update your billing email, invoice frequency, and payment preferences. For payment method changes, please contact our billing department.",
  },
  {
    question: "What should I do if I forget my password?",
    answer:
      "Click the 'Forgot Password' link on the login page and follow the instructions to reset your password. If you need further help, contact support.",
  },
  {
    question: "How do I get a copy of my completed background check report?",
    answer:
      "Completed reports are available for download on the 'Searches' page. Click on the relevant search to view and download the report.",
  },
  {
    question: "How do I contact customer support?",
    answer:
      "You can reach our support team via the contact form below or by visiting our website's contact page.",
  },
];

export default function HelpCenterPage() {
  const [search, setSearch] = useState("");
  const filteredFaqs = FAQS.filter(
    (faq) =>
      faq.question.toLowerCase().includes(search.toLowerCase()) ||
      faq.answer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
        <HelpCircle className="h-7 w-7 text-primary-700" /> Help Center
      </h1>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {/* FAQ Section */}
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5 text-primary-700" /> Frequently Asked Questions
            </CardTitle>
            <CardDescription>
              Find quick answers to common questions about your account, background checks, and more.
            </CardDescription>
            <div className="mt-4">
              <Input
                placeholder="Search FAQs..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full md:w-96"
              />
            </div>
          </CardHeader>
          <CardContent className="divide-y divide-muted-200">
            {filteredFaqs.length === 0 ? (
              <div className="py-8 text-center text-muted-foreground">No FAQs found for your search.</div>
            ) : (
              filteredFaqs.map((faq, idx) => (
                <div key={faq.question} className={idx === 0 ? "pt-0 pb-6" : "py-6"}>
                  <h3 className="font-semibold text-accent-800 text-lg mb-2">{faq.question}</h3>
                  <p className="text-accent-700 text-base leading-relaxed">{faq.answer}</p>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Documentation Links Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary-700" /> Useful Documentation
            </CardTitle>
            <CardDescription>
              Quick links to guides, policies, and resources (coming soon)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-primary-700">
              <li className="flex items-center gap-2 opacity-60">
                <BookOpen className="h-4 w-4" />
                <span>Getting Started Guide</span>
              </li>
              <li className="flex items-center gap-2 opacity-60">
                <BookOpen className="h-4 w-4" />
                <span>Background Check Process Overview</span>
              </li>
              <li className="flex items-center gap-2 opacity-60">
                <BookOpen className="h-4 w-4" />
                <span>Compliance & Privacy Policy</span>
              </li>
              <li className="flex items-center gap-2 opacity-60">
                <BookOpen className="h-4 w-4" />
                <span>Terms of Service</span>
              </li>
            </ul>
            <div className="mt-4 text-xs text-muted-foreground">More documentation links will be added soon.</div>
          </CardContent>
        </Card>
      </div>

      {/* Website/Contact Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <LinkIcon className="h-5 w-5 text-primary-700" /> Company Website & Contact
          </CardTitle>
          <CardDescription>
            Visit our website for more information or to contact our team directly.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <Link
              href="https://www.referenceservices.com/contact"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded bg-primary-700 text-white font-semibold hover:bg-primary-800 transition-colors shadow"
            >
              <LinkIcon className="h-4 w-4" /> Contact Page
            </Link>
            <Link
              href="https://www.referenceservices.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded bg-accent-700 text-white font-semibold hover:bg-accent-800 transition-colors shadow"
            >
              <LinkIcon className="h-4 w-4" /> Main Website
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
} 