"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Mail, Send } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { Skeleton } from "@/components/ui/skeleton";

// Mock messages
const mockMessages = [
  {
    id: 1,
    subject: "Question about background check status",
    body: "Hi RSI, can you provide an update on the Smith applicant?",
    from: "You",
    to: "RSI Support",
    date: "2025-04-18 10:15 AM",
    status: "New",
  },
  {
    id: 2,
    subject: "Re: Question about background check status",
    body: "Hello, the Smith applicant's check is in progress and should be complete by tomorrow.",
    from: "RSI Support",
    to: "You",
    date: "2025-04-18 11:02 AM",
    status: "Read",
  },
  {
    id: 3,
    subject: "Request for invoice copy",
    body: "Could you please send a copy of the March invoice?",
    from: "You",
    to: "RSI Billing",
    date: "2025-04-15 2:30 PM",
    status: "Read",
  },
  {
    id: 4,
    subject: "Re: Request for invoice copy",
    body: "Invoice attached. Let us know if you need anything else!",
    from: "RSI Billing",
    to: "You",
    date: "2025-04-15 3:10 PM",
    status: "Read",
  },
];

export default function MessagesPage() {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => { setTimeout(() => setLoading(false), 800); }, []);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto py-8 px-4">
        <Skeleton className="h-12 w-full mb-4" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }
  if (mockMessages.length === 0) {
    return (
      <div className="max-w-3xl mx-auto py-8 px-4 flex flex-col items-center justify-center text-center">
        <Mail className="h-12 w-12 text-accent-200 mb-4" />
        <h2 className="text-xl font-semibold mb-2">No messages found</h2>
        <p className="text-muted-foreground mb-4">You have not received or sent any messages yet.</p>
      </div>
    );
  }

  const handleSend = () => {
    setOpen(false);
    setSubject("");
    setMessage("");
    toast({
      title: "Message Sent",
      description: "Your message has been sent to RSI.",
    });
  };

  return (
    <div className="max-w-3xl mx-auto py-8 px-4 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Mail className="h-7 w-7 text-primary-700" /> Inbox
          </h1>
          <p className="text-muted-foreground">View your past and new messages with RSI.</p>
        </div>
        <Button onClick={() => setOpen(true)} className="bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-700 flex items-center gap-2">
          <Send className="h-4 w-4" /> Send Message
        </Button>
      </div>
      <div className="space-y-4">
        {mockMessages.map((msg) => (
          <Card key={msg.id} className="shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="pb-2 flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg text-accent-800">{msg.subject}</CardTitle>
                <CardDescription className="text-xs text-muted-foreground">{msg.date}</CardDescription>
              </div>
              <Badge variant={msg.status === "New" ? "default" : "secondary"}>{msg.status}</Badge>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="mb-2 text-sm text-muted-foreground">
                <span className="font-semibold">From:</span> {msg.from} &nbsp; <span className="font-semibold">To:</span> {msg.to}
              </div>
              <p className="text-accent-700 text-base leading-relaxed whitespace-pre-line">{msg.body}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Send Message to RSI</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="block mb-1 font-medium">Subject</label>
              <Input value={subject} onChange={e => setSubject(e.target.value)} placeholder="Subject" />
            </div>
            <div>
              <label className="block mb-1 font-medium">Message</label>
              <Textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Type your message..." rows={5} />
            </div>
          </div>
          <DialogFooter className="mt-4">
            <DialogClose asChild>
              <Button type="button" variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="button" onClick={handleSend} disabled={!subject.trim() || !message.trim()}>
              Send Message
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
} 