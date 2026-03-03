import React from "react";
import { useSelector } from "react-redux";

const EditProfile = () => {
  const userString = localStorage.getItem("user");
  const user = userString ? JSON.parse(userString) : {};

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-1 italic">
        Edit Profile
      </h1>
      <p className="text-slate-400 text-sm mb-8">
        Update your personal information.
      </p>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 space-y-6 max-w-lg">
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
            Full Name
          </label>
          <div className="px-4 py-3 bg-slate-50 rounded-xl text-slate-700 font-medium border border-slate-200">
            {user.name || "—"}
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
            Email
          </label>
          <div className="px-4 py-3 bg-slate-50 rounded-xl text-slate-700 font-medium border border-slate-200">
            {user.email || "—"}
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
            Role
          </label>
          <div className="px-4 py-3 bg-slate-50 rounded-xl border border-slate-200">
            <span
              className={`text-sm font-semibold px-2 py-0.5 rounded-full ${user.isAdmin ? "bg-indigo-100 text-indigo-600" : "bg-slate-200 text-slate-600"}`}
            >
              {user.isAdmin ? "Admin" : "Customer"}
            </span>
          </div>
        </div>
        <p className="text-xs italic text-slate-400">
          ✏️ Edit functionality coming soon.
        </p>
      </div>
    </div>
  );
};

export default EditProfile;
