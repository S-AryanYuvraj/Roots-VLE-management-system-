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
  WrenchScrewdriverIcon,
  ArrowRightOnRectangleIcon,
  UsersIcon
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import { useAuth } from '../../lib/authContext.js';
import ProtectedRoute from '../../components/ProtectedRoute.js';

function getNavigation(role) {
  if (role === 'admin') {
    return [
      { name: 'Dashboard', href: '/dashboard', icon: HomeIcon, current: true },
      { name: 'Villages', href: '/villages', icon: MapPinIcon, current: false },
      { name: 'Needs Assessment', href: '/needs-assessment', icon: ClipboardDocumentListIcon, current: false },
      { name: 'VLEs', icon: UserIcon, href: '/vles', current: false },
      { name: 'Machinery', href: '/machinery', icon: WrenchScrewdriverIcon, current: false },
      { name: 'Analytics', href: '/analytics', icon: ChartBarIcon, current: false },
      { name: 'Users Database', href: '/admin/users', icon: UsersIcon, current: false },
    ];
  } else {
    return [
      { name: 'Dashboard', href: '/dashboard', icon: HomeIcon, current: true },
      { name: 'Villages', href: '/villages', icon: MapPinIcon, current: false },
      { name: 'Needs Assessment', href: '/needs-assessment', icon: ClipboardDocumentListIcon, current: false },
      { name: 'VLEs', href: '/vles', icon: UserIcon, current: false },
    ];
  }
}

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

function DashboardContent() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { user, logout } = useAuth();

  const navigation = getNavigation(user?.role);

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
            
            {/* Logout Button in Sidebar */}
            <div className="px-2 py-4">
              <button
                onClick={logout}
                className="w-full group flex items-center px-2 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-md"
              >
                <ArrowRightOnRectangleIcon className="mr-3 flex-shrink-0 h-6 w-6 text-gray-400 group-hover:text-gray-500" />
                Logout
              </button>
            </div>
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
                {/* User Menu */}
                <div className="relative">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center space-x-2 text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                  >
                    <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center">
                      <UserGroupIcon className="h-5 w-5 text-green-600" />
                    </div>
                    <span className="text-gray-700">{user.firstName} {user.lastName}</span>
                  </button>

                  {/* Dropdown Menu */}
                  {showUserMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                      <div className="px-4 py-2 text-sm text-gray-700 border-b border-gray-100">
                        <div className="font-medium">{user.firstName} {user.lastName}</div>
                        <div className="text-gray-500">{user.email}</div>
                        <div className="text-gray-500 capitalize">{user.role}</div>
                      </div>
                      <button
                        onClick={logout}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
                      >
                        <ArrowRightOnRectangleIcon className="h-4 w-4 mr-2" />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Page content */}
          <main className="flex-1">
            <div className="py-6">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Welcome Message */}
                <div className="mb-8">
                  <h2 className="text-xl font-semibold text-gray-900">
                    Welcome back, {user.firstName}!
                  </h2>
                  <p className="text-gray-600">
                    Here's what's happening with your rural development projects.
                  </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {stats.map((item) => (
                    <div
                      key={item.name}
                      className="relative overflow-hidden rounded-lg bg-white px-4 py-5 shadow sm:px-6"
                    >
                      <dt>
                        <div className="absolute rounded-md bg-green-500 p-3">
                          <ChartBarIcon className="h-6 w-6 text-white" aria-hidden="true" />
                        </div>
                        <p className="ml-16 truncate text-sm font-medium text-gray-500">{item.name}</p>
                      </dt>
                      <dd className="ml-16 flex items-baseline pb-6 sm:pb-7">
                        <p className="text-2xl font-semibold text-gray-900">{item.value}</p>
                        <p
                          className={`ml-2 flex items-baseline text-sm font-semibold ${
                            item.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                          }`}
                        >
                          {item.change}
                        </p>
                      </dd>
                    </div>
                  ))}
                </div>

                {/* Recent Activities */}
                <div className="mt-8">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Activities</h3>
                  <div className="bg-white shadow overflow-hidden sm:rounded-md">
                    <ul className="divide-y divide-gray-200">
                      {recentActivities.map((activity) => (
                        <li key={activity.id}>
                          <div className="px-4 py-4 sm:px-6">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center">
                                <div className="flex-shrink-0">
                                  <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center">
                                    <ChartBarIcon className="h-5 w-5 text-green-600" />
                                  </div>
                                </div>
                                <div className="ml-4">
                                  <div className="text-sm font-medium text-gray-900">{activity.type}</div>
                                  <div className="text-sm text-gray-500">{activity.description}</div>
                                </div>
                              </div>
                              <div className="text-sm text-gray-500">{activity.time}</div>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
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

export default function Dashboard() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
} 