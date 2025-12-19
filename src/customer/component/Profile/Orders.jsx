import React, { useState } from "react";
import { Helmet } from "react-helmet";
import { FaBoxOpen } from "react-icons/fa";
import Menu from "../Profile/Menu";
import { useNavigate } from "react-router-dom";

const MOCK_ORDERS = [
  { _id: "1", orderNumber: "UQ-1001", status: "complete", createdAt: "2025-01-10" },
  { _id: "2", orderNumber: "UQ-1002", status: "pending", createdAt: "2025-01-12" },
];

const Orders = () => {
  const [filter, setFilter] = useState("all");
  const navigate = useNavigate();

  const filtered =
    filter === "all"
      ? MOCK_ORDERS
      : MOCK_ORDERS.filter((o) => o.status === filter);

  return (
    <>
      <Helmet>
        <title>My Orders | UniQbd</title>
      </Helmet>

      <div className="min-h-screen p-6 grid grid-cols-12 gap-6 text-gray-100">
        <aside className="col-span-12 lg:col-span-3 bg-box p-5 rounded-xl">
          <Menu />
        </aside>

        <main className="col-span-12 lg:col-span-9 bg-box p-6 rounded-xl">
          <h1 className="text-3xl font-bold text-blue-400 mb-6">My Orders</h1>

          <div className="flex gap-3 mb-6">
            {["all", "pending", "complete", "cancelled"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full ${
                  filter === f ? "bg-blue-600" : "bg-gray-700"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="text-center text-gray-400 py-20">
              <FaBoxOpen className="mx-auto text-5xl mb-4" />
              No orders found
            </div>
          ) : (
            <table className="w-full text-left">
              <thead>
                <tr className="text-gray-400">
                  <th>Order</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((order) => (
                  <tr key={order._id} className="border-t border-gray-700">
                    <td className="py-3 text-blue-400">
                      {order.orderNumber}
                    </td>
                    <td>{order.status}</td>
                    <td>
                      <button
                        onClick={() => navigate(`/order/${order._id}`)}
                        className="text-sm bg-blue-600 px-3 py-1 rounded"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </main>
      </div>
    </>
  );
};

export default Orders;
