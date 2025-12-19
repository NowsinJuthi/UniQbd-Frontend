import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import axios from "axios";
import { toast } from "react-toastify";
import { Button, Modal } from "antd";
import { motion } from "framer-motion";
import AdminMenu from "./AdminMenu";
import CategoryForm from "./Form/CategoryForm";

const Category = () => {
  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState(null);
  const [updateName, setUpdateName] = useState("");
  const [formData, setFormData] = useState({ name: "" });
  const [categories, setCategories] = useState([]);

  // Create category
  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = formData.name.trim();
    if (!name) return;
    try {
      const { data } = await axios.post("/api/v1/create-category", { name });
      if (data?.success) {
        toast.success(`Category "${name}" created`);
        setFormData({ name: "" });
        getAllCategories();
      } else {
        toast.error(data?.message || "Failed to create category");
      }
    } catch (error) {
      console.error("Create category error:", error.response || error);
    }
  };

  // Fetch all categories
  const getAllCategories = async () => {
    try {
      const { data } = await axios.get("/api/v1/get-category");
      if (data?.success) setCategories(data?.category);
    } catch (error) {
      console.error("Fetch categories error:", error);
    }
  };

  useEffect(() => {
    getAllCategories();
  }, []);

  // Update category
  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!updateName.trim()) {
      toast.error("Category name cannot be empty");
      return;
    }
    try {
      const { data } = await axios.put(
        `/api/v1/update-category/${selected._id}`,
        { name: updateName }
      );
      if (data?.success) {
        toast.success(`Category "${updateName}" updated`);
        setUpdateName("");
        setSelected(null);
        setVisible(false);
        getAllCategories();
      } else {
        toast.error(data?.message || "Failed to update category");
      }
    } catch (error) {
      console.error("Update category error:", error.response || error);
    }
  };

  // Delete category
  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) return;
    try {
      const { data } = await axios.delete(`/api/v1/delete-category/${id}`);
      if (data?.success) {
        toast.success(`Category "${name}" deleted`);
        getAllCategories();
      } else {
        toast.error(data?.message || "Failed to delete category");
      }
    } catch (error) {
      console.error("Delete category error:", error.response || error);
    }
  };

  // Derived stats
  const totalCategories = categories.length;
  const recentlyAdded =
    categories.length > 0
      ? new Date(categories[categories.length - 1].createdAt).toLocaleDateString()
      : "N/A";

  return (
    <>
      <Helmet>
        <title>Admin Category | UniQbd</title>
      </Helmet>

      <div className="relative min-h-screen text-gray-100 p-6 overflow-x-hidden">
        <div className="grid grid-cols-12 gap-6">
          {/* Sidebar */}
          <div
            className="menu col-span-12 md:col-span-4 lg:col-span-3
             bg-boxbg backdrop-blur-lg p-5 rounded-2xl shadow-lg border border-gray-700"
          >
            <h2 className="text-2xl font-semibold text-blue-400 mb-6">
              Admin Panel
            </h2>
            <AdminMenu />
          </div>

          {/* Main Content */}
          <div
            className="col-span-12 md:col-span-8 lg:col-span-9
             bg-box backdrop-blur-lg p-5 rounded-2xl shadow-lg border border-gray-700">
            <h2 className="text-2xl font-semibold text-blue-500 mb-6">
              Category Management
            </h2>

            {/* Stats Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
              {[
                {
                  label: "Total Categories",
                  value: totalCategories,
                  color: "text-blue-400",
                  glow: "shadow-blue-500/30",
                },
                {
                  label: "Recently Added",
                  value: recentlyAdded,
                  color: "text-green-400",
                  glow: "shadow-green-500/30",
                },
                {
                  label: "Active Categories",
                  value: totalCategories > 0 ? totalCategories : 0,
                  color: "text-yellow-400",
                  glow: "shadow-yellow-500/30",
                },
              ].map((card, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  className={`bg-boxbg border border-gray-700 p-5 rounded-xl shadow-lg ${card.glow}`}
                >
                  <h3 className="text-sm font-medium text-gray-300 mb-2 uppercase">
                    {card.label}
                  </h3>
                  <p className={`text-3xl font-bold ${card.color}`}>
                    {card.value}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Add Category */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-boxbg border border-gray-700 p-5 rounded-xl shadow-lg mb-8"
            >
              <h3 className="text-lg font-semibold text-blue-500 mb-4">
                Add New Category
              </h3>
              <CategoryForm
                handleSubmit={handleSubmit}
                value={formData.name}
                setValue={(value) => setFormData({ ...formData, name: value })}
              />
            </motion.div>

            {/* Categories Table */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#0f172a]/70 border border-gray-700 p-5 rounded-xl shadow-lg"
            >
              <h3 className="text-lg font-semibold text-blue-500 mb-4">
                Existing Categories
              </h3>
              <div className="overflow-x-auto rounded-xl border border-gray-700">
                <table className="min-w-full divide-y divide-gray-700">
                  <thead className="bg-[#1e293b] text-gray-300 uppercase text-sm tracking-wide">
                    <tr>
                      <th className="px-6 py-3 text-left">Category Name</th>
                      <th className="px-6 py-3 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-700">
                    {categories.length > 0 ? (
                      categories.map((c, index) => (
                        <motion.tr
                          key={c._id}
                          whileHover={{ scale: 1.01, backgroundColor: "#1e293b" }}
                          transition={{ duration: 0.2 }}
                        >
                          <td className="px-6 py-4 text-gray-200 font-medium">
                            {index + 1}. {c.name}
                          </td>
                          <td className="px-6 py-4 text-center space-x-3">
                            <Button
                              type="primary"
                              className="!bg-green-500 hover:!bg-green-600 text-white font-semibold rounded-lg px-4 py-1 shadow-md"
                              onClick={() => {
                                setSelected(c);
                                setUpdateName(c.name);
                                setVisible(true);
                              }}
                            >
                              Edit
                            </Button>
                            <button
                              onClick={() => handleDelete(c._id, c.name)}
                              className="text-red-400 hover:text-red-300 font-semibold transition-all"
                            >
                              Delete
                            </button>
                          </td>
                        </motion.tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan="2"
                          className="py-6 text-center text-gray-500 italic"
                        >
                          No categories found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </motion.div>

            {/* Update Modal */}
            <Modal
              open={visible}
              footer={null}
              onCancel={() => setVisible(false)}
              title={
                <h2 className="text-xl font-bold text-green-400">
                  Update Category
                </h2>
              }
            >
              <CategoryForm
                value={updateName}
                setValue={setUpdateName}
                handleSubmit={handleUpdate}
              />
            </Modal>
          </div>
        </div>
      </div>
    </>
  );
};

export default Category;
