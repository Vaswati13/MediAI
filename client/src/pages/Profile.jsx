import { useState, useEffect } from "react";
import {
  User,
  Mail,
  Phone,
  Calendar,
  Activity,
  Heart,
  Droplet,
  ShieldAlert,
  Flame,
  FileHeart,
  Edit2,
  Check,
  X,
  FileText,
  AlertCircle,
  Hash,
  Scale
} from "lucide-react";

const DEFAULT_PROFILE = {
  fullName: "Vaswati Mohanty",
  email: "vaswati@mediai.com",
  phone: "+91 98765 43210",
  patientId: "bdeb9c4e-2af9-421f-8f65-de3a1ed9f99a",
  age: "24",
  gender: "Female",
  bloodGroup: "O+",
  height: "165",
  weight: "58",
  allergies: "Penicillin, Peanuts",
  medicalHistory: "Mild Asthma, Dust Allergy",
  medications: "Multivitamins daily, Inhaler (as needed)",
  emergencyName: "Rajesh Mohanty",
  emergencyRelation: "Father",
  emergencyPhone: "+91 99999 88888",
};

function Profile() {
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [isEditing, setIsEditing] = useState(false);
  const [tempProfile, setTempProfile] = useState({});

  // Load from localStorage if present
  useEffect(() => {
    const saved = localStorage.getItem("patient_profile");
    if (saved) {
      try {
        setProfile(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved profile:", e);
      }
    }
  }, []);

  const handleEdit = () => {
    setTempProfile({ ...profile });
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const handleSave = () => {
    setProfile(tempProfile);
    localStorage.setItem("patient_profile", JSON.stringify(tempProfile));
    setIsEditing(false);
  };

  const handleChange = (field, value) => {
    setTempProfile((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // BMI status calculator helper
  const calculateBMI = () => {
    const heightM = parseFloat(profile.height) / 100;
    const weightKg = parseFloat(profile.weight);
    if (!heightM || !weightKg) return { value: "N/A", status: "Unknown", color: "text-slate-400" };
    const bmi = (weightKg / (heightM * heightM)).toFixed(1);
    
    let status = "Normal";
    let color = "text-green-700 bg-green-50 border-green-200/50";
    if (bmi < 18.5) {
      status = "Underweight";
      color = "text-amber-700 bg-amber-50 border-amber-200/50";
    } else if (bmi >= 25 && bmi < 30) {
      status = "Overweight";
      color = "text-amber-700 bg-amber-50 border-amber-200/50";
    } else if (bmi >= 30) {
      status = "Obese";
      color = "text-red-700 bg-red-50 border-red-200/50";
    }
    return { value: bmi, status, color };
  };

  const bmiDetails = calculateBMI();

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-[#355126] via-[#4f7038] to-[#6f934d] p-8 md:p-10 text-white shadow-xl flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="absolute -top-10 -left-10 w-44 h-44 bg-white/10 rounded-full blur-2xl"></div>
        <div className="absolute -bottom-10 -right-10 w-44 h-44 bg-white/10 rounded-full blur-2xl"></div>
        
        <div className="relative flex flex-col md:flex-row items-center gap-5 text-center md:text-left">
          {/* Avatar Icon */}
          <div className="relative group shrink-0">
            <div className="w-20 h-20 rounded-2xl bg-white/20 border-2 border-white/30 flex items-center justify-center text-3xl font-black shadow-md">
              {profile.fullName.split(" ").map(n => n[0]).join("")}
            </div>
            <div className="absolute inset-0 bg-[#355126]/60 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition cursor-pointer">
              <span className="text-[9px] font-black text-white uppercase tracking-wider">Upload</span>
            </div>
          </div>

          <div>
            <h1 className="text-2xl md:text-3xl font-black tracking-tight">{profile.fullName}</h1>
            <p className="text-green-100 text-xs md:text-sm mt-1.5 flex items-center gap-2 justify-center md:justify-start">
              <span className="bg-white/20 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">Patient Card</span>
              <span className="font-semibold text-green-200">ID: {profile.patientId}</span>
            </p>
          </div>
        </div>

        <div className="relative shrink-0">
          {isEditing ? (
            <div className="flex gap-2.5">
              <button
                onClick={handleSave}
                className="bg-white text-[#355126] hover:bg-green-50 px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-md cursor-pointer"
              >
                <Check size={14} />
                <span>Save Changes</span>
              </button>
              <button
                onClick={handleCancel}
                className="bg-black/20 hover:bg-black/35 border border-white/20 text-white px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
              >
                <X size={14} />
                <span>Cancel</span>
              </button>
            </div>
          ) : (
            <button
              onClick={handleEdit}
              className="bg-white text-[#355126] hover:bg-green-50 px-5 py-3 rounded-xl text-xs font-bold transition flex items-center gap-2 shadow-md cursor-pointer"
            >
              <Edit2 size={14} />
              <span>Edit Profile</span>
            </button>
          )}
        </div>
      </div>

      {/* Grid of Profile Information Cards */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Card 1: Contact Information (6 Columns) */}
        <div className="md:col-span-6 bg-white rounded-3xl p-6 shadow-md border border-green-50 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <h2 className="text-base font-bold text-slate-800 border-b border-slate-100 pb-3 flex items-center gap-2">
              <User size={18} className="text-green-700" />
              Contact details
            </h2>

            <div className="space-y-4">
              {/* Full Name */}
              <div>
                <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1">Full Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={tempProfile.fullName}
                    onChange={(e) => handleChange("fullName", e.target.value)}
                    className="w-full mt-1 border border-slate-200 rounded-xl p-2.5 focus:ring-4 focus:ring-green-100 focus:border-[#4f7038] outline-none text-xs font-semibold text-slate-800 bg-slate-50/50 focus:bg-white transition duration-200"
                  />
                ) : (
                  <p className="text-slate-700 font-semibold text-sm mt-1">{profile.fullName}</p>
                )}
              </div>

              {/* Email Address */}
              <div>
                <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1">
                  <Mail size={12} className="text-slate-400" /> Email Address
                </label>
                {isEditing ? (
                  <input
                    type="email"
                    value={tempProfile.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    className="w-full mt-1 border border-slate-200 rounded-xl p-2.5 focus:ring-4 focus:ring-green-100 focus:border-[#4f7038] outline-none text-xs font-semibold text-slate-800 bg-slate-50/50 focus:bg-white transition duration-200"
                  />
                ) : (
                  <p className="text-slate-700 font-semibold text-sm mt-1">{profile.email}</p>
                )}
              </div>

              {/* Phone Number */}
              <div>
                <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1">
                  <Phone size={12} className="text-slate-400" /> Phone Number
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={tempProfile.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    className="w-full mt-1 border border-slate-200 rounded-xl p-2.5 focus:ring-4 focus:ring-green-100 focus:border-[#4f7038] outline-none text-xs font-semibold text-slate-800 bg-slate-50/50 focus:bg-white transition duration-200"
                  />
                ) : (
                  <p className="text-slate-700 font-semibold text-sm mt-1">{profile.phone}</p>
                )}
              </div>
            </div>
          </div>

          <div className="bg-green-50/50 border border-green-100 rounded-2xl p-4 flex gap-3">
            <Hash className="text-green-700 shrink-0 mt-0.5" size={16} />
            <p className="text-[10px] text-green-950 font-medium leading-relaxed">
              Your Patient ID links all lab results, scans, and AI prescription translations to this profile.
            </p>
          </div>
        </div>

        {/* Card 2: Vitals & Body Indices (6 Columns) */}
        <div className="md:col-span-6 bg-white rounded-3xl p-6 shadow-md border border-green-50 space-y-5">
          <h2 className="text-base font-bold text-slate-800 border-b border-slate-100 pb-3 flex items-center gap-2">
            <Activity size={18} className="text-green-700" />
            Vitals & Parameters
          </h2>

          <div className="grid grid-cols-2 gap-4">
            
            {/* Age */}
            <div className="p-3.5 bg-slate-50/50 border border-slate-100 rounded-2xl flex flex-col justify-between">
              <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1">
                <Calendar size={11} className="text-slate-400" /> Age
              </span>
              {isEditing ? (
                <input
                  type="number"
                  value={tempProfile.age}
                  onChange={(e) => handleChange("age", e.target.value)}
                  className="w-full mt-1.5 border border-slate-200 rounded-lg p-1 text-xs focus:ring-1 focus:ring-green-600 outline-none font-bold text-slate-800 bg-white"
                />
              ) : (
                <span className="text-base font-black text-slate-700 mt-2">{profile.age} Yrs</span>
              )}
            </div>

            {/* Gender */}
            <div className="p-3.5 bg-slate-50/50 border border-slate-100 rounded-2xl flex flex-col justify-between">
              <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1">
                <User size={11} className="text-slate-400" /> Gender
              </span>
              {isEditing ? (
                <select
                  value={tempProfile.gender}
                  onChange={(e) => handleChange("gender", e.target.value)}
                  className="w-full mt-1.5 border border-slate-200 rounded-lg p-1 text-xs focus:ring-1 focus:ring-green-600 outline-none font-bold text-slate-800 bg-white"
                >
                  <option>Female</option>
                  <option>Male</option>
                  <option>Other</option>
                </select>
              ) : (
                <span className="text-base font-black text-slate-700 mt-2">{profile.gender}</span>
              )}
            </div>

            {/* Blood Type */}
            <div className="p-3.5 bg-rose-50/20 border border-rose-100 rounded-2xl flex flex-col justify-between">
              <span className="text-[9px] text-rose-500 font-bold uppercase tracking-wider flex items-center gap-1">
                <Droplet size={11} className="text-rose-400" /> Blood Type
              </span>
              {isEditing ? (
                <input
                  type="text"
                  value={tempProfile.bloodGroup}
                  onChange={(e) => handleChange("bloodGroup", e.target.value)}
                  className="w-full mt-1.5 border border-rose-200 rounded-lg p-1 text-xs focus:ring-1 focus:ring-rose-600 outline-none font-bold text-rose-800 bg-white"
                />
              ) : (
                <span className="text-base font-black text-rose-700 mt-2">{profile.bloodGroup}</span>
              )}
            </div>

            {/* Height */}
            <div className="p-3.5 bg-slate-50/50 border border-slate-100 rounded-2xl flex flex-col justify-between">
              <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1">
                <Scale size={11} className="text-slate-400" /> Height
              </span>
              {isEditing ? (
                <input
                  type="number"
                  value={tempProfile.height}
                  onChange={(e) => handleChange("height", e.target.value)}
                  className="w-full mt-1.5 border border-slate-200 rounded-lg p-1 text-xs focus:ring-1 focus:ring-green-600 outline-none font-bold text-slate-800 bg-white"
                />
              ) : (
                <span className="text-base font-black text-slate-700 mt-2">{profile.height} cm</span>
              )}
            </div>

            {/* Weight */}
            <div className="p-3.5 bg-slate-50/50 border border-slate-100 rounded-2xl flex flex-col justify-between">
              <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1">
                <Activity size={11} className="text-slate-400" /> Weight
              </span>
              {isEditing ? (
                <input
                  type="number"
                  value={tempProfile.weight}
                  onChange={(e) => handleChange("weight", e.target.value)}
                  className="w-full mt-1.5 border border-slate-200 rounded-lg p-1 text-xs focus:ring-1 focus:ring-green-600 outline-none font-bold text-slate-800 bg-white"
                />
              ) : (
                <span className="text-base font-black text-slate-700 mt-2">{profile.weight} kg</span>
              )}
            </div>

            {/* BMI Display */}
            <div className="p-3.5 bg-green-50/30 border border-green-100 rounded-2xl flex flex-col justify-between">
              <span className="text-[9px] text-[#355126] font-bold uppercase tracking-wider">BMI Index</span>
              <div className="flex items-baseline gap-1.5 mt-2 flex-wrap">
                <span className="text-base font-black text-[#355126]">{bmiDetails.value}</span>
                <span className="text-[8px] font-extrabold px-1.5 py-0.5 rounded-full border bg-white text-green-800 border-green-200/50 uppercase tracking-wide">
                  {bmiDetails.status}
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Grid of Medical & Emergency Cards */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Card 3: Clinical Allergies (4 Columns) */}
        <div className="md:col-span-4 bg-white rounded-3xl p-6 shadow-md border border-green-50 space-y-4">
          <h2 className="text-base font-bold text-rose-800 border-b border-slate-100 pb-3 flex items-center gap-2">
            <ShieldAlert size={18} className="text-rose-500" />
            Allergies
          </h2>
          <div>
            <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Food & Drug Sensitivities</span>
            {isEditing ? (
              <textarea
                value={tempProfile.allergies}
                onChange={(e) => handleChange("allergies", e.target.value)}
                className="w-full mt-2 border border-slate-200 rounded-xl p-3 focus:ring-4 focus:ring-rose-100 focus:border-rose-500 outline-none text-xs font-semibold text-slate-800 bg-slate-50/50 focus:bg-white transition duration-200 h-28 resize-none"
              />
            ) : (
              <div className="p-4 bg-rose-50/10 border border-rose-100/50 rounded-2xl min-h-[110px] mt-2">
                <p className="text-xs text-rose-900 leading-relaxed font-semibold">
                  {profile.allergies || "No drug/food allergies reported."}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Card 4: Medical History & Prescriptions (5 Columns) */}
        <div className="md:col-span-5 bg-white rounded-3xl p-6 shadow-md border border-green-50 space-y-4">
          <h2 className="text-base font-bold text-[#355126] border-b border-slate-100 pb-3 flex items-center gap-2">
            <FileHeart size={18} className="text-green-700" />
            Chronic History & Meds
          </h2>
          
          <div className="grid sm:grid-cols-2 gap-4">
            
            {/* History */}
            <div className="space-y-1">
              <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <FileText size={11} className="text-slate-400" /> Medical History
              </span>
              {isEditing ? (
                <textarea
                  value={tempProfile.medicalHistory}
                  onChange={(e) => handleChange("medicalHistory", e.target.value)}
                  className="w-full mt-1 border border-slate-200 rounded-xl p-2 focus:ring-1 focus:ring-green-600 outline-none text-xs font-semibold text-slate-800 bg-white h-20 resize-none"
                />
              ) : (
                <p className="text-xs text-slate-700 leading-relaxed font-semibold mt-1">
                  {profile.medicalHistory || "None reported."}
                </p>
              )}
            </div>

            {/* Active Meds */}
            <div className="space-y-1">
              <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Flame size={11} className="text-slate-400" /> Active Meds
              </span>
              {isEditing ? (
                <textarea
                  value={tempProfile.medications}
                  onChange={(e) => handleChange("medications", e.target.value)}
                  className="w-full mt-1 border border-slate-200 rounded-xl p-2 focus:ring-1 focus:ring-green-600 outline-none text-xs font-semibold text-slate-800 bg-white h-20 resize-none"
                />
              ) : (
                <p className="text-xs text-slate-700 leading-relaxed font-semibold mt-1">
                  {profile.medications || "None."}
                </p>
              )}
            </div>

          </div>
        </div>

        {/* Card 5: Emergency Contact Details (3 Columns) */}
        <div className="md:col-span-3 bg-white rounded-3xl p-6 shadow-md border border-green-50 space-y-4">
          <h2 className="text-base font-bold text-rose-800 border-b border-slate-100 pb-3 flex items-center gap-2">
            <Heart size={18} className="text-rose-500" />
            Emergency Details
          </h2>

          <div className="space-y-3">
            {/* Contact Name */}
            <div>
              <label className="text-[9px] text-slate-400 font-bold uppercase">Primary Contact</label>
              {isEditing ? (
                <input
                  type="text"
                  value={tempProfile.emergencyName}
                  onChange={(e) => handleChange("emergencyName", e.target.value)}
                  className="w-full mt-1 border border-slate-200 rounded-lg p-1.5 text-xs focus:ring-1 focus:ring-rose-500 outline-none font-bold text-slate-800 bg-white"
                />
              ) : (
                <p className="text-xs text-slate-700 font-bold mt-0.5">{profile.emergencyName}</p>
              )}
            </div>

            {/* Relationship */}
            <div>
              <label className="text-[9px] text-slate-400 font-bold uppercase">Relationship</label>
              {isEditing ? (
                <input
                  type="text"
                  value={tempProfile.emergencyRelation}
                  onChange={(e) => handleChange("emergencyRelation", e.target.value)}
                  className="w-full mt-1 border border-slate-200 rounded-lg p-1.5 text-xs focus:ring-1 focus:ring-rose-500 outline-none font-bold text-slate-800 bg-white"
                />
              ) : (
                <p className="text-xs text-slate-500 font-semibold mt-0.5">{profile.emergencyRelation}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="text-[9px] text-slate-400 font-bold uppercase">Emergency Phone</label>
              {isEditing ? (
                <input
                  type="text"
                  value={tempProfile.emergencyPhone}
                  onChange={(e) => handleChange("emergencyPhone", e.target.value)}
                  className="w-full mt-1 border border-slate-200 rounded-lg p-1.5 text-xs focus:ring-1 focus:ring-rose-500 outline-none font-bold text-slate-800 bg-white"
                />
              ) : (
                <p className="text-xs text-rose-700 font-black tracking-wide mt-0.5">{profile.emergencyPhone}</p>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Profile;