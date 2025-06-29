'use client';

import { useState, useEffect } from 'react';
import {
  UserIcon,
  PlusIcon,
  ChartBarIcon,
  CurrencyRupeeIcon,
  ArrowTrendingUpIcon,
  EyeIcon,
  PencilIcon,
} from '@heroicons/react/24/outline';
import { MagnifyingGlassIcon } from '@heroicons/react/24/solid';
import Link from 'next/link';

// Madhya Pradesh Districts and Sample Villages
const madhyaPradeshData = {
  districts: [
    'Agar Malwa',
    'Alirajpur',
    'Anuppur',
    'Ashoknagar',
    'Balaghat',
    'Barwani',
    'Betul',
    'Bhind',
    'Bhopal',
    'Burhanpur',
    'Chhatarpur',
    'Chhindwara',
    'Damoh',
    'Datia',
    'Dewas',
    'Dhar',
    'Dindori',
    'Guna',
    'Gwalior',
    'Harda',
    'Hoshangabad',
    'Indore',
    'Jabalpur',
    'Jhabua',
    'Katni',
    'Khandwa',
    'Khargone',
    'Mandla',
    'Mandsaur',
    'Morena',
    'Narsinghpur',
    'Neemuch',
    'Panna',
    'Raisen',
    'Rajgarh',
    'Ratlam',
    'Rewa',
    'Sagar',
    'Satna',
    'Sehore',
    'Seoni',
    'Shahdol',
    'Shajapur',
    'Sheopur',
    'Shivpuri',
    'Sidhi',
    'Singrauli',
    'Tikamgarh',
    'Ujjain',
    'Umaria',
    'Vidisha'
  ],
  villages: {
    'Agar Malwa': ['Agar', 'Susner', 'Nalkheda', 'Badod', 'Ghatiya'],
    'Alirajpur': ['Alirajpur', 'Jobat', 'Bhabra', 'Katthiwada', 'Sondwa'],
    'Anuppur': ['Anuppur', 'Jaithari', 'Pushparajgarh', 'Kotma', 'Amarkantak'],
    'Ashoknagar': ['Ashoknagar', 'Mungaoli', 'Isagarh', 'Chanderi', 'Shivpuri'],
    'Balaghat': ['Balaghat', 'Baihar', 'Katangi', 'Waraseoni', 'Lalbarra'],
    'Barwani': ['Barwani', 'Sendhwa', 'Rajpur', 'Pansemal', 'Niwali'],
    'Betul': ['Betul', 'Bhainsdehi', 'Shahpur', 'Chicholi', 'Multai'],
    'Bhind': ['Bhind', 'Lahar', 'Gohad', 'Mihona', 'Ater'],
    'Bhopal': ['Berasia', 'Huzur', 'Phanda', 'Berasia', 'Vidisha'],
    'Burhanpur': ['Burhanpur', 'Khaknar', 'Nepanagar', 'Shahpur', 'Bodarli'],
    'Chhatarpur': ['Chhatarpur', 'Bijawar', 'Laundi', 'Maharajpur', 'Gaurihar'],
    'Chhindwara': ['Pandhurna', 'Amarwara', 'Chaurai', 'Sausar', 'Jamai'],
    'Damoh': ['Damoh', 'Hatta', 'Patera', 'Jabera', 'Tendukheda'],
    'Datia': ['Datia', 'Bhander', 'Seondha', 'Indergarh', 'Badoni'],
    'Dewas': ['Kannod', 'Khategaon', 'Bagli', 'Tonk Khurd', 'Sonkatch'],
    'Dhar': ['Dhar', 'Badnawar', 'Sardarpur', 'Gandhwani', 'Manawar'],
    'Dindori': ['Dindori', 'Shahpura', 'Amarwara', 'Bajag', 'Karanjiya'],
    'Guna': ['Guna', 'Raghogarh', 'Aron', 'Chachoda', 'Bamori'],
    'Gwalior': ['Dabra', 'Bhitarwar', 'Ghatigaon', 'Karera', 'Pichhore'],
    'Harda': ['Harda', 'Timarni', 'Khirkiya', 'Handiya', 'Rehatgaon'],
    'Hoshangabad': ['Hoshangabad', 'Itarsi', 'Pipariya', 'Babai', 'Sohagpur'],
    'Indore': ['Depalpur', 'Mhow', 'Sanwer', 'Hatod', 'Betma'],
    'Jabalpur': ['Panagar', 'Sihora', 'Kundam', 'Shahpura', 'Barela'],
    'Jhabua': ['Jhabua', 'Petlawad', 'Thandla', 'Meghnagar', 'Ranapur'],
    'Katni': ['Katni', 'Murwara', 'Vijayraghavgarh', 'Badwara', 'Dhimarkheda'],
    'Khandwa': ['Khandwa', 'Pandhana', 'Harsud', 'Khalwa', 'Bhikangaon'],
    'Khargone': ['Khargone', 'Barwaha', 'Bhikangaon', 'Kasrawad', 'Maheshwar'],
    'Mandla': ['Mandla', 'Bichhiya', 'Nainpur', 'Ghughari', 'Niwas'],
    'Mandsaur': ['Garoth', 'Malhargarh', 'Sitamau', 'Daloda', 'Bhanpura'],
    'Morena': ['Morena', 'Ambah', 'Porsa', 'Joura', 'Kailaras'],
    'Narsinghpur': ['Narsinghpur', 'Gadarwara', 'Kareli', 'Tendukheda', 'Shahpura'],
    'Neemuch': ['Manasa', 'Jawad', 'Singoli', 'Malhargarh', 'Rampura'],
    'Panna': ['Panna', 'Gunnor', 'Ajaigarh', 'Devendranagar', 'Amanganj'],
    'Raisen': ['Raisen', 'Gairatganj', 'Silwani', 'Udaipura', 'Bareli'],
    'Rajgarh': ['Rajgarh', 'Biaora', 'Narsinghgarh', 'Sarangpur', 'Jirapur'],
    'Ratlam': ['Sailana', 'Jaora', 'Alot', 'Piploda', 'Rawti'],
    'Rewa': ['Gurh', 'Mauganj', 'Hanumana', 'Teonthar', 'Sirmour'],
    'Sagar': ['Bina', 'Khurai', 'Rahatgarh', 'Garhakota', 'Deori'],
    'Satna': ['Maihar', 'Amarpatan', 'Raghurajnagar', 'Birsinghpur', 'Nagod'],
    'Sehore': ['Sehore', 'Ashta', 'Ichhawar', 'Nasrullaganj', 'Budni'],
    'Seoni': ['Seoni', 'Ghansor', 'Barghat', 'Kevlari', 'Dhanora'],
    'Shahdol': ['Shahdol', 'Burhar', 'Jaisinghnagar', 'Jaitpur', 'Sohagpur'],
    'Shajapur': ['Shajapur', 'Gulana', 'Moman Badodiya', 'Kalapipal', 'Polay Kalan'],
    'Sheopur': ['Sheopur', 'Vijaypur', 'Karahal', 'Badoda', 'Sabalgarh'],
    'Shivpuri': ['Shivpuri', 'Pichhore', 'Karera', 'Narwar', 'Kolaras'],
    'Sidhi': ['Sidhi', 'Rampur Naikin', 'Gopadbanas', 'Majhauli', 'Kusmi'],
    'Singrauli': ['Singrauli', 'Chitrangi', 'Deosar', 'Mada', 'Sarai'],
    'Tikamgarh': ['Tikamgarh', 'Jatara', 'Baldeogarh', 'Palera', 'Niwari'],
    'Ujjain': ['Mahidpur', 'Ghatiya', 'Badnagar', 'Khachrod', 'Nagda'],
    'Umaria': ['Umaria', 'Pali', 'Manpur', 'Chandia', 'Bandhavgarh'],
    'Vidisha': ['Vidisha', 'Basoda', 'Lateri', 'Kurwai', 'Sironj']
  }
};

function getStatusColor(status) {
  switch (status) {
    case 'accepted': return 'bg-green-100 text-green-800';
    case 'rejected': return 'bg-red-100 text-red-800';
    case 'pending': return 'bg-yellow-100 text-yellow-800';
    default: return 'bg-gray-100 text-gray-800';
  }
}

export default function VLEsPage() {
  const [vles, setVLEs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortKey, setSortKey] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ 
    name: '', 
    phone: '', 
    village: '', 
    district: '', 
    state: 'Madhya Pradesh' 
  });
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');

  useEffect(() => {
    fetchVLEs();
  }, []);

  const fetchVLEs = async () => {
    setLoading(true);
    const res = await fetch('/api/vle-list');
    const data = await res.json();
    setVLEs(data);
    setLoading(false);
  };

  const filteredVLEs = vles
    .filter((vle) => {
      const matchesSearch =
        (vle.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (vle.village || '').toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = filterStatus === 'all' || (vle.status || vle.evaluationStatus) === filterStatus;
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      if (sortKey === 'earnings') return (b.totalEarnings || 0) - (a.totalEarnings || 0);
      if (sortKey === 'farmers') return (b.farmersServed || 0) - (a.farmersServed || 0);
      return 0;
    });

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ 
      ...prev, 
      [name]: value,
      // Reset village when district changes
      ...(name === 'district' && { village: '' })
    }));
  };

  // Get available villages based on selected district
  const getAvailableVillages = () => {
    if (!form.district) return [];
    return madhyaPradeshData.villages[form.district] || [];
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    setFormError('');
    setFormSuccess('');
    try {
      const res = await fetch('/api/register-farmer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setFormSuccess('VLE registration submitted!');
        setForm({ 
          name: '', 
          phone: '', 
          village: '', 
          district: '', 
          state: 'Madhya Pradesh' 
        });
        fetchVLEs();
      } else {
        setFormError(data.error || 'Registration failed');
      }
    } catch (err) {
      setFormError('Registration failed');
    }
    setFormLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="py-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-semibold text-gray-900">Village Level Entrepreneurs (VLEs)</h1>
            <button
              onClick={() => setShowModal(true)}
              className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-green-600 hover:bg-green-700 rounded-md shadow-sm"
            >
              <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
              Onboard VLE
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 mb-6">
            <StatCard icon={<UserIcon className="h-6 w-6 text-gray-400" />} title="Total VLEs" value={vles.length} />
            <StatCard icon={<ChartBarIcon className="h-6 w-6 text-gray-400" />} title="Total Farmers Served" value={vles.reduce((sum, v) => sum + (v.farmersServed || 0), 0)} />
            <StatCard icon={<CurrencyRupeeIcon className="h-6 w-6 text-gray-400" />} title="Total Earnings" value={`₹${vles.reduce((sum, v) => sum + (v.totalEarnings || 0), 0).toLocaleString()}`} />
          </div>

          <div className="mb-6 bg-white shadow rounded-lg p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <FilterInput label="Search" value={searchTerm} onChange={setSearchTerm} />
            <FilterSelect label="Status" value={filterStatus} onChange={setFilterStatus} options={['all', 'accepted', 'rejected', 'pending']} />
            <FilterSelect label="Sort By" value={sortKey} onChange={setSortKey} options={['', 'earnings', 'farmers']} display={['Default', 'Highest Earnings', 'Most Farmers Served']} />
            <div className="flex items-end">
              <Link href="/analytics?view=vles" className="text-sm text-green-700 underline">
                📊 View VLE Analytics
              </Link>
            </div>
          </div>

          <div className="bg-white shadow overflow-hidden sm:rounded-md">
            {loading ? (
              <div className="p-8 text-center text-gray-500">Loading...</div>
            ) : (
              <ul className="divide-y divide-gray-200">
                {filteredVLEs.map((vle, idx) => (
                  <li key={vle._id || idx} className="cursor-pointer hover:bg-gray-50">
                    <div className="px-4 py-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                            <UserIcon className="h-6 w-6 text-green-600" />
                          </div>
                          <div className="ml-4">
                            <p className="text-sm font-medium text-gray-900">{vle.name || vle.answers?.[0] || 'N/A'}</p>
                            <div className="flex gap-2 mt-1">
                              <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(vle.status || vle.evaluationStatus)}`}>{vle.status || vle.evaluationStatus || 'pending'}</span>
                            </div>
                          </div>
                        </div>
                        <ArrowTrendingUpIcon className="h-5 w-5 text-gray-400" />
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Modal for onboarding VLE */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
          <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md relative">
            <button className="absolute top-2 right-2 text-gray-400 hover:text-gray-600" onClick={() => setShowModal(false)}>&times;</button>
            <h2 className="text-xl font-semibold mb-4">Onboard New VLE</h2>
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <input name="name" value={form.name} onChange={handleFormChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Phone</label>
                <input name="phone" value={form.phone} onChange={handleFormChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm" />
              </div>
              
              {/* State Dropdown */}
              <div>
                <label className="block text-sm font-medium text-gray-700">State</label>
                <select
                  name="state"
                  value={form.state}
                  onChange={handleFormChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm"
                >
                  <option value="Madhya Pradesh">Madhya Pradesh</option>
                </select>
              </div>

              {/* District Dropdown */}
              <div>
                <label className="block text-sm font-medium text-gray-700">District</label>
                <select
                  name="district"
                  value={form.district}
                  onChange={handleFormChange}
                  required
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm"
                >
                  <option value="">Select District</option>
                  {madhyaPradeshData.districts.map((district) => (
                    <option key={district} value={district}>{district}</option>
                  ))}
                </select>
              </div>

              {/* Village Dropdown */}
              <div>
                <label className="block text-sm font-medium text-gray-700">Village</label>
                <select
                  name="village"
                  value={form.village}
                  onChange={handleFormChange}
                  required
                  disabled={!form.district}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm disabled:bg-gray-100"
                >
                  <option value="">Select Village</option>
                  {getAvailableVillages().map((village) => (
                    <option key={village} value={village}>{village}</option>
                  ))}
                </select>
              </div>

              {formError && <div className="text-red-600 text-sm">{formError}</div>}
              {formSuccess && <div className="text-green-600 text-sm">{formSuccess}</div>}
              <button type="submit" disabled={formLoading} className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 disabled:opacity-50">
                {formLoading ? 'Registering...' : 'Register'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ icon, title, value }) {
  return (
    <div className="bg-white p-5 shadow rounded-lg">
      <div className="flex items-center">
        {icon}
        <div className="ml-4">
          <p className="text-sm text-gray-500">{title}</p>
          <p className="text-xl font-semibold text-gray-900">{value}</p>
        </div>
      </div>
    </div>
  );
}

function FilterInput({ label, value, onChange }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <div className="mt-1 relative">
        <input
          type="text"
          className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm"
          placeholder={`Search ${label.toLowerCase()}...`}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
        </div>
      </div>
    </div>
  );
}

function FilterSelect({ label, value, onChange, options, display }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <select
        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {(display || options).map((opt, idx) => (
          <option key={idx} value={options[idx]}>{opt}</option>
        ))}
      </select>
    </div>
  );
}

