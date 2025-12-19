import React, { useState } from "react";
import { Helmet } from "react-helmet";
import AdminMenu from "./AdminMenu";
import { toast } from "react-toastify";

const UpdateProduct = () => {
  const [product, setProduct] = useState({
    name: "Sample Product",
    quantity: 10,
    description: "",
    isActive: true,
  });

  const update = () => {
    toast.success("Product updated (frontend)");
  };

  return (
    <>
      <Helmet>
        <title>Update Product</title>
      </Helmet>

      <div className="min-h-screen p-6 bg-[#0f172a] text-gray-100">
        <div className="grid grid-cols-12 gap-6">
          <aside className="col-span-3 bg-boxbg p-5 rounded-xl">
            <AdminMenu />
          </aside>

          <main className="col-span-9 bg-boxbg p-6 rounded-xl">
            <h1 className="text-2xl font-bold mb-6">Update Product</h1>

            <input
              value={product.name}
              onChange={(e) => setProduct({ ...product, name: e.target.value })}
              className="w-full p-3 mb-4 bg-gray-800 rounded"
            />

            <button
              onClick={update}
              className="bg-indigo-600 px-6 py-3 rounded"
            >
              Update Product
            </button>
          </main>
        </div>
      </div>
    </>
  );
};

export default UpdateProduct;
