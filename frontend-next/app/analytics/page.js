'use client';

import { useState, useEffect } from 'react';
import {
  UserIcon,
  PhoneIcon,
  ChartBarIcon,
  CurrencyRupeeIcon,
  ArrowTrendingUpIcon,
  CalendarIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
} from '@heroicons/react/24/outline';
import { MagnifyingGlassIcon } from '@heroicons/react/24/solid';
import Link from 'next/link';

export default function AnalyticsPage() {
  const [stats, setStats] = useState(null);
  const [vles, setVLEs] = useState([]);
  const [weeklyCalls, setWeeklyCalls] = useState([]);
  const [serviceReports, setServiceReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedVLE, setSelectedVLE] = useState(null);
  const [showCallModal, setShowCallModal] = useState(false);
  const [callLoading, setCallLoading] = useState(false);

  useEffect(() => {
    fetchAnalyticsData();
  }, []);

  const fetchAnalyticsData = async (retryCount = 0) => {
    setLoading(true);
    try {
      // Fetch all analytics data with individual error handling
      const statsRes = await fetch('/api/vle-stats');
      const vlesRes = await fetch('/api/vle-list');
      const callsRes = await fetch('/api/weekly-calls');
      const servicesRes = await fetch('/api/service-reports');

      // Check if any response is not ok
      if (!statsRes.ok) {
        console.error('Stats API error:', statsRes.status, statsRes.statusText);
        const statsText = await statsRes.text();
        console.error('Stats response:', statsText);
        throw new Error(`Stats API failed: ${statsRes.status}`);
      }
      if (!vlesRes.ok) {
        console.error('VLEs API error:', vlesRes.status, vlesRes.statusText);
        const vlesText = await vlesRes.text();
        console.error('VLEs response:', vlesText);
        throw new Error(`VLEs API failed: ${vlesRes.status}`);
      }
      if (!callsRes.ok) {
        console.error('Calls API error:', callsRes.status, callsRes.statusText);
        const callsText = await callsRes.text();
        console.error('Calls response:', callsText);
        throw new Error(`Calls API failed: ${callsRes.status}`);
      }
      if (!servicesRes.ok) {
        console.error('Services API error:', servicesRes.status, servicesRes.statusText);
        const servicesText = await servicesRes.text();
        console.error('Services response:', servicesText);
        throw new Error(`Services API failed: ${servicesRes.status}`);
      }

      // Parse JSON responses
      const [statsData, vlesData, callsData, servicesData] = await Promise.all([
        statsRes.json(),
        vlesRes.json(),
        callsRes.json(),
        servicesRes.json()
      ]);

      setStats(statsData);
      setVLEs(vlesData);
      setWeeklyCalls(callsData);
      setServiceReports(servicesData);
    } catch (error) {
      console.error('Error fetching analytics data:', error);
      
      // Retry logic for network errors
      if (retryCount < 3 && (error.message.includes('Failed to fetch') || error.message.includes('NetworkError'))) {
        console.log(`Retrying... Attempt ${retryCount + 1}/3`);
        setTimeout(() => {
          fetchAnalyticsData(retryCount + 1);
        }, 1000 * (retryCount + 1)); // Exponential backoff
        return;
      }
      
      // Set default values to prevent crashes
      setStats({ totalVLEs: 0, rejectedVLEs: 0, activeVLEs: 0, weeklyCalls: 0, totalServices: 0, totalIncome: 0, acceptanceRate: 0 });
      setVLEs([]);
      setWeeklyCalls([]);
      setServiceReports([]);
      
      // Show user-friendly error message
      alert('Failed to load analytics data. Please refresh the page or try again later.');
    } finally {
      setLoading(false);
    }
  };

  const initiateWeeklyCall = async (vlePhone) => {
    setCallLoading(true);
    try {
      const response = await fetch('/api/initiate-weekly-call', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          vlePhone,
          callType: 'weekly_progress'
        }),
      });

      const result = await response.json();
      if (result.message) {
        alert(`Weekly call initiated successfully to ${vlePhone}`);
        fetchAnalyticsData(); // Refresh data
      }
    } catch (error) {
      console.error('Error initiating call:', error);
      alert('Failed to initiate weekly call');
    } finally {
      setCallLoading(false);
      setShowCallModal(false);
    }
  };

  const getDaysSinceLastCall = (lastCallDate) => {
    if (!lastCallDate) return 'Never';
    const lastCall = new Date(lastCallDate);
    const now = new Date();
    const diffTime = Math.abs(now - lastCall);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return `${diffDays} days ago`;
  };

  const getCallStatus = (daysSince) => {
    if (daysSince === 'Never') return 'overdue';
    const days = parseInt(daysSince);
    if (days > 7) return 'overdue';
    if (days > 5) return 'warning';
    return 'on-track';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'overdue': return 'text-red-600 bg-red-50';
      case 'warning': return 'text-yellow-600 bg-yellow-50';
      case 'on-track': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'overdue': return <XCircleIcon className="w-4 h-4" />;
      case 'warning': return <ExclamationTriangleIcon className="w-4 h-4" />;
      case 'on-track': return <CheckCircleIcon className="w-4 h-4" />;
      default: return <ClockIcon className="w-4 h-4" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading analytics data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">VLE Analytics Dashboard</h1>
              <p className="mt-1 text-sm text-gray-500">
                Track VLE progress, weekly calls, and performance metrics
              </p>
            </div>
            <Link
              href="/dashboard"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
            >
              Back to Dashboard
            </Link>
            <button
              onClick={() => fetchAnalyticsData()}
              disabled={loading}
              className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
            >
              {loading ? 'Loading...' : 'Refresh Data'}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              icon={<UserIcon className="w-6 h-6" />}
              title="Total VLEs"
              value={stats.totalVLEs}
              subtitle={`${stats.acceptanceRate}% acceptance rate`}
              color="blue"
            />
            <StatCard
              icon={<PhoneIcon className="w-6 h-6" />}
              title="Weekly Calls"
              value={stats.weeklyCalls}
              subtitle={`${stats.activeVLEs} active VLEs`}
              color="green"
            />
            <StatCard
              icon={<ChartBarIcon className="w-6 h-6" />}
              title="Total Services"
              value={stats.totalServices}
              subtitle="Service reports recorded"
              color="purple"
            />
            <StatCard
              icon={<CurrencyRupeeIcon className="w-6 h-6" />}
              title="Total Income"
              value={`₹${stats.totalIncome?.toLocaleString() || 0}`}
              subtitle="From all VLE activities"
              color="yellow"
            />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* VLE Progress Tracking */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">VLE Progress Tracking</h2>
              <p className="text-sm text-gray-500">Weekly call status and progress monitoring</p>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      VLE Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Last Call
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Weekly Services
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {vles.map((vle) => {
                    const daysSince = getDaysSinceLastCall(vle.lastCall);
                    const callStatus = getCallStatus(daysSince);
                    return (
                      <tr key={vle._id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">
                              {vle.answers?.[0] || vle.name || 'Unknown'}
                            </div>
                            <div className="text-sm text-gray-500">
                              {vle.village}, {vle.district}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {daysSince}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(callStatus)}`}>
                            {getStatusIcon(callStatus)}
                            <span className="ml-1 capitalize">{callStatus.replace('-', ' ')}</span>
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {vle.weeklyServices || 0} services
                          <br />
                          <span className="text-gray-500">₹{vle.weeklyIncome || 0}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <button
                            onClick={() => {
                              setSelectedVLE(vle);
                              setShowCallModal(true);
                            }}
                            disabled={callLoading}
                            className="text-blue-600 hover:text-blue-900 disabled:opacity-50"
                          >
                            {callLoading ? 'Calling...' : 'Call Now'}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Recent Service Reports */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Recent Service Reports</h2>
              <p className="text-sm text-gray-500">Latest VLE activities and income</p>
            </div>
            <div className="overflow-y-auto max-h-96">
              {serviceReports.slice(0, 10).map((report, index) => (
                <div key={index} className="px-6 py-4 border-b border-gray-100 last:border-b-0">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-900">
                        {report.vleName || 'Unknown VLE'}
                      </div>
                      <div className="text-sm text-gray-500">
                        {report.farmers?.length || 0} farmers served
                      </div>
                      <div className="text-xs text-gray-400">
                        {new Date(report.timestamp).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-green-600">
                        ₹{report.totalIncome || 0}
                      </div>
                      <div className="text-xs text-gray-500">
                        {report.farmers?.[0]?.service || 'Service'}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Weekly Call History */}
        <div className="mt-8 bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Weekly Call History</h2>
            <p className="text-sm text-gray-500">Complete record of all weekly calls made</p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    VLE Phone
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Call Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Timestamp
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {weeklyCalls.map((call, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      +91 {call.vlePhone}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {call.callType}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        call.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {call.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(call.timestamp).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Call Modal */}
      {showCallModal && selectedVLE && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3 text-center">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Initiate Weekly Call
              </h3>
              <div className="text-sm text-gray-500 mb-4">
                <p><strong>VLE:</strong> {selectedVLE.answers?.[0] || selectedVLE.name}</p>
                <p><strong>Phone:</strong> +91 {selectedVLE.phone}</p>
                <p><strong>Village:</strong> {selectedVLE.village}, {selectedVLE.district}</p>
              </div>
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowCallModal(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
                >
                  Cancel
                </button>
                <button
                  onClick={() => initiateWeeklyCall(selectedVLE.phone)}
                  disabled={callLoading}
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:opacity-50"
                >
                  {callLoading ? 'Initiating...' : 'Start Call'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ icon, title, value, subtitle, color }) {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    purple: 'bg-purple-50 text-purple-600',
    yellow: 'bg-yellow-50 text-yellow-600',
  };

  return (
    <div className="bg-white overflow-hidden shadow rounded-lg">
      <div className="p-5">
        <div className="flex items-center">
          <div className={`flex-shrink-0 rounded-md p-3 ${colorClasses[color]}`}>
            {icon}
          </div>
          <div className="ml-5 w-0 flex-1">
            <dl>
              <dt className="text-sm font-medium text-gray-500 truncate">{title}</dt>
              <dd className="text-lg font-medium text-gray-900">{value}</dd>
              <dd className="text-sm text-gray-500">{subtitle}</dd>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
} 