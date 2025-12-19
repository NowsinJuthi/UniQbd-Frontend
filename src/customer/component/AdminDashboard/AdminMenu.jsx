import React from "react";
import { Link, useLocation } from "react-router-dom";

const AdminMenu = () => {
  const { pathname } = useLocation();

  const links = [
    { path: "/admin", label: "Dashboard" },
    { path: "/admin/add-products", label: "Add Products" },
    { path: "/admin/category", label: "Category" },
    { path: "/admin/orders", label: "Orders" },
  ];

  return (
    <ul className="space-y-2">
      {links.map((l) => (
        <li key={l.path}>
          <Link
            to={l.path}
            className={`block px-4 py-2 rounded ${
              pathname === l.path ? "bg-blue-600" : "hover:bg-gray-800"
            }`}
          >
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default AdminMenu;
