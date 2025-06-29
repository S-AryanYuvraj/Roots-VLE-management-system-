'use client';

import { useState } from 'react';
import { MapPinIcon, ArrowLeftIcon, CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/outline';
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
    'Bhopal': ['Berasia', 'Huzur', 'Phanda', 'Berasia', 'Vidisha'],
    'Indore': ['Depalpur', 'Mhow', 'Sanwer', 'Hatod', 'Betma'],
    'Jabalpur': ['Panagar', 'Sihora', 'Kundam', 'Shahpura', 'Barela'],
    'Gwalior': ['Dabra', 'Bhitarwar', 'Ghatigaon', 'Karera', 'Pichhore'],
    'Ujjain': ['Mahidpur', 'Ghatiya', 'Badnagar', 'Khachrod', 'Nagda'],
    'Sagar': ['Bina', 'Khurai', 'Rahatgarh', 'Garhakota', 'Deori'],
    'Rewa': ['Gurh', 'Mauganj', 'Hanumana', 'Teonthar', 'Sirmour'],
    'Satna': ['Maihar', 'Amarpatan', 'Raghurajnagar', 'Birsinghpur', 'Nagod'],
    'Chhindwara': ['Pandhurna', 'Amarwara', 'Chaurai', 'Sausar', 'Jamai'],
    'Ratlam': ['Sailana', 'Jaora', 'Alot', 'Piploda', 'Rawti'],
    'Dewas': ['Kannod', 'Khategaon', 'Bagli', 'Tonk Khurd', 'Sonkatch'],
    'Mandsaur': ['Garoth', 'Malhargarh', 'Sitamau', 'Daloda', 'Bhanpura'],
    'Neemuch': ['Manasa', 'Jawad', 'Singoli', 'Malhargarh', 'Rampura'],
    'Shajapur': ['Shajapur', 'Gulana', 'Moman Badodiya', 'Kalapipal', 'Polay Kalan'],
    'Rajgarh': ['Rajgarh', 'Biaora', 'Narsinghgarh', 'Sarangpur', 'Jirapur'],
    'Vidisha': ['Vidisha', 'Basoda', 'Lateri', 'Kurwai', 'Sironj'],
    'Raisen': ['Raisen', 'Gairatganj', 'Silwani', 'Udaipura', 'Bareli'],
    'Sehore': ['Sehore', 'Ashta', 'Ichhawar', 'Nasrullaganj', 'Budni'],
    'Hoshangabad': ['Hoshangabad', 'Itarsi', 'Pipariya', 'Babai', 'Sohagpur'],
    'Harda': ['Harda', 'Timarni', 'Khirkiya', 'Handiya', 'Rehatgaon'],
    'Betul': ['Betul', 'Bhainsdehi', 'Shahpur', 'Chicholi', 'Multai'],
    'Chhatarpur': ['Chhatarpur', 'Bijawar', 'Laundi', 'Maharajpur', 'Gaurihar'],
    'Panna': ['Panna', 'Gunnor', 'Ajaigarh', 'Devendranagar', 'Amanganj'],
    'Tikamgarh': ['Tikamgarh', 'Jatara', 'Baldeogarh', 'Palera', 'Niwari'],
    'Damoh': ['Damoh', 'Hatta', 'Patera', 'Jabera', 'Tendukheda'],
    'Sagar': ['Sagar', 'Bina', 'Khurai', 'Rahatgarh', 'Garhakota'],
    'Narsinghpur': ['Narsinghpur', 'Gadarwara', 'Kareli', 'Tendukheda', 'Shahpura'],
    'Mandla': ['Mandla', 'Bichhiya', 'Nainpur', 'Ghughari', 'Niwas'],
    'Dindori': ['Dindori', 'Shahpura', 'Amarwara', 'Bajag', 'Karanjiya'],
    'Balaghat': ['Balaghat', 'Baihar', 'Katangi', 'Waraseoni', 'Lalbarra'],
    'Seoni': ['Seoni', 'Ghansor', 'Barghat', 'Kevlari', 'Dhanora'],
    'Jabalpur': ['Jabalpur', 'Panagar', 'Sihora', 'Kundam', 'Shahpura'],
    'Katni': ['Katni', 'Murwara', 'Vijayraghavgarh', 'Badwara', 'Dhimarkheda'],
    'Shahdol': ['Shahdol', 'Burhar', 'Jaisinghnagar', 'Jaitpur', 'Sohagpur'],
    'Umaria': ['Umaria', 'Pali', 'Manpur', 'Chandia', 'Bandhavgarh'],
    'Singrauli': ['Singrauli', 'Chitrangi', 'Deosar', 'Mada', 'Sarai'],
    'Sidhi': ['Sidhi', 'Rampur Naikin', 'Gopadbanas', 'Majhauli', 'Kusmi'],
    'Rewa': ['Rewa', 'Gurh', 'Mauganj', 'Hanumana', 'Teonthar'],
    'Satna': ['Satna', 'Maihar', 'Amarpatan', 'Raghurajnagar', 'Birsinghpur'],
    'Panna': ['Panna', 'Gunnor', 'Ajaigarh', 'Devendranagar', 'Amanganj'],
    'Chhatarpur': ['Chhatarpur', 'Bijawar', 'Laundi', 'Maharajpur', 'Gaurihar'],
    'Tikamgarh': ['Tikamgarh', 'Jatara', 'Baldeogarh', 'Palera', 'Niwari'],
    'Damoh': ['Damoh', 'Hatta', 'Patera', 'Jabera', 'Tendukheda'],
    'Narsinghpur': ['Narsinghpur', 'Gadarwara', 'Kareli', 'Tendukheda', 'Shahpura'],
    'Mandla': ['Mandla', 'Bichhiya', 'Nainpur', 'Ghughari', 'Niwas'],
    'Dindori': ['Dindori', 'Shahpura', 'Amarwara', 'Bajag', 'Karanjiya'],
    'Balaghat': ['Balaghat', 'Baihar', 'Katangi', 'Waraseoni', 'Lalbarra'],
    'Seoni': ['Seoni', 'Ghansor', 'Barghat', 'Kevlari', 'Dhanora'],
    'Katni': ['Katni', 'Murwara', 'Vijayraghavgarh', 'Badwara', 'Dhimarkheda'],
    'Shahdol': ['Shahdol', 'Burhar', 'Jaisinghnagar', 'Jaitpur', 'Sohagpur'],
    'Umaria': ['Umaria', 'Pali', 'Manpur', 'Chandia', 'Bandhavgarh'],
    'Singrauli': ['Singrauli', 'Chitrangi', 'Deosar', 'Mada', 'Sarai'],
    'Sidhi': ['Sidhi', 'Rampur Naikin', 'Gopadbanas', 'Majhauli', 'Kusmi']
  }
};

export default function VillageEligibilityForm() {
  const [formData, setFormData] = useState({
    name: '',
    district: '',
    state: 'Madhya Pradesh',
    farmers: '',
    majorCrops: '',
    waterResources: '',
    avgLandPerFarmer: '',
    availableMachines: '',
    nearbyVillages: '',
    nearbyFarmers: '',
    growsVegetables: '',
    shgsFpos: '',
    acres: '',
    hasYouthClub: '',
    contact1: '',
    contact2: ''
  });

  const [checked, setChecked] = useState(false);
  const [eligible, setEligible] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const checkEligibility = () => {
    const {
      farmers,
      avgLandPerFarmer,
      nearbyFarmers,
      acres,
      majorCrops,
    } = formData;

    const isEligible =
      Number(farmers) > 50 // &&
      // Number(avgLandPerFarmer) >= 1 &&
      // Number(nearbyFarmers) >= 100 &&
      // Number(acres) > 100 &&
      // majorCrops.trim().length > 0;

    setEligible(isEligible);
    setChecked(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!eligible) return;
    try {
      const res = await fetch('/api/villages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        setFormData({
          name: '',
          district: '',
          state: 'Madhya Pradesh',
          farmers: '',
          majorCrops: '',
          waterResources: '',
          avgLandPerFarmer: '',
          availableMachines: '',
          nearbyVillages: '',
          nearbyFarmers: '',
          growsVegetables: '',
          shgsFpos: '',
          acres: '',
          hasYouthClub: '',
          contact1: '',
          contact2: ''
        });
        setChecked(false);
        setEligible(false);
        setTimeout(() => setSuccess(false), 2500);
      } else {
        alert('Error: ' + data.message);
      }
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  // Get available villages based on selected district
  const getAvailableVillages = () => {
    if (!formData.district) return [];
    return madhyaPradeshData.villages[formData.district] || [];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center px-2 py-10">
      <div className="w-full max-w-3xl bg-white shadow-2xl rounded-2xl p-8">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-extrabold text-gray-900 flex items-center gap-2">
            <MapPinIcon className="h-7 w-7 text-green-600" />
            Add a New Village
          </h1>
          <Link href="/villages" className="text-sm text-green-600 hover:underline flex items-center gap-1">
            <ArrowLeftIcon className="h-4 w-4" />
            Back
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* State Dropdown */}
            <div>
              <label htmlFor="state" className="block text-sm font-semibold text-gray-700 mb-1">State</label>
              <select
                name="state"
                id="state"
                value={formData.state}
                onChange={handleChange}
                className="block w-full rounded-lg border-gray-300 shadow-sm focus:ring-green-500 focus:border-green-500 text-gray-900 px-3 py-2"
              >
                <option value="Madhya Pradesh">Madhya Pradesh</option>
              </select>
            </div>

            {/* District Dropdown */}
            <div>
              <label htmlFor="district" className="block text-sm font-semibold text-gray-700 mb-1">District</label>
              <select
                name="district"
                id="district"
                value={formData.district}
                onChange={handleChange}
                className="block w-full rounded-lg border-gray-300 shadow-sm focus:ring-green-500 focus:border-green-500 text-gray-900 px-3 py-2"
                required
              >
                <option value="">Select District</option>
                {madhyaPradeshData.districts.map((district) => (
                  <option key={district} value={district}>{district}</option>
                ))}
              </select>
            </div>

            {/* Village Name Dropdown */}
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1">Village Name</label>
              <select
                name="name"
                id="name"
                value={formData.name}
                onChange={handleChange}
                className="block w-full rounded-lg border-gray-300 shadow-sm focus:ring-green-500 focus:border-green-500 text-gray-900 px-3 py-2"
                required
                disabled={!formData.district}
              >
                <option value="">Select Village</option>
                {getAvailableVillages().map((village) => (
                  <option key={village} value={village}>{village}</option>
                ))}
              </select>
            </div>

            {/* Other form fields */}
            {[
              ['farmers', 'Number of Farmers'],
              ['majorCrops', 'Major Crops (comma-separated)'],
              ['waterResources', 'Water Resources'],
              ['avgLandPerFarmer', 'Avg Land per Farmer (acres)'],
              ['availableMachines', 'Available Machines'],
              ['nearbyVillages', 'No. of Nearby Villages (within 5km)'],
              ['nearbyFarmers', 'Farmers in Nearby Villages'],
              ['growsVegetables', 'Grows Vegetables? (Yes/No)'],
              ['shgsFpos', 'SHGs and FPOs'],
              ['acres', 'Acres under cultivation'],
              ['hasYouthClub', 'Has Youth Club? (Yes/No)'],
              ['contact1', 'Point of Contact 1 (Name, Phone)'],
              ['contact2', 'Point of Contact 2 (Optional)']
            ].map(([name, label]) => (
              <div key={name}>
                <label htmlFor={name} className="block text-sm font-semibold text-gray-700 mb-1">{label}</label>
                <input
                  type="text"
                  name={name}
                  id={name}
                  value={formData[name]}
                  onChange={handleChange}
                  className="block w-full rounded-lg border-gray-300 shadow-sm focus:ring-green-500 focus:border-green-500 text-gray-900 px-3 py-2"
                />
              </div>
            ))}
          </div>

          <div className="border-t border-gray-200 my-4"></div>

          {/* Eligibility Check Button */}
          {!checked && (
            <button
              type="button"
              onClick={checkEligibility}
              className="w-full mt-4 px-4 py-3 text-base font-semibold rounded-lg shadow-sm text-white bg-blue-600 hover:bg-blue-700 transition"
            >
              Check Eligibility
            </button>
          )}

          {/* Eligibility Result */}
          {checked && (
            <>
              {eligible ? (
                <div className="flex items-center gap-2 mt-4 text-green-700 bg-green-50 p-3 rounded-md font-semibold">
                  <CheckCircleIcon className="h-5 w-5 text-green-600" />
                  This village is eligible for onboarding! 🎉
                </div>
              ) : (
                <div className="flex items-center gap-2 mt-4 text-red-700 bg-red-50 p-3 rounded-md font-semibold">
                  <XCircleIcon className="h-5 w-5 text-red-600" />
                  Not eligible based on current data. Please revise inputs.
                </div>
              )}
            </>
          )}

          {/* Final Submit Button */}
          {eligible && (
            <button
              type="submit"
              className="w-full mt-6 px-4 py-3 text-base font-semibold rounded-lg shadow-sm text-white bg-green-600 hover:bg-green-700 transition"
            >
              Submit & Add Village
            </button>
          )}

          {/* Success Message */}
          {success && (
            <div className="flex items-center gap-2 mt-6 text-green-700 bg-green-50 p-3 rounded-md font-semibold justify-center">
              <CheckCircleIcon className="h-6 w-6 text-green-600" />
              Village added successfully!
            </div>
          )}
        </form>
      </div>
    </div>
  );
}