import React, { useState } from "react";
import { toast } from "react-toastify";

const CreateProduct = ({ onProductAdded }) => {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !quantity) {
      toast.error("All fields required");
      return;
    }

    const newProduct = {
      id: Date.now(),
      name,
      quantity,
      isActive: true,
      stockStatus: quantity > 0 ? "In Stock" : "Out of Stock",
    };

    onProductAdded(newProduct);
    toast.success("Product added (frontend)");

    setName("");
    setQuantity("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg"
        placeholder="Product Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg"
        placeholder="Quantity"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      />
      <button className="w-full bg-indigo-600 py-3 rounded-lg text-white">
        Create Product
      </button>
    </form>
  );
};

export default CreateProduct;
