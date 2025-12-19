import React from "react";
import AdminMenu from "./AdminMenu";

const CustomerOrder = () => {
  const orders = [
    { id: 1, number: "ORD-101", amount: 500, status: "Pending" },
    { id: 2, number: "ORD-102", amount: 900, status: "Approved" },
  ];

  return (
    <div className="grid grid-cols-12 gap-6 p-6 text-white">
      <div className="col-span-3 bg-gray-900 p-4 rounded-xl">
        <AdminMenu />
      </div>

      <div className="col-span-9 bg-gray-900 p-6 rounded-xl">
        <h2 className="text-2xl font-bold mb-6">Customer Orders</h2>

        {orders.map((o) => (
          <div key={o.id} className="bg-gray-800 p-4 rounded mb-3">
            {o.number} — {o.amount} TK — {o.status}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CustomerOrder;
