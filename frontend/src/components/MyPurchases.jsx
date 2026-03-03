import React from "react";
import { Package } from "lucide-react";

const MyPurchases = () => {
  const userString = localStorage.getItem("user");
  const user = userString ? JSON.parse(userString) : {};
  const orders = user.orders ?? [];

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-1 italic">
        Orders / My Purchases
      </h1>
      <p className="text-slate-400 text-sm mb-8">View your order history.</p>

      {orders.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-10 text-center">
          <Package className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-500 font-medium">No orders yet.</p>
          <p className="text-slate-400 text-sm italic mt-1">
            Your purchases will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4"
            >
              <p className="font-medium text-slate-700">
                {JSON.stringify(order)}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyPurchases;
