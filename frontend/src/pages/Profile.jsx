import React, { useState } from "react";
import { Outlet, useNavigate, Link, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../store/reducers/userSlice";
import {
  User,
  KeyRound,
  Package,
  Heart,
  MapPin,
  LogOut,
  ChevronRight,
} from "lucide-react";

const navItems = [
  {
    label: "Edit Profile",
    path: "/profile/edit",
    icon: User,
    color: "text-sky-500",
    activeBg: "bg-sky-50 border-l-4 border-sky-500",
  },
  {
    label: "Orders / My Purchases",
    path: "/profile/my-purchases",
    icon: Package,
    color: "text-emerald-500",
    activeBg: "bg-emerald-50 border-l-4 border-emerald-500",
  },
  {
    label: "Saved Items / Wishlist",
    path: "/profile/wishlists-history",
    icon: Heart,
    color: "text-amber-500",
    activeBg: "bg-amber-50 border-l-4 border-amber-500",
  },
  {
    label: "Address Book",
    path: "/profile/addresses",
    icon: MapPin,
    color: "text-violet-500",
    activeBg: "bg-violet-50 border-l-4 border-violet-500",
  },
  {
    label: "Change Password",
    path: "/profile/password",
    icon: KeyRound,
    color: "text-zinc-600",
    activeBg: "bg-zinc-100 border-l-4 border-zinc-500",
  },
];

const ProfileDashboard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();

  const userString = localStorage.getItem("user");
  const user = userString ? JSON.parse(userString) : null;

  const handleLogout = () => {
    localStorage.removeItem("user");
    dispatch(logout());
    navigate("/profile/signin");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* ── LEFT SIDEBAR ── */}
      <aside className="w-72 h-[95vh] bg-white shadow-xl flex flex-col shrink-0">
        {/* Avatar + Info */}
        <div className="bg-gradient-to-br from-indigo-600 to-violet-700 px-6 py-8 text-white">
          <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mb-3 text-3xl font-extrabold select-none uppercase">
            {user?.name?.[0] ?? "U"}
          </div>
          <h2 className="text-xl font-bold truncate">{user?.name ?? "User"}</h2>
          <p className="text-indigo-200 text-sm italic mt-0.5 truncate">
            {user?.email}
          </p>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 py-4">
          {navItems.map(({ label, path, icon: Icon, color, activeBg }) => {
            const active = location.pathname === path;
            return (
              <Link
                key={label}
                to={path}
                className={`w-full flex items-center gap-3 px-5 py-3.5 transition-all duration-200 group no-underline
                  ${active ? `${activeBg} ${color}` : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"}`}
              >
                <Icon
                  className={`w-5 h-5 transition-colors shrink-0 ${active ? color : "text-slate-400 group-hover:text-slate-600"}`}
                />
                <span
                  className={`flex-1 font-medium text-sm ${active ? "italic font-semibold" : ""}`}
                >
                  {label}
                </span>
                <ChevronRight
                  className={`w-4 h-4 transition-all duration-200 shrink-0 ${active ? `${color} opacity-100 translate-x-0.5` : "opacity-0 group-hover:opacity-30"}`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-slate-100">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-all duration-200 font-medium text-sm italic"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* ── RIGHT CONTENT — renders nested route ── */}
      <main className="flex-1 p-10 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default ProfileDashboard;
