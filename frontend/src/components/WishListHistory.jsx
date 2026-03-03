import React from "react";
import { Heart } from "lucide-react";

const WishListHistory = () => {
  const userString = localStorage.getItem("user");
  const user = userString ? JSON.parse(userString) : {};
  const wishlist = user.wishlist ?? [];

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-1 italic">
        Saved Items / Wishlist
      </h1>
      <p className="text-slate-400 text-sm mb-8">
        Your saved and favourite items.
      </p>

      {wishlist.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-10 text-center">
          <Heart className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-500 font-medium">Your wishlist is empty.</p>
          <p className="text-slate-400 text-sm italic mt-1">
            Save items you love and find them here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {wishlist.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm"
            >
              <p className="font-medium text-slate-700">
                {JSON.stringify(item)}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WishListHistory;
