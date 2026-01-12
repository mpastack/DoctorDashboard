import React, { useState } from 'react';
import { User, Calendar, Globe, Award, GraduationCap, Stethoscope, DollarSign } from 'lucide-react';

interface DoctorProfile {
  dob: string;
  experience: string;
  languages: string[];
  licenseType: string;
  licenseNumber: string;
  stateCouncil: string;
  degree: string;
  university: string;
  graduationYear: string;
  practiceMode: string;
  consultationFee: string;
}

const DoctorProfileForm: React.FC = () => {
  const [profile, setProfile] = useState<DoctorProfile>({
    dob: '',
    experience: '',
    languages: [],
    licenseType: '',
    licenseNumber: '',
    stateCouncil: '',
    degree: '',
    university: '',
    graduationYear: '',
    practiceMode: '',
    consultationFee: ''
  });

  const [languageInput, setLanguageInput] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const addLanguage = () => {
    if (languageInput.trim() && !profile.languages.includes(languageInput.trim())) {
      setProfile(prev => ({
        ...prev,
        languages: [...prev.languages, languageInput.trim()]
      }));
      setLanguageInput('');
    }
  };

  const removeLanguage = (lang: string) => {
    setProfile(prev => ({
      ...prev,
      languages: prev.languages.filter(l => l !== lang)
    }));
  };

  const handleSubmit = () => {
    console.log('Doctor Profile:', profile);
    alert('Profile submitted! Check console for details.');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <div className="flex items-center gap-3 mb-8">
          <Stethoscope className="w-8 h-8 text-indigo-600" />
          <h1 className="text-3xl font-bold text-gray-800">Doctor Profile</h1>
        </div>

        <div className="space-y-6">
          {/* Personal Information */}
          <div className="bg-indigo-50 p-6 rounded-lg">
            <h2 className="text-xl font-semibold text-indigo-900 mb-4 flex items-center gap-2">
              <User className="w-5 h-5" />
              Personal Information
            </h2>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date of Birth
                </label>
                <input
                  type="date"
                  name="dob"
                  value={profile.dob}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Years of Experience
                </label>
                <input
                  type="number"
                  name="experience"
                  value={profile.experience}
                  onChange={handleInputChange}
                  placeholder="e.g., 10"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Languages Spoken
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={languageInput}
                  onChange={(e) => setLanguageInput(e.target.value)}
                  placeholder="Add a language"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addLanguage())}
                />
                <button
                  type="button"
                  onClick={addLanguage}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {profile.languages.map((lang) => (
                  <span
                    key={lang}
                    className="px-3 py-1 bg-indigo-200 text-indigo-800 rounded-full text-sm flex items-center gap-1"
                  >
                    {lang}
                    <button
                      type="button"
                      onClick={() => removeLanguage(lang)}
                      className="ml-1 text-indigo-600 hover:text-indigo-900"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* License Information */}
          <div className="bg-green-50 p-6 rounded-lg">
            <h2 className="text-xl font-semibold text-green-900 mb-4 flex items-center gap-2">
              <Award className="w-5 h-5" />
              License Information
            </h2>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  License Type
                </label>
                <select
                  name="licenseType"
                  value={profile.licenseType}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="">Select License Type</option>
                  <option value="MD">MD - Doctor of Medicine</option>
                  <option value="DO">DO - Doctor of Osteopathic Medicine</option>
                  <option value="MBBS">MBBS - Bachelor of Medicine, Bachelor of Surgery</option>
                  <option value="BDS">BDS - Bachelor of Dental Surgery</option>
                  <option value="BAMS">BAMS - Bachelor of Ayurvedic Medicine and Surgery</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  License Number
                </label>
                <input
                  type="text"
                  name="licenseNumber"
                  value={profile.licenseNumber}
                  onChange={handleInputChange}
                  placeholder="e.g., MD123456"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  State Medical Council
                </label>
                <input
                  type="text"
                  name="stateCouncil"
                  value={profile.stateCouncil}
                  onChange={handleInputChange}
                  placeholder="e.g., Tamil Nadu Medical Council"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="bg-purple-50 p-6 rounded-lg">
            <h2 className="text-xl font-semibold text-purple-900 mb-4 flex items-center gap-2">
              <GraduationCap className="w-5 h-5" />
              Education
            </h2>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Degree
                </label>
                <input
                  type="text"
                  name="degree"
                  value={profile.degree}
                  onChange={handleInputChange}
                  placeholder="e.g., MBBS, MD"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  University
                </label>
                <input
                  type="text"
                  name="university"
                  value={profile.university}
                  onChange={handleInputChange}
                  placeholder="e.g., Harvard Medical School"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Graduation Year
                </label>
                <input
                  type="number"
                  name="graduationYear"
                  value={profile.graduationYear}
                  onChange={handleInputChange}
                  placeholder="e.g., 2010"
                  min="1950"
                  max="2026"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Practice Details */}
          <div className="bg-amber-50 p-6 rounded-lg">
            <h2 className="text-xl font-semibold text-amber-900 mb-4 flex items-center gap-2">
              <DollarSign className="w-5 h-5" />
              Practice Details
            </h2>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Practice Mode
                </label>
                <select
                  name="practiceMode"
                  value={profile.practiceMode}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                >
                  <option value="">Select Practice Mode</option>
                  <option value="in-person">In-Person</option>
                  <option value="online">Online</option>
                  <option value="both">Both</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Consultation Fee (₹)
                </label>
                <input
                  type="number"
                  name="consultationFee"
                  value={profile.consultationFee}
                  onChange={handleInputChange}
                  placeholder="e.g., 500"
                  min="0"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition shadow-lg hover:shadow-xl"
          >
            Save Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfileForm;