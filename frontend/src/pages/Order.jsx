import React from "react";
import { Link } from "react-router-dom";
import useOrders from "../hooks/useOrders";
import { formatPrice, formatDate } from "../utils/formatters";

const statusColor = {
  Confirmed: "bg-green-100 text-green-600",
  Pending: "bg-yellow-100 text-yellow-600",
  Cancelled: "bg-red-100 text-red-500",
};

const Order = () => {
  const { orders } = useOrders();

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center gap-4 font-sans">
        <p className="text-6xl">📦</p>
        <p className="text-gray-400 text-xl font-semibold">No orders yet</p>
        <Link
          to="/"
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-2.5 rounded-xl transition-colors no-underline"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10 font-sans">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-extrabold text-gray-800 mb-8">
          📦 My Orders
          <span className="ml-3 text-base font-semibold text-emerald-500 bg-emerald-50 px-3 py-1 rounded-full">
            {orders.length} {orders.length === 1 ? "order" : "orders"}
          </span>
        </h1>

        <div className="flex flex-col gap-5">
          {[...orders].reverse().map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5"
            >
              {/* Order header */}
              <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                <div>
                  <p className="text-xs text-gray-400 font-medium">Order ID</p>
                  <p className="text-sm font-bold text-gray-700">#{order.id}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium">Date</p>
                  <p className="text-sm font-bold text-gray-700">
                    {formatDate(order.date)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium">Total</p>
                  <p className="text-lg font-extrabold text-indigo-600">
                    {formatPrice(order.total)}
                  </p>
                </div>
                <span
                  className={`text-xs font-bold px-3 py-1 rounded-full ${statusColor[order.status] ?? "bg-gray-100 text-gray-500"}`}
                >
                  {order.status}
                </span>
              </div>

              {/* Items */}
              <div className="flex flex-col gap-2">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-12 h-12 object-contain bg-white rounded-lg p-1"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-gray-800 font-semibold text-sm line-clamp-1">
                        {item.title}
                      </p>
                      <p className="text-xs text-gray-400">{item.category}</p>
                    </div>
                    <p className="text-indigo-600 font-bold text-sm flex-shrink-0">
                      {formatPrice(item.price)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Order;
