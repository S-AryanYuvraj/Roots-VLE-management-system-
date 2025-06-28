'use client';

import { useState } from 'react';
import {
  UserIcon,
  PlusIcon,
  MagnifyingGlassIcon,
  EyeIcon,
  PencilIcon,
  ChartBarIcon,
  CurrencyRupeeIcon,
  ArrowTrendingUpIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';

// Sample VLE data (would be replaced with database/API data)
const vles = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    village: 'Ratapani',
    district: 'Bhopal',
    phone: '+91 98765 43210',
    email: 'rajesh.kumar@email.com',
    machines: ['Tractor', 'Sprayer', 'Harvester'],
    status: 'Active',
    farmersServed: 45,
    totalEarnings: 125000,
    lastActivity: '2024-01-15',
    performance: 'Excellent'
  },
  {
    id: 2,
    name: 'Priya Sharma',
    village: 'Kolar',
    district: 'Bhopal',
    phone: '+91 98765 43211',
    email: 'priya.sharma@email.com',
    machines: ['Tractor', 'Seeder'],
    status: 'Active',
    farmersServed: 32,
    totalEarnings: 89000,
    lastActivity: '2024-01-14',
    performance: 'Good'
  },
  {
    id: 3,
    name: 'Amit Patel',
    village: 'Sehore',
    district: 'Sehore',
    phone: '+91 98765 43212',
    email: 'amit.patel@email.com',
    machines: ['Tractor'],
    status: 'Training',
    farmersServed: 0,
    totalEarnings: 0,
    lastActivity: '2024-01-10',
    performance: 'Pending'
  }
  
];

export default function VLEsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortKey, setSortKey] = useState('');

  // Filter and sort VLE list
  const filteredVLEs = vles
    .filter((vle) => {
      const matchesSearch =
        vle.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vle.village.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = filterStatus === 'all' || vle.status === filterStatus;
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      if (sortKey === 'earnings') return b.totalEarnings - a.totalEarnings;
      if (sortKey === 'farmers') return b.farmersServed - a.farmersServed;
      return 0;
    });

  const getPerformanceColor = (performance) => {
    switch (performance) {
      case 'Excellent': return 'bg-green-100 text-green-800';
      case 'Good': return 'bg-blue-100 text-blue-800';
      case 'Average': return 'bg-yellow-100 text-yellow-800';
      case 'Poor': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Training': return 'bg-yellow-100 text-yellow-800';
      case 'Inactive': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <div className="md:pl-64">
        <div className="flex flex-col">
          <div className="sticky top-0 z-10 bg-white shadow-sm border-b border-gray-200">
            <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
              <h1 className="text-2xl font-semibold text-gray-900">Village Level Entrepreneurs (VLEs)</h1>
              <Link
                href="/vles/new"
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700"
              >
                <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
                Onboard VLE
              </Link>
            </div>
          </div>

          <main className="flex-1">
            <div className="py-6">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Stat Cards */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 mb-6">
                  <div className="bg-white p-5 shadow rounded-lg">
                    <div className="flex items-center">
                      <UserIcon className="h-6 w-6 text-gray-400" />
                      <div className="ml-4">
                        <p className="text-sm text-gray-500">Total VLEs</p>
                        <p className="text-xl font-semibold text-gray-900">{vles.length}</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white p-5 shadow rounded-lg">
                    <div className="flex items-center">
                      <ChartBarIcon className="h-6 w-6 text-gray-400" />
                      <div className="ml-4">
                        <p className="text-sm text-gray-500">Total Farmers Served</p>
                        <p className="text-xl font-semibold text-gray-900">{vles.reduce((sum, v) => sum + v.farmersServed, 0)}</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white p-5 shadow rounded-lg">
                    <div className="flex items-center">
                      <CurrencyRupeeIcon className="h-6 w-6 text-gray-400" />
                      <div className="ml-4">
                        <p className="text-sm text-gray-500">Total Earnings</p>
                        <p className="text-xl font-semibold text-gray-900">₹{vles.reduce((sum, v) => sum + v.totalEarnings, 0).toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Filters and Sorting */}
                <div className="mb-6 bg-white shadow rounded-lg p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Search</label>
                    <div className="mt-1 relative">
                      <input
                        type="text"
                        className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm"
                        placeholder="Search VLEs..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Status</label>
                    <select
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm"
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                    >
                      <option value="all">All Status</option>
                      <option value="Active">Active</option>
                      <option value="Training">Training</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Sort By</label>
                    <select
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm"
                      value={sortKey}
                      onChange={(e) => setSortKey(e.target.value)}
                    >
                      <option value="">Default</option>
                      <option value="earnings">Highest Earnings</option>
                      <option value="farmers">Most Farmers Served</option>
                    </select>
                  </div>
                  <div className="flex items-end">
                    <Link href="/analytics?view=vles" className="text-sm text-green-700 underline">
                      📊 View VLE Analytics
                    </Link>
                  </div>
                </div>

                {/* VLE List */}
                <div className="bg-white shadow overflow-hidden sm:rounded-md">
                  <ul className="divide-y divide-gray-200">
                    {filteredVLEs.map((vle) => (
                      <li key={vle.id} className="cursor-pointer hover:bg-gray-50">
                        <Link href={`/vles/${vle.id}`}> {/* Navigate to VLE profile */}
                          <div className="px-4 py-4 sm:px-6">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center">
                                <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                                  <UserIcon className="h-6 w-6 text-green-600" />
                                </div>
                                <div className="ml-4">
                                  <p className="text-sm font-medium text-gray-900">{vle.name}</p>
                                  <div className="flex gap-2 mt-1">
                                    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(vle.status)}`}>{vle.status}</span>
                                    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${getPerformanceColor(vle.performance)}`}>{vle.performance}</span>
                                  </div>
                                  <p className="text-sm text-gray-500">{vle.village}, {vle.district}</p>
                                  <p className="text-sm text-gray-500">{vle.phone} • {vle.email}</p>
                                </div>
                              </div>
                              <ArrowTrendingUpIcon className="h-5 w-5 text-gray-400" />
                            </div>
                            <div className="mt-2 flex justify-between text-sm text-gray-600">
                              <div className="flex gap-6">
                                <span>{vle.farmersServed} farmers served</span>
                                <span>₹{vle.totalEarnings.toLocaleString()} earnings</span>
                                <span>{vle.machines.length} machines</span>
                              </div>
                              <p>Last active: {vle.lastActivity}</p>
                            </div>
                            <div className="mt-2 flex flex-wrap gap-2">
                              {vle.machines.map((m, i) => (
                                <span key={i} className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">{m}</span>
                              ))}
                            </div>
                          </div>
                        </Link>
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
