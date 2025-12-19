import React, { useState } from "react";
import AdminMenu from "./AdminMenu";
import CreateProduct from "./Form/CreateProduct";

const AddProducts = () => {
  const [products, setProducts] = useState([]);

  return (
    <div className="grid grid-cols-12 gap-6 p-6 text-white">
      <div className="col-span-3 bg-gray-900 p-4 rounded-xl">
        <AdminMenu />
      </div>

      <div className="col-span-9 bg-gray-900 p-6 rounded-xl">
        <h2 className="text-2xl font-bold mb-6">Add Product</h2>

        <CreateProduct
          onProductAdded={(product) =>
            setProducts((prev) => [...prev, product])
          }
        />

        {products.length > 0 && (
          <div className="mt-8">
            <h3 className="text-xl mb-3">Products</h3>
            {products.map((p) => (
              <div key={p.id} className="bg-gray-800 p-3 rounded mb-2">
                {p.name} — Qty: {p.quantity}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AddProducts;
