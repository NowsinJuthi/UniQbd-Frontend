import React, { useEffect, useState } from "react";
import AdminMenu from "./AdminMenu";
import { Helmet } from "react-helmet";
import { toast } from "react-toastify";
import { Button, Modal } from "antd";
import CategoryForm from "./Form/CategoryForm";
import { motion } from "framer-motion";

const STORAGE_KEY = "admin_notes";

const NoteSelection = () => {
  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState(null);
  const [updateName, setUpdateName] = useState("");
  const [formData, setFormData] = useState({ name: "" });
  const [notes, setNotes] = useState([]);

  // Load notes
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    setNotes(saved);
  }, []);

  const saveNotes = (data) => {
    setNotes(data);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  };

  // Create
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    const newNotes = [
      ...notes,
      { _id: Date.now().toString(), name: formData.name },
    ];

    saveNotes(newNotes);
    setFormData({ name: "" });
    toast.success("Note created");
  };

  // Update
  const handleUpdate = (e) => {
    e.preventDefault();
    if (!updateName.trim()) return;

    const updated = notes.map((n) =>
      n._id === selected._id ? { ...n, name: updateName } : n
    );

    saveNotes(updated);
    setVisible(false);
    toast.success("Note updated");
  };

  // Delete
  const handleDelete = (id) => {
    if (!window.confirm("Delete this note?")) return;
    saveNotes(notes.filter((n) => n._id !== id));
    toast.success("Note deleted");
  };

  return (
    <>
      <Helmet>
        <title>Admin Notes | UniQbd</title>
      </Helmet>

      <div className="min-h-screen p-6 bg-[#0f172a] text-gray-100">
        <div className="grid grid-cols-12 gap-6">
          <aside className="col-span-3 bg-boxbg p-5 rounded-xl">
            <AdminMenu />
          </aside>

          <main className="col-span-9 bg-boxbg p-6 rounded-xl">
            <h2 className="text-2xl font-bold mb-6">Note Management</h2>

            <CategoryForm
              handleSubmit={handleSubmit}
              value={formData.name}
              setValue={(v) => setFormData({ name: v })}
            />

            <table className="w-full mt-6">
              <tbody>
                {notes.map((n) => (
                  <tr key={n._id} className="border-b border-gray-700">
                    <td className="py-3">{n.name}</td>
                    <td className="text-right">
                      <Button
                        onClick={() => {
                          setSelected(n);
                          setUpdateName(n.name);
                          setVisible(true);
                        }}
                      >
                        Edit
                      </Button>
                      <button
                        onClick={() => handleDelete(n._id)}
                        className="ml-3 text-red-400"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <Modal open={visible} footer={null} onCancel={() => setVisible(false)}>
              <CategoryForm
                handleSubmit={handleUpdate}
                value={updateName}
                setValue={setUpdateName}
              />
            </Modal>
          </main>
        </div>
      </div>
    </>
  );
};

export default NoteSelection;
