import React from "react";
import useWishlist from "../hooks/useWishlist";
import useCart from "../hooks/useCart";
import { formatPrice } from "../utils/formatters";
import { Link } from "react-router-dom";

const WishListHistory = () => {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (wishlistItems.length === 0)
    return (
      <div>
        <h1 className="text-2xl font-bold text-slate-800 mb-1 italic">
          Saved Items
        </h1>
        <p className="text-slate-400 text-sm mb-6">
          Products you have saved for later.
        </p>
        <div className="text-center py-16 text-gray-400">
          <p className="text-4xl mb-3">🤍</p>
          <p>No saved items yet.</p>
          <Link
            to="/"
            className="mt-4 inline-block text-indigo-600 font-semibold hover:underline"
          >
            Browse Products →
          </Link>
        </div>
      </div>
    );

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-1 italic">
        Saved Items
      </h1>
      <p className="text-slate-400 text-sm mb-6">
        {wishlistItems.length} item{wishlistItems.length !== 1 && "s"} saved.
      </p>
      <div className="flex flex-col gap-3">
        {wishlistItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-4"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-14 h-14 object-contain bg-gray-50 rounded-lg p-1"
            />
            <div className="flex-1 min-w-0">
              <p className="text-gray-800 font-bold text-sm line-clamp-1">
                {item.title}
              </p>
              <p className="text-indigo-600 font-extrabold text-sm">
                {formatPrice(item.price)}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => addToCart(item)}
                className="text-xs bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-3 py-1.5 rounded-lg cursor-pointer border-0"
              >
                🛒 Cart
              </button>
              <button
                onClick={() => removeFromWishlist(item.id)}
                className="text-xs border border-red-300 text-red-400 hover:bg-red-50 font-bold px-3 py-1.5 rounded-lg cursor-pointer bg-white"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WishListHistory;
