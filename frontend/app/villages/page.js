'use client';

import { useState } from 'react';
import { 
  MapPinIcon, 
  PlusIcon, 
  MagnifyingGlassIcon,
  FunnelIcon,
  EyeIcon,
  PencilIcon
} from '@heroicons/react/24/outline';
import Link from 'next/link';

const villages = [
  {
    id: 1,
    name: 'Ratapani',
    district: 'Bhopal',
    state: 'Madhya Pradesh',
    farmers: 156,
    majorCrops: ['Paddy', 'Wheat', 'Soybean'],
    waterResources: 'Borewell, Pond',
    acres: 450,
    shgs: 8,
    fpos: 2,
    status: 'Active',
    lastUpdated: '2024-01-15'
  },
  {
    id: 2,
    name: 'Kolar',
    district: 'Bhopal',
    state: 'Madhya Pradesh',
    farmers: 89,
    majorCrops: ['Paddy', 'Maize'],
    waterResources: 'Canal, Well',
    acres: 280,
    shgs: 5,
    fpos: 1,
    status: 'Active',
    lastUpdated: '2024-01-10'
  },
  {
    id: 3,
    name: 'Sehore',
    district: 'Sehore',
    state: 'Madhya Pradesh',
    farmers: 234,
    majorCrops: ['Wheat', 'Pulses', 'Oilseeds'],
    waterResources: 'River, Tube Well',
    acres: 680,
    shgs: 12,
    fpos: 3,
    status: 'Assessment Pending',
    lastUpdated: '2024-01-08'
  }
];

export default function VillagesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredVillages = villages.filter(village => {
    const matchesSearch = village.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         village.district.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || village.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="hidden md:fixed md:inset-y-0 md:flex md:w-64 md:flex-col">
        <div className="flex min-h-0 flex-1 flex-col bg-white border-r border-gray-200">
          <div className="flex flex-1 flex-col overflow-y-auto pt-5 pb-4">
            <div className="flex flex-shrink-0 items-center px-4">
              <div className="h-8 w-8 bg-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">RR</span>
              </div>
              <div className="ml-3">
                <h1 className="text-lg font-semibold text-gray-900">Reaching Roots</h1>
                <p className="text-xs text-gray-500">Foundation</p>
              </div>
            </div>
            <nav className="mt-8 flex-1 space-y-1 px-2">
              <Link href="/" className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 group flex items-center px-2 py-2 text-sm font-medium border-r-2 border-transparent">
                <span className="mr-3 flex-shrink-0 h-6 w-6">🏠</span>
                Dashboard
              </Link>
              <Link href="/villages" className="bg-green-50 border-green-200 text-green-700 group flex items-center px-2 py-2 text-sm font-medium border-r-2">
                <MapPinIcon className="mr-3 flex-shrink-0 h-6 w-6 text-green-500" />
                Villages
              </Link>
              <Link href="/needs-assessment" className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 group flex items-center px-2 py-2 text-sm font-medium border-r-2 border-transparent">
                <span className="mr-3 flex-shrink-0 h-6 w-6">📋</span>
                Needs Assessment
              </Link>
              <Link href="/vles" className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 group flex items-center px-2 py-2 text-sm font-medium border-r-2 border-transparent">
                <span className="mr-3 flex-shrink-0 h-6 w-6">👤</span>
                VLEs
              </Link>
              <Link href="/machinery" className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 group flex items-center px-2 py-2 text-sm font-medium border-r-2 border-transparent">
                <span className="mr-3 flex-shrink-0 h-6 w-6">🔧</span>
                Machinery
              </Link>
              <Link href="/analytics" className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 group flex items-center px-2 py-2 text-sm font-medium border-r-2 border-transparent">
                <span className="mr-3 flex-shrink-0 h-6 w-6">📊</span>
                Analytics
              </Link>
            </nav>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="md:pl-64">
        <div className="flex flex-col">
          {/* Top bar */}
          <div className="sticky top-0 z-10 bg-white shadow-sm border-b border-gray-200">
            <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
              <div className="flex items-center">
                <h1 className="text-2xl font-semibold text-gray-900">Villages</h1>
              </div>
              <Link
                href="/villages/new"
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
              >
                <PlusIcon className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
                Add Village
              </Link>
            </div>
          </div>

          {/* Page content */}
          <main className="flex-1">
            <div className="py-6">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Filters */}
                <div className="mb-6 bg-white shadow rounded-lg p-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <div>
                      <label htmlFor="search" className="block text-sm font-medium text-gray-700">
                        Search
                      </label>
                      <div className="mt-1 relative rounded-md shadow-sm">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
                        </div>
                        <input
                          type="text"
                          name="search"
                          id="search"
                          className="focus:ring-green-500 focus:border-green-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md"
                          placeholder="Search villages..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="status" className="block text-sm font-medium text-gray-700">
                        Status
                      </label>
                      <select
                        id="status"
                        name="status"
                        className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md"
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                      >
                        <option value="all">All Status</option>
                        <option value="Active">Active</option>
                        <option value="Assessment Pending">Assessment Pending</option>
                        <option value="Inactive">Inactive</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Villages List */}
                <div className="bg-white shadow overflow-hidden sm:rounded-md">
                  <ul className="divide-y divide-gray-200">
                    {filteredVillages.map((village) => (
                      <li key={village.id}>
                        <div className="px-4 py-4 sm:px-6">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <div className="flex-shrink-0">
                                <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                                  <MapPinIcon className="h-6 w-6 text-green-600" />
                                </div>
                              </div>
                              <div className="ml-4">
                                <div className="flex items-center">
                                  <p className="text-sm font-medium text-gray-900">{village.name}</p>
                                  <span className={`ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                    village.status === 'Active' 
                                      ? 'bg-green-100 text-green-800' 
                                      : 'bg-yellow-100 text-yellow-800'
                                  }`}>
                                    {village.status}
                                  </span>
                                </div>
                                <p className="text-sm text-gray-500">{village.district}, {village.state}</p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Link
                                href={`/villages/${village.id}`}
                                className="text-green-600 hover:text-green-900"
                              >
                                <EyeIcon className="h-5 w-5" />
                              </Link>
                              <Link
                                href={`/villages/${village.id}/edit`}
                                className="text-gray-400 hover:text-gray-600"
                              >
                                <PencilIcon className="h-5 w-5" />
                              </Link>
                            </div>
                          </div>
                          <div className="mt-2 sm:flex sm:justify-between">
                            <div className="sm:flex">
                              <p className="flex items-center text-sm text-gray-500">
                                <span className="font-medium">{village.farmers}</span> farmers
                              </p>
                              <p className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0 sm:ml-6">
                                <span className="font-medium">{village.acres}</span> acres
                              </p>
                            </div>
                            <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                              <p>Updated {village.lastUpdated}</p>
                            </div>
                          </div>
                          <div className="mt-2">
                            <div className="flex flex-wrap gap-2">
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                {village.majorCrops.join(', ')}
                              </span>
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                                {village.shgs} SHGs
                              </span>
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                                {village.fpos} FPOs
                              </span>
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
} 