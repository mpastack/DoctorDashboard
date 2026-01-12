import React, { useState } from 'react';
import { User, Calendar, Award, GraduationCap, Stethoscope, DollarSign, Edit, Mail, Phone, MapPin, Clock, CheckCircle, TrendingUp, Users, Star } from 'lucide-react';

interface DoctorProfile {
  name: string;
  specialty: string;
  email: string;
  phone: string;
  address: string;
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
  rating: number;
  totalPatients: number;
  todayAppointments: number;
}

const DoctorDashboard: React.FC = () => {
  const [profile] = useState<DoctorProfile>({
    name: "Dr. Rajesh Kumar",
    specialty: "Cardiologist",
    email: "rajesh.kumar@hospital.com",
    phone: "+91 98765 43210",
    address: "123 Medical Center, Tiruppur, Tamil Nadu",
    dob: "1985-03-15",
    experience: "12",
    languages: ["English", "Tamil", "Hindi"],
    licenseType: "MBBS",
    licenseNumber: "MD123456",
    stateCouncil: "Tamil Nadu Medical Council",
    degree: "MBBS, MD (Cardiology)",
    university: "Madras Medical College",
    graduationYear: "2008",
    practiceMode: "both",
    consultationFee: "800",
    rating: 4.8,
    totalPatients: 1250,
    todayAppointments: 8
  });

  const calculateAge = (dob: string) => {
    const today = new Date();
    const birthDate = new Date(dob);
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 mb-4 sm:mb-6">
          <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
            <div className="flex items-center gap-4 sm:gap-6">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl sm:text-3xl font-bold">
                {profile.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">{profile.name}</h1>
                <p className="text-lg sm:text-xl text-indigo-600 font-medium">{profile.specialty}</p>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mt-2 text-gray-600 text-sm">
                  <div className="flex items-center gap-1">
                    <Mail className="w-4 h-4" />
                    <span>{profile.email}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Phone className="w-4 h-4" />
                    <span>{profile.phone}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 mt-1 text-gray-600 text-sm">
                  <MapPin className="w-4 h-4" />
                  <span>{profile.address}</span>
                </div>
              </div>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-sm font-medium">
              <Edit className="w-4 h-4" />
              Edit Profile
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-4 sm:mb-6">
          <div className="bg-white rounded-lg sm:rounded-xl shadow-md p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-xs sm:text-sm">Total Patients</p>
                <p className="text-2xl sm:text-3xl font-bold text-gray-800 mt-1">{profile.totalPatients}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Users className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
              </div>
            </div>
            <div className="flex items-center gap-1 mt-2 text-green-600 text-xs sm:text-sm">
              <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>+12% this month</span>
            </div>
          </div>

          <div className="bg-white rounded-lg sm:rounded-xl shadow-md p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-xs sm:text-sm">Today</p>
                <p className="text-2xl sm:text-3xl font-bold text-gray-800 mt-1">{profile.todayAppointments}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
              </div>
            </div>
            <div className="flex items-center gap-1 mt-2 text-gray-600 text-xs sm:text-sm">
              <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>Next: 10:30 AM</span>
            </div>
          </div>

          <div className="bg-white rounded-lg sm:rounded-xl shadow-md p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-xs sm:text-sm">Rating</p>
                <p className="text-2xl sm:text-3xl font-bold text-gray-800 mt-1">{profile.rating}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                <Star className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-600" />
              </div>
            </div>
            <div className="flex items-center gap-1 mt-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-3 h-3 sm:w-4 sm:h-4 ${star <= Math.floor(profile.rating) ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`}
                />
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg sm:rounded-xl shadow-md p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-xs sm:text-sm">Fee</p>
                <p className="text-2xl sm:text-3xl font-bold text-gray-800 mt-1">₹{profile.consultationFee}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <DollarSign className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
              </div>
            </div>
            <div className="flex items-center gap-1 mt-2 text-gray-600 text-xs sm:text-sm">
              <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>Per visit</span>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            {/* Personal Information */}
            <div className="bg-white rounded-lg sm:rounded-xl shadow-md p-4 sm:p-6">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-indigo-600" />
                Personal Information
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col">
                  <span className="text-xs sm:text-sm text-gray-500">Age</span>
                  <span className="text-gray-800 font-medium">{calculateAge(profile.dob)} years</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs sm:text-sm text-gray-500">Date of Birth</span>
                  <span className="text-gray-800 font-medium text-sm">{new Date(profile.dob).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs sm:text-sm text-gray-500">Experience</span>
                  <span className="text-gray-800 font-medium">{profile.experience} years</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs sm:text-sm text-gray-500">Practice Mode</span>
                  <span className="text-gray-800 font-medium capitalize">{profile.practiceMode === 'both' ? 'In-Person & Online' : profile.practiceMode}</span>
                </div>
                <div className="flex flex-col sm:col-span-2">
                  <span className="text-xs sm:text-sm text-gray-500 mb-2">Languages Spoken</span>
                  <div className="flex flex-wrap gap-2">
                    {profile.languages.map((lang) => (
                      <span
                        key={lang}
                        className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs sm:text-sm font-medium"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Education */}
            <div className="bg-white rounded-lg sm:rounded-xl shadow-md p-4 sm:p-6">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-purple-600" />
                Education & Qualifications
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 bg-purple-50 rounded-lg">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-200 rounded-lg flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-purple-700" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 text-sm sm:text-base">{profile.degree}</h3>
                    <p className="text-gray-600 text-sm">{profile.university}</p>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1">Graduated: {profile.graduationYear}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4 sm:space-y-6">
            {/* License Information */}
            <div className="bg-white rounded-lg sm:rounded-xl shadow-md p-4 sm:p-6">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-green-600" />
                License & Certification
              </h2>
              <div className="space-y-4">
                <div className="flex flex-col">
                  <span className="text-xs sm:text-sm text-gray-500">License Type</span>
                  <span className="text-gray-800 font-medium">{profile.licenseType}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs sm:text-sm text-gray-500">License Number</span>
                  <span className="text-gray-800 font-medium">{profile.licenseNumber}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs sm:text-sm text-gray-500">State Medical Council</span>
                  <span className="text-gray-800 font-medium text-sm">{profile.stateCouncil}</span>
                </div>
                <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-xs sm:text-sm text-green-700 font-medium">Verified License</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg sm:rounded-xl shadow-md p-4 sm:p-6">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <button className="w-full px-4 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition flex items-center justify-center gap-2 text-sm font-medium">
                  <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
                  View Appointments
                </button>
                <button className="w-full px-4 py-3 bg-white border-2 border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition flex items-center justify-center gap-2 text-sm font-medium">
                  <Users className="w-4 h-4 sm:w-5 sm:h-5" />
                  Patient Records
                </button>
                <button className="w-full px-4 py-3 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition flex items-center justify-center gap-2 text-sm font-medium">
                  <Stethoscope className="w-4 h-4 sm:w-5 sm:h-5" />
                  Prescriptions
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;