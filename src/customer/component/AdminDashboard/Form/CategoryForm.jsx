import React from "react";

const CategoryForm = ({ handleSubmit, value, setValue, submitText = "Submit" }) => {
  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Category name"
        className="flex-1 px-4 py-2 rounded-lg bg-gray-800 border border-gray-600 text-white"
        required
      />
      <button className="bg-blue-600 px-6 py-2 rounded-lg text-white">
        {submitText}
      </button>
    </form>
  );
};

export default CategoryForm;
