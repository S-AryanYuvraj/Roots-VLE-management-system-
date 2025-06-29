'use client';

import Link from 'next/link';

// TODO: Replace with API fetch
const villages = [
  {
    id: 'agariya',
    name: 'Agariya',
    district: 'Bhopal',
    state: 'Madhya Pradesh',
    farmers: 250,
    acres: 2200,
    status: 'Assessment Pending',
  },
  {
    id: 'ratapani',
    name: 'Ratapani',
    district: 'Bhopal',
    state: 'Madhya Pradesh',
    farmers: 156,
    acres: 450,
    status: 'Active',
  },
  {
    id: 'kolar',
    name: 'Kolar',
    district: 'Bhopal',
    state: 'Madhya Pradesh',
    farmers: 89,
    acres: 280,
    status: 'Assessment Pending',
  },
];

export default function NeedsAssessmentListPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-2xl font-bold mb-6 text-black">Needs Assessment - Villages</h1>
      <ul className="divide-y divide-gray-200 bg-white rounded shadow">
        {villages.map((village) => (
          <li key={village.id} className="flex items-center justify-between px-6 py-4">
            <div>
              <div className="font-semibold text-lg text-black">{village.name}</div>
              <div className="text-gray-500 text-sm">{village.district}, {village.state} &bull; {village.farmers} farmers &bull; {village.acres} acres</div>
              <div className="text-xs mt-1">
                <span className={`px-2 py-1 rounded-full ${village.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>{village.status}</span>
              </div>
            </div>
            <Link href={`/needs-assessment/${village.id}`} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Assess Needs</Link>
          </li>
        ))}
      </ul>
    </div>
  );
} 