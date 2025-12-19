import React, { useState } from "react";
import Menu from "./Menu";

const MOCK_ORDER = {
  _id: "ORD123456",
  orderNumber: "2025-0001",
  status: "Delivered",
  paymentMethod: "Credit Card",
  amount: "120 TK",
  address: {
    userName: "Nowsin",
    email: "nowsin@gmail.com",
    state: "Dhaka",
    mobileNumber: "123-456-7890",
    note: "Thank you for your order",
  },
};

const AddressPage = () => {
  const [order] = useState(MOCK_ORDER);

  return (
    <div className="min-h-screen p-6 bg-[#0f172a] text-gray-100">
      <div className="grid grid-cols-12 gap-6">
        {/* Sidebar */}
        <aside className="col-span-12 md:col-span-4 lg:col-span-3 bg-box p-5 rounded-2xl shadow-lg border border-gray-700">
          <h2 className="text-2xl font-semibold text-blue-400 mb-6 text-center">
            My Account
          </h2>
          <Menu />
        </aside>

        {/* Main Content */}
        <main className="col-span-12 md:col-span-8 lg:col-span-9 space-y-6">
          {/* Customer Info Card */}
          <div className="bg-[#111827]/70 border border-gray-700 rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-blue-400 mb-4">
              Customer Info
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-gray-400 font-medium">Name</p>
                <p className="text-gray-200">{order.address.userName}</p>
              </div>
              <div>
                <p className="text-gray-400 font-medium">Email</p>
                <p className="text-gray-200">{order.address.email}</p>
              </div>
              <div>
                <p className="text-gray-400 font-medium">State</p>
                <p className="text-gray-200">{order.address.state}</p>
              </div>
              <div>
                <p className="text-gray-400 font-medium">Note</p>
                <p className="text-gray-200">{order.address.note}</p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-gray-400 font-medium">Full Address</p>
                <p className="text-gray-200">
                  {`${order.address.userName}, ${order.address.state}, Mobile: ${order.address.mobileNumber}`}
                </p>
              </div>
            </div>
          </div>

          {/* Order Summary Card */}
          <div className="bg-[#111827]/70 border border-gray-700 rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-green-400 mb-4">
              Order Summary
            </h2>
            <p className="text-gray-200">Order ID: {order._id}</p>
            <p className="text-gray-200">Order Number: {order.orderNumber}</p>
            <p className="text-gray-200">Status: {order.status}</p>
            <p className="text-gray-200">Payment Method: {order.paymentMethod}</p>
            <p className="text-gray-200">Amount: {order.amount}</p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AddressPage;
