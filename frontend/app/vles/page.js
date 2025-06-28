'use client';

import { useState } from 'react';
import { 
  UserIcon, 
  PlusIcon, 
  MagnifyingGlassIcon,
  EyeIcon,
  PencilIcon,
  ChartBarIcon,
  AcademicCapIcon,
  CurrencyRupeeIcon
} from '@heroicons/react/24/outline';
import Link from 'next/link';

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
    trainingCompleted: true,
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
    trainingCompleted: true,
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
    trainingCompleted: false,
    lastActivity: '2024-01-10',
    performance: 'Pending'
  }
];

export default function VLEsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredVLEs = vles.filter(vle => {
    const matchesSearch = vle.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vle.village.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || vle.status === filterStatus;
    return matchesSearch && matchesFilter;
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
              <Link href="/villages" className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 group flex items-center px-2 py-2 text-sm font-medium border-r-2 border-transparent">
                <span className="mr-3 flex-shrink-0 h-6 w-6">📍</span>
                Villages
              </Link>
              <Link href="/needs-assessment" className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 group flex items-center px-2 py-2 text-sm font-medium border-r-2 border-transparent">
                <span className="mr-3 flex-shrink-0 h-6 w-6">📋</span>
                Needs Assessment
              </Link>
              <Link href="/vles" className="bg-green-50 border-green-200 text-green-700 group flex items-center px-2 py-2 text-sm font-medium border-r-2">
                <UserIcon className="mr-3 flex-shrink-0 h-6 w-6 text-green-500" />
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
                <h1 className="text-2xl font-semibold text-gray-900">Village Level Entrepreneurs (VLEs)</h1>
              </div>
              <Link
                href="/vles/new"
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
              >
                <PlusIcon className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
                Onboard VLE
              </Link>
            </div>
          </div>

          {/* Page content */}
          <main className="flex-1">
            <div className="py-6">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Stats */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-6">
                  <div className="bg-white overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                      <div className="flex items-center">
                        <div className="flex-shrink-0">
                          <UserIcon className="h-6 w-6 text-gray-400" />
                        </div>
                        <div className="ml-5 w-0 flex-1">
                          <dl>
                            <dt className="text-sm font-medium text-gray-500 truncate">Total VLEs</dt>
                            <dd className="text-lg font-medium text-gray-900">{vles.length}</dd>
                          </dl>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                      <div className="flex items-center">
                        <div className="flex-shrink-0">
                          <AcademicCapIcon className="h-6 w-6 text-gray-400" />
                        </div>
                        <div className="ml-5 w-0 flex-1">
                          <dl>
                            <dt className="text-sm font-medium text-gray-500 truncate">Trained VLEs</dt>
                            <dd className="text-lg font-medium text-gray-900">{vles.filter(v => v.trainingCompleted).length}</dd>
                          </dl>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                      <div className="flex items-center">
                        <div className="flex-shrink-0">
                          <ChartBarIcon className="h-6 w-6 text-gray-400" />
                        </div>
                        <div className="ml-5 w-0 flex-1">
                          <dl>
                            <dt className="text-sm font-medium text-gray-500 truncate">Total Farmers Served</dt>
                            <dd className="text-lg font-medium text-gray-900">{vles.reduce((sum, v) => sum + v.farmersServed, 0)}</dd>
                          </dl>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                      <div className="flex items-center">
                        <div className="flex-shrink-0">
                          <CurrencyRupeeIcon className="h-6 w-6 text-gray-400" />
                        </div>
                        <div className="ml-5 w-0 flex-1">
                          <dl>
                            <dt className="text-sm font-medium text-gray-500 truncate">Total Earnings</dt>
                            <dd className="text-lg font-medium text-gray-900">₹{vles.reduce((sum, v) => sum + v.totalEarnings, 0).toLocaleString()}</dd>
                          </dl>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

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
                          placeholder="Search VLEs..."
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
                        <option value="Training">Training</option>
                        <option value="Inactive">Inactive</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* VLEs List */}
                <div className="bg-white shadow overflow-hidden sm:rounded-md">
                  <ul className="divide-y divide-gray-200">
                    {filteredVLEs.map((vle) => (
                      <li key={vle.id}>
                        <div className="px-4 py-4 sm:px-6">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <div className="flex-shrink-0">
                                <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                                  <UserIcon className="h-6 w-6 text-green-600" />
                                </div>
                              </div>
                              <div className="ml-4">
                                <div className="flex items-center">
                                  <p className="text-sm font-medium text-gray-900">{vle.name}</p>
                                  <span className={`ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(vle.status)}`}>
                                    {vle.status}
                                  </span>
                                  <span className={`ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPerformanceColor(vle.performance)}`}>
                                    {vle.performance}
                                  </span>
                                </div>
                                <p className="text-sm text-gray-500">{vle.village}, {vle.district}</p>
                                <p className="text-sm text-gray-500">{vle.phone} • {vle.email}</p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Link
                                href={`/vles/${vle.id}`}
                                className="text-green-600 hover:text-green-900"
                              >
                                <EyeIcon className="h-5 w-5" />
                              </Link>
                              <Link
                                href={`/vles/${vle.id}/edit`}
                                className="text-gray-400 hover:text-gray-600"
                              >
                                <PencilIcon className="h-5 w-5" />
                              </Link>
                            </div>
                          </div>
                          <div className="mt-2 sm:flex sm:justify-between">
                            <div className="sm:flex">
                              <p className="flex items-center text-sm text-gray-500">
                                <span className="font-medium">{vle.farmersServed}</span> farmers served
                              </p>
                              <p className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0 sm:ml-6">
                                <span className="font-medium">₹{vle.totalEarnings.toLocaleString()}</span> total earnings
                              </p>
                              <p className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0 sm:ml-6">
                                <span className="font-medium">{vle.machines.length}</span> machines
                              </p>
                            </div>
                            <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                              <p>Last activity: {vle.lastActivity}</p>
                            </div>
                          </div>
                          <div className="mt-2">
                            <div className="flex flex-wrap gap-2">
                              {vle.machines.map((machine, index) => (
                                <span key={index} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                  {machine}
                                </span>
                              ))}
                              {vle.trainingCompleted && (
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                  Trained
                                </span>
                              )}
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