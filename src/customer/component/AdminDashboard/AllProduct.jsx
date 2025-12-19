import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import { FaBoxOpen, FaEdit, FaTrash, FaEye } from "react-icons/fa";
import { motion } from "framer-motion";
import AdminMenu from "./AdminMenu";

const AllProduct = () => {
  const [products, setProducts] = useState([]);
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalCategories: 0,
    totalStock: 0,
    activeProducts: 0,
  });

  // Fetch all products
  const getAllProducts = async () => {
    try {
      const { data } = await axios.get("/api/v1/get-product");
      setProducts(data.products || []);

      // Calculate stats
      const totalProducts = data.products.length;
      const totalCategories = new Set(
        data.products.map((p) => p.category?.name)
      ).size;
      const totalStock = data.products.filter((p) => p.quantity > 0).length;
      const activeProducts = data.products.filter((p) => p.isActive).length || 0;

      setStats({ totalProducts, totalCategories, totalStock, activeProducts });
    } catch (error) {
      console.error("Error fetching products:", error);
      toast.error("Error fetching products: " + error.message);
    }
  };

  useEffect(() => {
    getAllProducts();
  }, []);

  // Delete handler
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      const { data } = await axios.delete(`/api/v1/delete-product/${id}`);
      if (data?.success) {
        toast.success("Product deleted successfully");
        getAllProducts();
      } else {
        toast.error("Failed to delete product");
      }
    } catch (error) {
      console.error(error);
      toast.error("Error deleting product: " + error.message);
    }
  };

  return (
    <div className="min-h-screen relative text-gray-100 p-6 overflow-x-hidden bg-[#0f172a]">
      <div className="grid grid-cols-12 gap-6">
        {/* Sidebar */}
        <aside className="col-span-12 md:col-span-4 lg:col-span-3 bg-boxbg backdrop-blur-lg p-5 rounded-2xl shadow-lg border border-gray-700">
          <h2 className="text-2xl font-semibold text-blue-400 mb-6 text-center">
            Admin Panel
          </h2>
          <AdminMenu />
        </aside>

        {/* Main Content */}
        <main className="col-span-12 md:col-span-8 lg:col-span-9 bg-boxbg backdrop-blur-lg p-6 rounded-2xl shadow-lg border border-gray-700">
          <h2 className="text-2xl font-semibold text-blue-400 mb-6">
            Product Management
          </h2>

          {/* Stats Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {[
              {
                label: "Total Products",
                value: stats.totalProducts,
                color: "text-blue-400",
                glow: "shadow-blue-500/30",
              },
              {
                label: "Categories",
                value: stats.totalCategories,
                color: "text-yellow-400",
                glow: "shadow-yellow-500/30",
              },
              {
                label: "In Stock Items",
                value: stats.totalStock,
                color: "text-green-400",
                glow: "shadow-green-500/30",
              },
              {
                label: "Active Products",
                value: stats.activeProducts,
                color: "text-purple-400",
                glow: "shadow-purple-500/30",
              },
            ].map((card, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className={`bg-[#111827]/70 border border-gray-700 p-5 rounded-xl shadow-lg ${card.glow}`}
              >
                <h3 className="text-sm font-medium text-gray-300 mb-2 uppercase">
                  {card.label}
                </h3>
                <p className={`text-3xl font-bold ${card.color}`}>{card.value}</p>
              </motion.div>
            ))}
          </div>

          {/* Product Table */}
          <div className="overflow-x-auto rounded-xl border border-gray-700 bg-[#111827]/70 shadow-xl">
            <table className="min-w-full divide-y divide-gray-800">
              <thead className="bg-gray-800">
                <tr>
                  {["Photo", "Name", "Category", "Stock Status", "Status", "Actions"].map(
                    (head) => (
                      <th
                        key={head}
                        className="px-6 py-3 text-left text-gray-200 uppercase tracking-wider text-sm"
                      >
                        {head}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {products.length === 0 ? (
                  <tr>
                    <td
                      colSpan="6"
                      className="text-center py-8 text-gray-500 italic"
                    >
                      No products found
                    </td>
                  </tr>
                ) : (
                  products.map((p) => (
                    <tr
                      key={p._id}
                      className="hover:bg-gray-850 transition-colors duration-200"
                    >
                      {/* Photo */}
                      <td className="px-6 py-4">
                        <Link to={`/admin/update-products/${p.slug}`}>
                          <img
                            src={`/api/v1/get-product-photo/${p._id}`}
                            alt={p.name}
                            className="w-16 h-16 object-cover rounded-lg border border-gray-700 hover:scale-110 transition-transform duration-300"
                          />
                        </Link>
                      </td>

                      {/* Name */}
                      <td className="px-6 py-4 font-medium text-white hover:text-emerald-400 transition">
                        <Link to={`/admin/update-products/${p.slug}`}>{p.name}</Link>
                      </td>

                      {/* Category */}
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-purple-700 text-purple-200 rounded-full text-sm">
                          {p.category?.name || "Uncategorized"}
                        </span>
                      </td>

                      {/* Stock Status */}
                      <td className="px-6 py-4">
                        {p.stockStatus === "In Stock" ? (
                          <span className="px-3 py-1 bg-green-600 text-green-100 rounded-full text-sm">
                            In Stock
                          </span>
                        ) : (
                          <span className="px-3 py-1 bg-red-600 text-red-100 rounded-full text-sm">
                            Out of Stock
                          </span>
                        )}
                      </td>

                      {/* Product Status */}
                      <td className="px-6 py-4">
                        {p.isActive ? (
                          <span className="px-3 py-1 bg-blue-600 text-white rounded-full text-sm">
                            Active
                          </span>
                        ) : (
                          <span className="px-3 py-1 bg-gray-500 text-white rounded-full text-sm">
                            Inactive
                          </span>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4 text-center">
                        <div className="flex justify-center gap-2">
                          <button className="p-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-blue-400 transition-all" title="View">
                            <FaEye />
                          </button>
                          <Link to={`/admin/update-products/${p.slug}`}>
                            <button className="p-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-yellow-400 transition-all" title="Edit">
                              <FaEdit />
                            </button>
                          </Link>
                          <button onClick={() => handleDelete(p._id)} className="p-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-red-500 transition-all" title="Delete">
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <p className="text-gray-500 text-xs text-center mt-6">
            Showing {products.length} product{products.length !== 1 && "s"}
          </p>
        </main>
      </div>
    </div>
  );
};

export default AllProduct;
