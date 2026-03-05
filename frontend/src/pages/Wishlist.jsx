import React from "react";
import { Link } from "react-router-dom";
import useWishlist from "../hooks/useWishlist";
import useCart from "../hooks/useCart";
import { formatPrice } from "../utils/formatters";

const Wishlist = () => {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (wishlistItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center gap-4 font-sans">
        <p className="text-6xl">🤍</p>
        <p className="text-gray-400 text-xl font-semibold">
          Your wishlist is empty
        </p>
        <Link
          to="/"
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-2.5 rounded-xl transition-colors no-underline"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10 font-sans">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-extrabold text-gray-800 mb-8">
          ❤️ Wishlist
          <span className="ml-3 text-base font-semibold text-pink-500 bg-pink-50 px-3 py-1 rounded-full">
            {wishlistItems.length}{" "}
            {wishlistItems.length === 1 ? "item" : "items"}
          </span>
        </h1>

        <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-5">
          {wishlistItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-gray-200 shadow-sm flex flex-col overflow-hidden"
            >
              {/* Image */}
              <div className="h-44 bg-gray-100 flex items-center justify-center p-4">
                <img
                  src={item.image}
                  alt={item.title}
                  className="max-h-36 max-w-[80%] object-contain"
                />
              </div>

              {/* Details */}
              <div className="flex flex-col flex-1 gap-2 p-4">
                <span className="text-xs font-semibold text-indigo-500 uppercase tracking-wider">
                  {item.category}
                </span>
                <h2 className="text-gray-800 font-bold text-sm leading-snug line-clamp-2">
                  {item.title}
                </h2>
                <p className="text-indigo-600 font-extrabold text-lg mt-auto">
                  {formatPrice(item.price)}
                </p>

                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => addToCart(item)}
                    className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2 rounded-lg cursor-pointer border-0 transition-colors"
                  >
                    🛒 Add to Cart
                  </button>
                  <button
                    onClick={() => removeFromWishlist(item.id)}
                    className="flex-1 border border-red-300 text-red-400 hover:bg-red-50 text-xs font-bold py-2 rounded-lg cursor-pointer bg-white transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
