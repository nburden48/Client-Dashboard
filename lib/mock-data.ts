// Mock applicants
export const mockApplicants = [
  {
    id: '1',
    name: 'John Smith',
    email: 'john.smith@email.com',
    phone: '555-123-4567',
    company: 'Acme Corp',
    status: 'Active',
    position: 'Software Engineer',
    dateSubmitted: '2024-06-01',
    notes: 'Background check in progress.'
  },
  {
    id: '2',
    name: 'Jane Doe',
    email: 'jane.doe@email.com',
    phone: '555-987-6543',
    company: 'Beta Inc',
    status: 'Completed',
    position: 'Product Manager',
    dateSubmitted: '2024-05-20',
    notes: 'Background check completed.'
  },
  {
    id: '3',
    name: 'Alice Johnson',
    email: 'alice.j@email.com',
    phone: '555-222-3333',
    company: 'Gamma LLC',
    status: 'Pending',
    position: 'Designer',
    dateSubmitted: '2024-06-10',
    notes: 'Awaiting additional documents.'
  }
];

// Mock searches
export const mockSearches = [
  {
    id: 'a1',
    applicantId: '1',
    type: 'Criminal Background',
    status: 'In Progress',
    orderedBy: 'John Smith',
    dateOrdered: '2024-06-01',
    result: null
  },
  {
    id: 'a2',
    applicantId: '2',
    type: 'Employment Verification',
    status: 'Completed',
    orderedBy: 'Jane Doe',
    dateOrdered: '2024-05-20',
    result: 'Verified'
  },
  {
    id: 'a3',
    applicantId: '3',
    type: 'Education Verification',
    status: 'Pending',
    orderedBy: 'Alice Johnson',
    dateOrdered: '2024-06-10',
    result: null
  }
];

// Mock client info (for autofill)
export const mockClientInfo = {
  name: 'Acme Corp',
  contact: 'John Smith',
  email: 'john.smith@email.com',
  phone: '555-123-4567',
  company: 'Acme Corp',
}; 