// src/Pages/Student/Profile.jsx
import React from "react";
import { Mail, Phone, MapPin, Award, BookOpen } from "lucide-react";

function Profile() {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      {/* Top Section */}
      <div className="bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl shadow-lg p-6 text-white flex items-center gap-6">
        <img
          src="https://i.pravatar.cc/150?img=12"
          alt="Student Avatar"
          className="w-28 h-28 rounded-full border-4 border-white shadow-md"
        />
        <div>
          <h1 className="text-2xl font-bold">John Doe</h1>
          <p className="text-white/90">Computer Science Student</p>
          <div className="flex flex-wrap gap-4 mt-3 text-sm">
            <span className="flex items-center gap-1">
              <Mail className="h-4 w-4" /> john.doe@email.com
            </span>
            <span className="flex items-center gap-1">
              <Phone className="h-4 w-4" /> +1 234 567 890
            </span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="bg-white p-5 rounded-xl shadow text-center">
          <BookOpen className="h-6 w-6 text-cyan-600 mx-auto mb-2" />
          <h3 className="text-lg font-bold">12</h3>
          <p className="text-gray-500">Courses</p>
        </div>
        <div className="bg-white p-5 rounded-xl shadow text-center">
          <Award className="h-6 w-6 text-green-600 mx-auto mb-2" />
          
          <p className="text-gray-500">Certificates</p>
        </div>
        
        
      </div>

    
    </div>
  );
}

export default Profile;
