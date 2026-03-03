import { NavLink } from "react-router-dom";
import { Search, ShoppingCart, User, Menu, Heart } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const user = localStorage.getItem("user");

  const navLinks = [
    { name: "Home", path: "/", authRequired: false },
    { name: "Products", path: "/products", authRequired: true },
    { name: "About", path: "/about", authRequired: false },
    { name: "Contact", path: "/contact", authRequired: false },
    { name: "Orders", path: "/orders", authRequired: true },
  ];

  const activeStyle = "text-indigo-400 font-semibold";
  const inactiveStyle =
    "text-slate-300 hover:text-white transition-colors duration-200";

  return (
    <nav className="sticky top-0 z-50 w-full bg-slate-900/80 backdrop-blur-md border-b border-slate-800 px-4 py-3 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Logo Section */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">S</span>
          </div>
          <span className="text-white font-bold text-xl tracking-tight hidden sm:block">
            STORE<span className="text-indigo-500">.</span>
          </span>
        </div>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map(
            (link) =>
              (!link.authRequired || user) && (
                <li key={link.name}>
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `relative py-1 group ${isActive ? activeStyle : inactiveStyle}`
                    }
                  >
                    {user && link.name == "Home" ? "" : link.name}
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                  </NavLink>
                </li>
              ),
          )}
        </ul>

        {/* Search & Actions */}
        <div className="flex-1 max-w-md mx-4 hidden lg:block">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-indigo-500 transition-colors" />
            <input
              type="text"
              placeholder="Search products..."
              className="w-full bg-slate-800/50 border border-slate-700 rounded-full py-2 pl-10 pr-4 text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
            />
          </div>
        </div>

        {/* Icons Section */}
        <div className="flex items-center gap-4 text-slate-300">
          <button className="lg:hidden p-2 hover:bg-slate-800 rounded-full transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <NavLink
            to="/wishlists"
            className="p-2 hover:bg-slate-800 rounded-full transition-colors relative"
          >
            <Heart className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-indigo-500 rounded-full"></span>
          </NavLink>
          <NavLink
            to="/carts"
            className="p-2 hover:bg-slate-800 rounded-full transition-colors relative"
          >
            <ShoppingCart className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
              3
            </span>
          </NavLink>
          <NavLink
            to="/profile"
            className="hidden sm:flex p-2 hover:bg-slate-800 rounded-full transition-colors"
          >
            <User className="w-5 h-5" />
          </NavLink>
          <button
            className="md:hidden p-2 hover:bg-slate-800 rounded-full transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden mt-4 pb-4 border-t border-slate-800">
          <ul className="flex flex-col gap-4 mt-4">
            {navLinks.map(
              (link) =>
                (!link.authRequired || user) && (
                  <li key={link.name}>
                    <NavLink
                      to={link.path}
                      onClick={() => setIsMenuOpen(false)}
                      className={({ isActive }) =>
                        isActive ? activeStyle : inactiveStyle
                      }
                    >
                      {link.name}
                    </NavLink>
                  </li>
                ),
            )}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
