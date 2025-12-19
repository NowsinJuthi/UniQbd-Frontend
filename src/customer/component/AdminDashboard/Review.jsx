import React, { useState } from "react";
import AdminMenu from "./AdminMenu";
import { toast } from "react-toastify";

const initialReviews = [
  { _id: "1", product: { name: "Game Pack" }, user: { name: "User A" }, review: "Great!", status: "pending" },
];

const AdminAllReviews = () => {
  const [reviews, setReviews] = useState(initialReviews);

  const approve = (id) =>
    setReviews(reviews.map(r => r._id === id ? { ...r, status: "approved" } : r));

  const remove = (id) =>
    setReviews(reviews.filter(r => r._id !== id));

  return (
    <div className="min-h-screen p-6 bg-[#0f172a] text-gray-100">
      <div className="grid grid-cols-12 gap-6">
        <aside className="col-span-3 bg-boxbg p-5 rounded-xl">
          <AdminMenu />
        </aside>

        <main className="col-span-9 bg-boxbg p-6 rounded-xl">
          <h2 className="text-2xl font-bold mb-6">All Reviews</h2>

          {reviews.map((r) => (
            <div key={r._id} className="border border-gray-700 p-4 rounded mb-3">
              <p>{r.review}</p>
              <div className="mt-3 flex gap-3">
                {r.status === "pending" && (
                  <button onClick={() => approve(r._id)} className="bg-green-600 px-3 py-1 rounded">
                    Approve
                  </button>
                )}
                <button onClick={() => remove(r._id)} className="bg-red-600 px-3 py-1 rounded">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </main>
      </div>
    </div>
  );
};

export default AdminAllReviews;
