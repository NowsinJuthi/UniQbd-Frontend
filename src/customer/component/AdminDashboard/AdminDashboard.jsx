import React from "react";
import AdminMenu from "./AdminMenu";

const AdminDashboard = () => {
  const stats = [
    { label: "Total Orders", value: 120 },
    { label: "Pending", value: 20 },
    { label: "Approved", value: 90 },
    { label: "Rejected", value: 10 },
  ];

  return (
    <div className="grid grid-cols-12 gap-6 p-6 text-white">
      <div className="col-span-3 bg-gray-900 p-4 rounded-xl">
        <AdminMenu />
      </div>

      <div className="col-span-9 bg-gray-900 p-6 rounded-xl">
        <h2 className="text-2xl font-bold mb-6">Dashboard</h2>

        <div className="grid grid-cols-4 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-gray-800 p-4 rounded-xl">
              <p className="text-gray-400">{s.label}</p>
              <p className="text-3xl font-bold">{s.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
