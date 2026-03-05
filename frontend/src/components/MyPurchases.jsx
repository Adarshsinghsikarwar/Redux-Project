import React from "react";
import useOrders from "../hooks/useOrders";
import { formatPrice, formatDate } from "../utils/formatters";

const statusColor = {
  Confirmed: "bg-green-100 text-green-600",
  Pending: "bg-yellow-100 text-yellow-600",
  Cancelled: "bg-red-100 text-red-500",
};

const MyPurchases = () => {
  const { orders } = useOrders();

  if (orders.length === 0)
    return (
      <div>
        <h1 className="text-2xl font-bold text-slate-800 mb-1 italic">
          My Purchases
        </h1>
        <p className="text-slate-400 text-sm mb-6">Your order history.</p>
        <div className="text-center py-16 text-gray-400">
          <p className="text-4xl mb-3">📦</p>
          <p>No orders yet.</p>
        </div>
      </div>
    );

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-1 italic">
        My Purchases
      </h1>
      <p className="text-slate-400 text-sm mb-6">
        {orders.length} order{orders.length !== 1 && "s"} placed.
      </p>
      <div className="flex flex-col gap-4">
        {[...orders].reverse().map((order) => (
          <div
            key={order.id}
            className="bg-white rounded-xl border border-slate-200 p-4"
          >
            <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
              <div>
                <p className="text-xs text-gray-400">Order #{order.id}</p>
                <p className="text-xs text-gray-500">
                  {formatDate(order.date)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-base font-extrabold text-indigo-600">
                  {formatPrice(order.total)}
                </span>
                <span
                  className={`text-xs font-bold px-2 py-0.5 rounded-full ${statusColor[order.status] ?? "bg-gray-100 text-gray-500"}`}
                >
                  {order.status}
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-9 h-9 object-contain bg-white rounded p-0.5"
                  />
                  <p className="flex-1 text-gray-700 text-xs font-semibold line-clamp-1">
                    {item.title}
                  </p>
                  <p className="text-indigo-500 text-xs font-bold">
                    {formatPrice(item.price)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyPurchases;
