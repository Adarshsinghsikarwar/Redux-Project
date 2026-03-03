import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { asyncRemoveFromCart } from "../store/actions/userActions";

const Cart = () => {
  const dispatch = useDispatch();

  const user = useSelector((state) => state.user.user);
  const cartItems = user?.cart ?? [];

  const [quantities, setQuantities] = useState(() =>
    Object.fromEntries(cartItems.map((p) => [p.id, 1])),
  );

  const updateQty = (id, delta) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(1, (prev[id] ?? 1) + delta),
    }));
  };
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * (quantities[item.id] ?? 1),
    0,
  );

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center gap-4 font-sans">
        <p className="text-5xl">🔒</p>
        <p className="text-gray-500 text-lg font-medium">
          Please sign in to view your cart.
        </p>
        <Link
          to="/profile/signin"
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-2.5 rounded-xl transition-colors"
        >
          Sign In
        </Link>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center gap-4 font-sans">
        <p className="text-6xl">🛒</p>
        <p className="text-gray-400 text-xl font-semibold">
          Your cart is empty
        </p>
        <Link
          to="/"
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-2.5 rounded-xl transition-colors"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  // ── Cart with items ────────────────────────────────────
  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10 font-sans">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <h1 className="text-3xl font-extrabold text-gray-800 mb-8">
          🛒 Your Cart
          <span className="ml-3 text-base font-semibold text-indigo-500 bg-indigo-50 px-3 py-1 rounded-full">
            {cartItems.length} {cartItems.length === 1 ? "item" : "items"}
          </span>
        </h1>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* ── Item list ── */}
          <div className="flex-1 flex flex-col gap-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-gray-200 shadow-sm flex items-center gap-4 p-4"
              >
                {/* Image */}
                <div className="w-20 h-20 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="max-h-16 max-w-[70px] object-contain"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-semibold text-indigo-500 uppercase tracking-wider">
                    {item.category}
                  </p>
                  <h2 className="text-gray-800 font-bold text-sm leading-snug line-clamp-2 mt-0.5">
                    {item.title}
                  </h2>
                  <p className="text-indigo-600 font-extrabold text-base mt-1">
                    ${(item.price * (quantities[item.id] ?? 1)).toFixed(2)}
                  </p>
                </div>

                {/* Qty + Remove */}
                <div className="flex flex-col items-center gap-2 flex-shrink-0">
                  {/* Quantity controls */}
                  <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                    <button
                      onClick={() => updateQty(item.id, -1)}
                      className="px-2.5 py-1 text-gray-500 hover:bg-gray-100 font-bold text-sm cursor-pointer border-0 bg-white transition-colors"
                    >
                      −
                    </button>
                    <span className="px-3 text-sm font-semibold text-gray-700">
                      {quantities[item.id] ?? 1}
                    </span>
                    <button
                      onClick={() => updateQty(item.id, 1)}
                      className="px-2.5 py-1 text-gray-500 hover:bg-gray-100 font-bold text-sm cursor-pointer border-0 bg-white transition-colors"
                    >
                      +
                    </button>
                  </div>

                  {/* Remove — dispatches Redux action + PATCHes db.json */}
                  <button
                    onClick={() => dispatch(asyncRemoveFromCart(item.id))}
                    className="text-xs text-red-400 hover:text-red-600 font-semibold cursor-pointer bg-transparent border-0 transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* ── Order summary ── */}
          <div className="lg:w-72 flex-shrink-0">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sticky top-6">
              <h2 className="text-lg font-extrabold text-gray-800 mb-4">
                Order Summary
              </h2>

              <div className="flex flex-col gap-2 text-sm text-gray-500">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-gray-700">
                    ${total.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-semibold text-green-500">Free</span>
                </div>
                <div className="border-t border-gray-100 mt-2 pt-3 flex justify-between text-base font-extrabold text-gray-800">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <button className="mt-5 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl transition-colors cursor-pointer">
                Proceed to Checkout
              </button>

              <Link
                to="/"
                className="mt-3 block text-center text-sm text-indigo-500 hover:underline font-medium"
              >
                ← Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
