'use client';

import { useState } from 'react';
import { UserPlus, Phone, MapPin, Calendar, CheckCircle } from 'lucide-react';

// Madhya Pradesh Districts and Villages Data
const mpDistricts = [
  'Bhopal',
  'Indore', 
  'Jabalpur',
  'Gwalior',
  'Ujjain',
  'Sagar',
  'Rewa',
  'Satna',
  'Ratlam',
  'Dewas',
  'Shahdol',
  'Sidhi',
  'Chhindwara',
  'Hoshangabad',
  'Betul',
  'Vidisha',
  'Raisen',
  'Sehore',
  'Rajgarh',
  'Shajapur',
  'Mandsaur',
  'Neemuch',
  'Dhar',
  'Jhabua',
  'Alirajpur',
  'Barwani',
  'Khargone',
  'Khandwa',
  'Burhanpur',
  'Harda',
  'Narsinghpur',
  'Damoh',
  'Panna',
  'Tikamgarh',
  'Chhatarpur',
  'Datia',
  'Shivpuri',
  'Guna',
  'Ashoknagar',
  'Sheopur',
  'Morena',
  'Bhind',
  'Katni',
  'Singrauli',
  'Anuppur',
  'Umaria',
  'Balaghat',
  'Mandla',
  'Dindori',
  'Agar Malwa',
  'Niwari'
];

// Sample villages for major districts (you can expand this)
const villageData = {
  'Bhopal': [
    'Berasia',
    'Huzur',
    'Phanda',
    'Kolar',
    'Berasia',
    'Phanda',
    'Kolar',
    'Huzur',
    'Berasia',
    'Phanda'
  ],
  'Indore': [
    'Depalpur',
    'Mhow',
    'Sanwer',
    'Hatod',
    'Depalpur',
    'Mhow',
    'Sanwer',
    'Hatod',
    'Depalpur',
    'Mhow'
  ],
  'Jabalpur': [
    'Sihora',
    'Patan',
    'Kundam',
    'Shahpura',
    'Sihora',
    'Patan',
    'Kundam',
    'Shahpura',
    'Sihora',
    'Patan'
  ],
  'Gwalior': [
    'Dabra',
    'Bhitarwar',
    'Ghatigaon',
    'Karera',
    'Dabra',
    'Bhitarwar',
    'Ghatigaon',
    'Karera',
    'Dabra',
    'Bhitarwar'
  ],
  'Ujjain': [
    'Mahidpur',
    'Ghatiya',
    'Badnagar',
    'Khachrod',
    'Mahidpur',
    'Ghatiya',
    'Badnagar',
    'Khachrod',
    'Mahidpur',
    'Ghatiya'
  ],
  'Sagar': [
    'Bina',
    'Khurai',
    'Rahatgarh',
    'Deori',
    'Bina',
    'Khurai',
    'Rahatgarh',
    'Deori',
    'Bina',
    'Khurai'
  ],
  'Rewa': [
    'Gurh',
    'Mauganj',
    'Hanumana',
    'Teonthar',
    'Gurh',
    'Mauganj',
    'Hanumana',
    'Teonthar',
    'Gurh',
    'Mauganj'
  ],
  'Satna': [
    'Amarpatan',
    'Raghurajnagar',
    'Maihar',
    'Nagod',
    'Amarpatan',
    'Raghurajnagar',
    'Maihar',
    'Nagod',
    'Amarpatan',
    'Raghurajnagar'
  ],
  'Ratlam': [
    'Sailana',
    'Bajna',
    'Piploda',
    'Jaora',
    'Sailana',
    'Bajna',
    'Piploda',
    'Jaora',
    'Sailana',
    'Bajna'
  ],
  'Dewas': [
    'Kannod',
    'Tonk Khurd',
    'Bagli',
    'Khategaon',
    'Kannod',
    'Tonk Khurd',
    'Bagli',
    'Khategaon',
    'Kannod',
    'Tonk Khurd'
  ]
};

export default function RegisterFarmer() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    village: '',
    district: '',
    state: 'Madhya Pradesh',
    age: '',
    education: '',
    landOwnership: '',
    category: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Get villages for selected district
  const getVillagesForDistrict = (district: string) => {
    return villageData[district as keyof typeof villageData] || [];
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/register-farmer', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSuccess(true);
        setFormData({
          name: '',
          phone: '',
          village: '',
          district: '',
          state: 'Madhya Pradesh',
          age: '',
          education: '',
          landOwnership: '',
          category: ''
        });
      } else {
        alert('Registration failed. Please try again.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Reset village when district changes
    if (name === 'district') {
      setFormData(prev => ({
        ...prev,
        district: value,
        village: ''
      }));
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full text-center">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Registration Successful!</h2>
          <p className="text-gray-600 mb-6">
            The farmer has been registered successfully. They will receive an IVR call for VLE onboarding.
          </p>
          <button
            onClick={() => setSuccess(false)}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Register Another Farmer
          </button>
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
              <h1 className="text-3xl font-bold text-gray-900">Register Farmer</h1>
              <p className="text-gray-600 mt-1">Register a new farmer for VLE onboarding</p>
            </div>
            <a
              href="/"
              className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
            >
              Back to Dashboard
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow p-8">
          <div className="flex items-center mb-6">
            <UserPlus className="h-8 w-8 text-blue-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Farmer Information</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter full name"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter 10-digit phone number"
                    maxLength={10}
                  />
                </div>
              </div>
            </div>

            {/* Location Information */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label htmlFor="district" className="block text-sm font-medium text-gray-700 mb-2">
                  District *
                </label>
                <select
                  id="district"
                  name="district"
                  required
                  value={formData.district}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select District</option>
                  {mpDistricts.map((district) => (
                    <option key={district} value={district}>
                      {district}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="village" className="block text-sm font-medium text-gray-700 mb-2">
                  Village *
                </label>
                <select
                  id="village"
                  name="village"
                  required
                  value={formData.village}
                  onChange={handleChange}
                  disabled={!formData.district}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                >
                  <option value="">
                    {formData.district ? 'Select Village' : 'Select District First'}
                  </option>
                  {formData.district && getVillagesForDistrict(formData.district).map((village) => (
                    <option key={village} value={village}>
                      {village}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-2">
                  State *
                </label>
                <input
                  type="text"
                  id="state"
                  name="state"
                  required
                  value={formData.state}
                  readOnly
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-600"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-6">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? 'Registering...' : 'Register Farmer'}
              </button>
            </div>
          </form>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h3 className="text-sm font-medium text-blue-900 mb-2">What happens next?</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• The farmer will receive an IVR call for VLE onboarding</li>
              <li>• They will answer 13 questions to evaluate their VLE potential</li>
              <li>• Based on responses, they will be accepted or rejected as VLE</li>
              <li>• Accepted VLEs will receive training and weekly monitoring</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
} 