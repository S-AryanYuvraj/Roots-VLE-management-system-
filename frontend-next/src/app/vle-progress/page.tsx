'use client';

import { useState, useEffect } from 'react';
import { 
  Users, 
  Phone, 
  TrendingUp, 
  DollarSign, 
  Calendar,
  Star,
  Activity,
  Target
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface VLE {
  _id: string;
  phone: string;
  answers: string[];
  evaluation: {
    percentage: number;
    status: string;
    scores: Record<string, any>;
  };
  lastCall: string | null;
  weeklyServices: number;
  weeklyIncome: number;
  evaluationScore: number;
  timestamp: string;
}

export default function VLEProgress() {
  const [vles, setVles] = useState<VLE[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedVLE, setSelectedVLE] = useState<VLE | null>(null);

  useEffect(() => {
    const fetchVLEs = async () => {
      try {
        const response = await fetch('/api/vle-list');
        if (response.ok) {
          const data = await response.json();
          setVles(data);
        }
      } catch (error) {
        console.error('Error fetching VLEs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchVLEs();
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const getStatusColor = (status: string) => {
    return status === 'accepted' ? 'text-green-600' : 'text-red-600';
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading VLE progress...</p>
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
              <h1 className="text-3xl font-bold text-gray-900">VLE Progress Monitoring</h1>
              <p className="text-gray-600 mt-1">Track VLE performance and weekly activities</p>
            </div>
            <a
              href="/"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Back to Dashboard
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total VLEs</p>
                <p className="text-2xl font-bold text-gray-900">{vles.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <Activity className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Active VLEs</p>
                <p className="text-2xl font-bold text-gray-900">
                  {vles.filter(vle => vle.lastCall).length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Target className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Avg Score</p>
                <p className="text-2xl font-bold text-gray-900">
                  {vles.length > 0 
                    ? Math.round(vles.reduce((sum, vle) => sum + vle.evaluationScore, 0) / vles.length)
                    : 0}%
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <DollarSign className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Income</p>
                <p className="text-2xl font-bold text-gray-900">
                  ₹{vles.reduce((sum, vle) => sum + vle.weeklyIncome, 0).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* VLE List */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">VLE Performance Overview</h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    VLE Details
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Evaluation Score
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Last Call
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Weekly Services
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Weekly Income
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {vles.map((vle) => (
                  <tr 
                    key={vle._id} 
                    className="hover:bg-gray-50 cursor-pointer"
                    onClick={() => setSelectedVLE(vle)}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {vle.phone.replace('+91', '')}
                        </div>
                        <div className="text-sm text-gray-500">
                          Joined {formatDate(vle.timestamp)}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Star className={`h-4 w-4 mr-2 ${getScoreColor(vle.evaluationScore)}`} />
                        <span className={`text-sm font-medium ${getScoreColor(vle.evaluationScore)}`}>
                          {vle.evaluationScore}%
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {vle.lastCall ? formatDate(vle.lastCall) : 'No calls yet'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {vle.weeklyServices}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      ₹{vle.weeklyIncome.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(vle.evaluation.status)}`}>
                        {vle.evaluation.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* VLE Detail Modal */}
        {selectedVLE && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
              <div className="mt-3">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-medium text-gray-900">VLE Details</h3>
                  <button
                    onClick={() => setSelectedVLE(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-900">Phone Number</h4>
                    <p className="text-gray-600">{selectedVLE.phone}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-900">Evaluation Details</h4>
                    <div className="grid grid-cols-2 gap-4 mt-2">
                      <div>
                        <p className="text-sm text-gray-600">Overall Score</p>
                        <p className={`font-semibold ${getScoreColor(selectedVLE.evaluationScore)}`}>
                          {selectedVLE.evaluationScore}%
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Status</p>
                        <p className={`font-semibold ${getStatusColor(selectedVLE.evaluation.status)}`}>
                          {selectedVLE.evaluation.status}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-900">Performance Metrics</h4>
                    <div className="grid grid-cols-2 gap-4 mt-2">
                      <div>
                        <p className="text-sm text-gray-600">Weekly Services</p>
                        <p className="font-semibold text-gray-900">{selectedVLE.weeklyServices}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Weekly Income</p>
                        <p className="font-semibold text-gray-900">₹{selectedVLE.weeklyIncome.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-900">Criteria Scores</h4>
                    <div className="mt-2 space-y-2">
                      {Object.entries(selectedVLE.evaluation.scores || {}).map(([criteria, data]: [string, any]) => (
                        <div key={criteria} className="flex justify-between items-center">
                          <span className="text-sm text-gray-600 capitalize">
                            {criteria.replace(/([A-Z])/g, ' $1').toLowerCase()}
                          </span>
                          <span className="text-sm font-medium text-gray-900">
                            {data.score}/10
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
} 