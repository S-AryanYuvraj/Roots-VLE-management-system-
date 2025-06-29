'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { use } from 'react';
import { ClipboardDocumentListIcon, CheckCircleIcon, ExclamationCircleIcon } from '@heroicons/react/24/outline';

const defaultOptions = {
  landPreparation: [
    'No major problems',
    'Unavailability of tractor during the season',
  ],
  sowing: [
    'No machine for paddy plantation',
    'Machine to sow Millets',
  ],
  weeding: [
    'Need of spray machine to improve efficiency',
    'Need of weeding machine',
  ],
  harvesting: [
    'Unavailability of harvester',
    'Unavailability of labour in the season',
  ],
  other: [
    'Requirement of nursery',
  ],
};

const defaultQuestions = [
  { key: 'landPreparation', label: 'Land Preparation Problems', options: defaultOptions.landPreparation, icon: '🚜' },
  { key: 'sowing', label: 'Sowing Problems', options: defaultOptions.sowing, icon: '🌱' },
  { key: 'weeding', label: 'Weeding and Hoeing Problems', options: defaultOptions.weeding, icon: '🧑‍🌾' },
  { key: 'harvesting', label: 'Harvesting Problems', options: defaultOptions.harvesting, icon: '🌾' },
  { key: 'other', label: 'Other Needs', options: defaultOptions.other, icon: '➕' },
];

export default function NeedsAssessmentFormPage({ params }) {
  const { villageId } = use(params);
  const router = useRouter();
  const [answers, setAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleChange = (key, value) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage('');
    setError('');
    try {
      const res = await fetch('/api/assessments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ villageId, answers }),
      });
      const data = await res.json();
      if (data.success) {
        setMessage('Assessment submitted successfully!');
        setTimeout(() => router.push('/needs-assessment'), 1200);
      } else {
        setError(data.message || 'Submission failed');
      }
    } catch (err) {
      setError('Submission failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex flex-col items-center justify-center py-8 px-2">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8 relative">
        <div className="flex items-center mb-6">
          <ClipboardDocumentListIcon className="h-8 w-8 text-blue-600 mr-3" />
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Needs Assessment for <span className="capitalize">{villageId}</span></h1>
        </div>
        <form onSubmit={handleSubmit} className="space-y-8">
          {defaultQuestions.map((q) => (
            <div key={q.key} className="mb-2">
              <div className="flex items-center mb-2">
                <span className="text-2xl mr-2">{q.icon}</span>
                <label className="block font-semibold text-lg text-gray-800">{q.label}</label>
              </div>
              <select
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-900 bg-gray-50 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
                value={answers[q.key] || ''}
                onChange={(e) => handleChange(q.key, e.target.value)}
                required
              >
                <option value="">Select a problem</option>
                {q.options.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>
          ))}
          <button
            type="submit"
            className="w-full flex justify-center items-center gap-2 py-3 px-6 rounded-lg bg-blue-600 text-white font-semibold text-lg shadow hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 transition disabled:opacity-60 disabled:cursor-not-allowed"
            disabled={submitting}
          >
            {submitting ? 'Submitting...' : 'Submit Assessment'}
          </button>
          {message && (
            <div className="mt-4 flex items-center justify-center text-green-700 font-semibold bg-green-50 border border-green-200 rounded-lg p-3">
              <CheckCircleIcon className="h-6 w-6 mr-2 text-green-600" />
              {message}
            </div>
          )}
          {error && (
            <div className="mt-4 flex items-center justify-center text-red-700 font-semibold bg-red-50 border border-red-200 rounded-lg p-3">
              <ExclamationCircleIcon className="h-6 w-6 mr-2 text-red-600" />
              {error}
            </div>
          )}
        </form>
      </div>
    </div>
  );
} 