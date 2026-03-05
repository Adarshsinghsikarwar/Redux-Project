import React from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import {
  User,
  KeyRound,
  Package,
  Heart,
  MapPin,
  LogOut,
  ChevronRight,
} from "lucide-react";
import useAuth from "../hooks/useAuth";
import useCart from "../hooks/useCart";
import useWishlist from "../hooks/useWishlist";
import useOrders from "../hooks/useOrders";

const navItems = [
  {
    label: "Edit Profile",
    path: "/profile/edit",
    icon: User,
    activeBg: "bg-sky-50 border-l-4 border-sky-500",
    color: "text-sky-500",
  },
  {
    label: "My Purchases",
    path: "/profile/my-purchases",
    icon: Package,
    activeBg: "bg-emerald-50 border-l-4 border-emerald-500",
    color: "text-emerald-500",
    countKey: "orders",
  },
  {
    label: "Saved Items / Wishlist",
    path: "/profile/wishlists-history",
    icon: Heart,
    activeBg: "bg-amber-50 border-l-4 border-amber-500",
    color: "text-amber-500",
    countKey: "wishlist",
  },
  {
    label: "Address Book",
    path: "/profile/addresses",
    icon: MapPin,
    activeBg: "bg-violet-50 border-l-4 border-violet-500",
    color: "text-violet-500",
  },
  {
    label: "Change Password",
    path: "/profile/password",
    icon: KeyRound,
    activeBg: "bg-zinc-100 border-l-4 border-zinc-500",
    color: "text-zinc-600",
  },
];

const ProfileDashboard = () => {
  const location = useLocation();
  const { user, handleLogout } = useAuth(); // ✅ hook
  const { cartItems } = useCart(); // for counts
  const { wishlistItems } = useWishlist();
  const { orders } = useOrders();

  const counts = { orders: orders.length, wishlist: wishlistItems.length };

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* ── Sidebar ── */}
      <aside className="w-72 min-h-screen bg-white shadow-xl flex flex-col shrink-0">
        {/* Avatar */}
        <div className="bg-gradient-to-br from-indigo-600 to-violet-700 px-6 py-8 text-white">
          <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mb-3 text-3xl font-extrabold uppercase select-none">
            {user?.name?.[0] ?? "U"}
          </div>
          <h2 className="text-xl font-bold truncate">{user?.name ?? "User"}</h2>
          <p className="text-indigo-200 text-sm italic mt-0.5 truncate">
            {user?.email}
          </p>
          {/* Quick counts */}
          <div className="flex gap-4 mt-4 text-xs font-semibold">
            <span className="bg-white/20 px-2 py-1 rounded-lg">
              🛒 {cartItems.length} cart
            </span>
            <span className="bg-white/20 px-2 py-1 rounded-lg">
              ❤️ {wishlistItems.length} saved
            </span>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4">
          {navItems.map(
            ({ label, path, icon: Icon, color, activeBg, countKey }) => {
              const active = location.pathname === path;
              return (
                <Link
                  key={label}
                  to={path}
                  className={`w-full flex items-center gap-3 px-5 py-3.5 transition-all duration-200 group no-underline ${
                    active
                      ? `${activeBg} ${color}`
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 shrink-0 ${active ? color : "text-slate-400 group-hover:text-slate-600"}`}
                  />
                  <span
                    className={`flex-1 font-medium text-sm ${active ? "italic font-semibold" : ""}`}
                  >
                    {label}
                  </span>
                  {countKey && counts[countKey] > 0 && (
                    <span
                      className={`text-xs font-bold px-1.5 py-0.5 rounded-full ${active ? "bg-white/60" : "bg-slate-100"}`}
                    >
                      {counts[countKey]}
                    </span>
                  )}
                  <ChevronRight
                    className={`w-4 h-4 shrink-0 ${active ? `${color} opacity-100` : "opacity-0 group-hover:opacity-30"}`}
                  />
                </Link>
              );
            },
          )}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-slate-100">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-all duration-200 font-medium text-sm italic border-0 bg-transparent cursor-pointer"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* ── Main content ── */}
      <main className="flex-1 p-10 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default ProfileDashboard;
