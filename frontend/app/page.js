'use client';

import { useState } from 'react';
import { 
  HomeIcon, 
  UserGroupIcon, 
  ClipboardDocumentListIcon,
  UserIcon,
  CogIcon,
  ChartBarIcon,
  MapPinIcon,
  WrenchScrewdriverIcon
} from '@heroicons/react/24/outline';
import Link from 'next/link';

const navigation = [
  { name: 'Dashboard', href: '/', icon: HomeIcon, current: true },
  { name: 'Villages', href: '/villages', icon: MapPinIcon, current: false },
  { name: 'Needs Assessment', href: '/needs-assessment', icon: ClipboardDocumentListIcon, current: false },
  { name: 'VLEs', href: '/vles', icon: UserIcon, current: false },
  { name: 'Machinery', href: '/machinery', icon: WrenchScrewdriverIcon, current: false },
  { name: 'Analytics', href: '/analytics', icon: ChartBarIcon, current: false },
];

const stats = [
  { name: 'Total Villages', value: '24', change: '+2', changeType: 'positive' },
  { name: 'Active VLEs', value: '18', change: '+3', changeType: 'positive' },
  { name: 'Machines Deployed', value: '45', change: '+5', changeType: 'positive' },
  { name: 'Farmers Served', value: '1,247', change: '+89', changeType: 'positive' },
];

const recentActivities = [
  { id: 1, type: 'Village Added', description: 'New village "Ratapani" added to the system', time: '2 hours ago' },
  { id: 2, type: 'VLE Onboarded', description: 'Rajesh Kumar onboarded as VLE in Bhopal district', time: '4 hours ago' },
  { id: 3, type: 'Machine Rental', description: 'Tractor rental recorded for farmer ID 1234', time: '6 hours ago' },
  { id: 4, type: 'Needs Assessment', description: 'Assessment completed for Ratapani village', time: '1 day ago' },
];

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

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
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`${
                    item.current
                      ? 'bg-green-50 border-green-200 text-green-700'
                      : 'border-transparent text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  } group flex items-center px-2 py-2 text-sm font-medium border-r-2`}
                >
                  <item.icon
                    className={`${
                      item.current ? 'text-green-500' : 'text-gray-400 group-hover:text-gray-500'
                    } mr-3 flex-shrink-0 h-6 w-6`}
                    aria-hidden="true"
                  />
                  {item.name}
                </Link>
              ))}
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
                <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center">
                    <UserGroupIcon className="h-5 w-5 text-green-600" />
                  </div>
                  <span className="text-sm text-gray-700">Admin</span>
                </div>
              </div>
            </div>
          </div>

          {/* Page content */}
          <main className="flex-1">
            <div className="py-6">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Stats */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {stats.map((item) => (
                    <div
                      key={item.name}
                      className="relative overflow-hidden rounded-lg bg-white px-4 py-5 shadow sm:px-6"
                    >
                      <dt>
                        <div className="absolute rounded-md bg-green-500 p-3">
                          <UserGroupIcon className="h-6 w-6 text-white" aria-hidden="true" />
                        </div>
                        <p className="ml-16 truncate text-sm font-medium text-gray-500">{item.name}</p>
                      </dt>
                      <dd className="ml-16 flex items-baseline">
                        <p className="text-2xl font-semibold text-gray-900">{item.value}</p>
                        <p className={`ml-2 flex items-baseline text-sm font-semibold ${
                          item.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {item.change}
                        </p>
                      </dd>
                    </div>
                  ))}
                </div>

                {/* Recent Activities */}
                <div className="mt-8">
                  <div className="bg-white shadow rounded-lg">
                    <div className="px-4 py-5 sm:p-6">
                      <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                        Recent Activities
                      </h3>
                      <div className="flow-root">
                        <ul className="-mb-8">
                          {recentActivities.map((activity, activityIdx) => (
                            <li key={activity.id}>
                              <div className="relative pb-8">
                                {activityIdx !== recentActivities.length - 1 ? (
                                  <span
                                    className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200"
                                    aria-hidden="true"
                                  />
                                ) : null}
                                <div className="relative flex space-x-3">
                                  <div>
                                    <span className="h-8 w-8 rounded-full bg-green-500 flex items-center justify-center ring-8 ring-white">
                                      <UserGroupIcon className="h-5 w-5 text-white" aria-hidden="true" />
                                    </span>
                                  </div>
                                  <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                                    <div>
                                      <p className="text-sm text-gray-500">
                                        {activity.description}
                                      </p>
                                    </div>
                                    <div className="text-right text-sm whitespace-nowrap text-gray-500">
                                      <time>{activity.time}</time>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <div className="bg-white overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                      <div className="flex items-center">
                        <div className="flex-shrink-0">
                          <MapPinIcon className="h-6 w-6 text-gray-400" />
                        </div>
                        <div className="ml-5 w-0 flex-1">
                          <dl>
                            <dt className="text-sm font-medium text-gray-500 truncate">
                              Add New Village
                            </dt>
                            <dd>
                              <div className="text-lg font-medium text-gray-900">
                                Collect village data and identify potential
                              </div>
                            </dd>
                          </dl>
                        </div>
                      </div>
                    </div>
                    <div className="bg-gray-50 px-5 py-3">
                      <div className="text-sm">
                        <Link href="/villages/new" className="font-medium text-green-700 hover:text-green-500">
                          Add Village →
                        </Link>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                      <div className="flex items-center">
                        <div className="flex-shrink-0">
                          <UserIcon className="h-6 w-6 text-gray-400" />
                        </div>
                        <div className="ml-5 w-0 flex-1">
                          <dl>
                            <dt className="text-sm font-medium text-gray-500 truncate">
                              Onboard VLE
                            </dt>
                            <dd>
                              <div className="text-lg font-medium text-gray-900">
                                Register new Village Level Entrepreneur
                              </div>
                            </dd>
                          </dl>
                        </div>
                      </div>
                    </div>
                    <div className="bg-gray-50 px-5 py-3">
                      <div className="text-sm">
                        <Link href="/vles/new" className="font-medium text-green-700 hover:text-green-500">
                          Add VLE →
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
