import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import {
  ArrowLeft,
  Package,
  Clock,
  Calendar,
  CheckCircle,
  XCircle,
} from "lucide-react";
import Menu from "./Menu";

const MOCK_ORDERS = [
  {
    _id: "1",
    orderNumber: "UQ-1001",
    status: "complete",
    createdAt: "2025-01-10T10:30:00",
    updatedAt: "2025-01-11T12:00:00",
    amount: 1200,
    paymentMethod: "Bkash",
    orderItems: [
      { name: "Free Fire Diamonds", quantity: 1, price: 1200, playerId: "FF12345" },
    ],
    user: {
      name: "Nowsin Juthi",
      email: "user@email.com",
      state: "Dhaka",
      note: "Fast delivery please",
    },
  },
];

const OrderDetails = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const found = MOCK_ORDERS.find((o) => o._id === id);
    setOrder(found || null);
  }, [id]);

  const formatDate = (date) =>
    new Date(date).toLocaleString("en-BD", {
      dateStyle: "medium",
      timeStyle: "short",
    });

  const statusColor = {
    pending: "text-yellow-400",
    complete: "text-green-400",
    cancelled: "text-red-400",
  };

  if (!order) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center text-gray-400">
        <XCircle className="text-6xl mb-4" />
        <p>Order not found</p>
        <Link to="/orders" className="text-blue-400 mt-2">
          Back to Orders
        </Link>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Order Details | UniQbd</title>
      </Helmet>

      <div className="min-h-screen p-6 grid grid-cols-12 gap-6 text-gray-100">
        <aside className="col-span-12 lg:col-span-3 bg-box p-4 rounded-xl">
          <Menu />
        </aside>

        <main className="col-span-12 lg:col-span-9 bg-box p-6 rounded-xl space-y-6">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-blue-400">
              Order {order.orderNumber}
            </h1>
            <Link to="/orders" className="flex items-center gap-2 text-gray-300">
              <ArrowLeft size={18} /> Back
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <span className={`font-semibold ${statusColor[order.status]}`}>
              {order.status.toUpperCase()}
            </span>
            {order.status === "complete" && <CheckCircle className="text-green-400" />}
            {order.status === "pending" && <Clock className="text-yellow-400" />}
            {order.status === "cancelled" && <XCircle className="text-red-400" />}
          </div>

          <div className="border border-gray-700 rounded-xl p-4">
            <h2 className="text-xl text-blue-400 flex gap-2 mb-3">
              <Package /> Ordered Items
            </h2>
            {order.orderItems.map((item, i) => (
              <div key={i} className="flex justify-between text-gray-300">
                <span>{item.name} ({item.playerId})</span>
                <span>{item.price} TK</span>
              </div>
            ))}
          </div>

          <div className="flex justify-between text-gray-400">
            <span className="flex gap-2">
              <Calendar size={16} />
              {formatDate(order.updatedAt)}
            </span>
            <span className="text-blue-400 font-semibold">
              Total: {order.amount} TK
            </span>
          </div>
        </main>
      </div>
    </>
  );
};

export default OrderDetails;
