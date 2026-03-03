import React from "react";
import { KeyRound } from "lucide-react";

const ChangePassword = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-1 italic">
        Change Password
      </h1>
      <p className="text-slate-400 text-sm mb-8">
        Keep your account secure with a strong password.
      </p>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 space-y-5 max-w-lg">
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
            Current Password
          </label>
          <input
            type="password"
            placeholder="Enter current password"
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition-all"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
            New Password
          </label>
          <input
            type="password"
            placeholder="Enter new password"
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition-all"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
            Confirm New Password
          </label>
          <input
            type="password"
            placeholder="Re-enter new password"
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition-all"
          />
        </div>
        <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition-all duration-200 active:scale-95 text-sm italic">
          Update Password
        </button>
      </div>
    </div>
  );
};

export default ChangePassword;
