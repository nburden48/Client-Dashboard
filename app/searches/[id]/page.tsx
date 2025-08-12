import { mockSearches } from "@/lib/mock-data";
import Link from "next/link";

export default function SearchDetailPage({ params }: { params: { id: string } }) {
  const search = mockSearches.find(s => s.id === params.id);
  if (!search) {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold mb-4">Search Not Found</h1>
        <Link href="/searches" className="text-primary-700 hover:underline">Back to Searches</Link>
      </div>
    );
  }
  return (
    <div className="p-8 max-w-xl mx-auto">
      <Link href="/searches" className="text-primary-700 hover:underline mb-4 inline-block">&larr; Back to Searches</Link>
      <h1 className="text-3xl font-bold mb-4">{search.type}</h1>
      <div className="space-y-2">
        <div><span className="font-semibold">Applicant:</span> {search.orderedBy}</div>
        <div><span className="font-semibold">Status:</span> {search.status}</div>
        <div><span className="font-semibold">Date Ordered:</span> {search.dateOrdered}</div>
        <div><span className="font-semibold">Result:</span> {search.result || '-'}
        </div>
      </div>
    </div>
  );
} 