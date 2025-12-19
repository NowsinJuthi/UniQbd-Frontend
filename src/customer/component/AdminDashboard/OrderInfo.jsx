import React, { useMemo, useState } from "react";
import { Helmet } from "react-helmet";
import AdminMenu from "./AdminMenu";
import { Select, Modal } from "antd";
import { FaBoxOpen } from "react-icons/fa";
import { toast } from "react-toastify";

const mockOrder = {
  _id: "1",
  orderNumber: "ORD-1001",
  transactionId: "TXN123456",
  status: "Pending",
  paymentMethod: "Bkash",
  createdAt: new Date(),
  note: "",
  orderItems: [
    { _id: "p1", name: "Game Top-Up", quantity: 1, price: 500 },
  ],
  address: {
    userName: "Demo User",
    mobileNumber: "01700000000",
    email: "demo@gmail.com",
    state: "Dhaka",
  },
};

const OrderDelivery = () => {
  const [order, setOrder] = useState(mockOrder);
  const [status, setStatus] = useState(order.status);
  const [note, setNote] = useState("");

  const subtotal = useMemo(
    () => order.orderItems.reduce((a, i) => a + i.price * i.quantity, 0),
    [order]
  );

  const updateOrder = () => {
    setOrder({ ...order, status, note });
    toast.success("Order updated (frontend)");
  };

  const deleteOrder = () => {
    Modal.confirm({
      title: "Delete Order?",
      onOk: () => {
        setOrder(null);
        toast.success("Order deleted");
      },
    });
  };

  if (!order) return <div className="p-10 text-gray-400">Order removed.</div>;

  return (
    <div className="min-h-screen bg-[#0f172a] p-6 text-gray-100">
      <Helmet>
        <title>Order Delivery</title>
      </Helmet>

      <div className="grid grid-cols-12 gap-6">
        <aside className="col-span-3 bg-boxbg p-5 rounded-xl">
          <AdminMenu />
        </aside>

        <main className="col-span-9 bg-boxbg p-6 rounded-xl">
          <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <FaBoxOpen /> Order Delivery
          </h1>

          <Select
            value={status}
            onChange={setStatus}
            className="w-40"
            options={[
              { value: "Pending" },
              { value: "Complete" },
              { value: "Cancelled" },
            ]}
          />

          <button
            onClick={updateOrder}
            className="ml-3 bg-blue-600 px-4 py-2 rounded"
          >
            Update
          </button>

          <button
            onClick={deleteOrder}
            className="ml-3 bg-red-600 px-4 py-2 rounded"
          >
            Delete
          </button>

          <p className="mt-4">Subtotal: {subtotal} TK</p>
        </main>
      </div>
    </div>
  );
};

export default OrderDelivery;
