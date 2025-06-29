'use client';

import { useState, useEffect } from 'react';
import { 
  Users, 
  Phone, 
  TrendingUp, 
  DollarSign, 
  CheckCircle, 
  XCircle,
  BarChart3,
  UserCheck,
  UserX
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface VLEStats {
  totalVLEs: number;
  rejectedVLEs: number;
  activeVLEs: number;
  weeklyCalls: number;
  totalServices: number;
  totalIncome: number;
  acceptanceRate: number;
  totalApplications: number;
}

interface EvaluationStats {
  totalEvaluations: number;
  criteriaStats: Record<string, any>;
  scoreDistribution: Array<{ range: string; count: number }>;
  topCriteria: Array<{ criteria: string; averageScore: number }>;
  acceptanceThreshold: number;
}

export default function Dashboard() {
  const [vleStats, setVleStats] = useState<VLEStats | null>(null);
  const [evaluationStats, setEvaluationStats] = useState<EvaluationStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [vleResponse, evalResponse] = await Promise.all([
          fetch('/api/vle-stats'),
          fetch('/api/evaluation-stats')
        ]);
        
        if (vleResponse.ok) {
          const vleData = await vleResponse.json();
          setVleStats(vleData);
        }
        
        if (evalResponse.ok) {
          const evalData = await evalResponse.json();
          setEvaluationStats(evalData);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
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
              <h1 className="text-3xl font-bold text-gray-900">VLE Management Dashboard</h1>
              <p className="text-gray-600 mt-1">Monitor VLE evaluations, performance, and progress</p>
            </div>
            <div className="flex space-x-4">
              <a
                href="/vle-progress"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                VLE Progress
              </a>
              <a
                href="/register"
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                Register Farmer
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <UserCheck className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Accepted VLEs</p>
                <p className="text-2xl font-bold text-gray-900">{vleStats?.totalVLEs || 0}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-red-100 rounded-lg">
                <UserX className="h-6 w-6 text-red-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Rejected VLEs</p>
                <p className="text-2xl font-bold text-gray-900">{vleStats?.rejectedVLEs || 0}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Acceptance Rate</p>
                <p className="text-2xl font-bold text-gray-900">{vleStats?.acceptanceRate || 0}%</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <DollarSign className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Income</p>
                <p className="text-2xl font-bold text-gray-900">₹{vleStats?.totalIncome?.toLocaleString() || 0}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Score Distribution */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">VLE Score Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={evaluationStats?.scoreDistribution || []}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="range" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#3B82F6" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Acceptance vs Rejection */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Application Status</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={[
                    { name: 'Accepted', value: vleStats?.totalVLEs || 0, color: '#10B981' },
                    { name: 'Rejected', value: vleStats?.rejectedVLEs || 0, color: '#EF4444' }
                  ]}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                >
                  {[
                    { name: 'Accepted', value: vleStats?.totalVLEs || 0, color: '#10B981' },
                    { name: 'Rejected', value: vleStats?.rejectedVLEs || 0, color: '#EF4444' }
                  ].map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Criteria Performance */}
        {evaluationStats && (
          <div className="bg-white rounded-lg shadow p-6 mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Performing Criteria</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {evaluationStats.topCriteria.map((criteria, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm font-medium text-gray-600 capitalize">{criteria.criteria}</p>
                  <p className="text-2xl font-bold text-gray-900">{criteria.averageScore}/10</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Additional Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <Phone className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Weekly Calls</p>
                <p className="text-2xl font-bold text-gray-900">{vleStats?.weeklyCalls || 0}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <BarChart3 className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Services</p>
                <p className="text-2xl font-bold text-gray-900">{vleStats?.totalServices || 0}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-purple-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Active VLEs</p>
                <p className="text-2xl font-bold text-gray-900">{vleStats?.activeVLEs || 0}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
