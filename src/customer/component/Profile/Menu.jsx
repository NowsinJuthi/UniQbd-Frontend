import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { GoHome, GoChecklist } from "react-icons/go";
import { PiDownloadSimple, PiMapPinArea } from "react-icons/pi";
import { MdOutlineAccountCircle } from "react-icons/md";
import { GiSelfLove } from "react-icons/gi";
import { ImExit } from "react-icons/im";
import { Helmet } from "react-helmet";

const Menu = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    // Frontend-only logout
    // Optional: clear localStorage/sessionStorage if used
    localStorage.clear();
    navigate("/login");
  };

  const menuItems = [
    {
      path: "/profile",
      label: "Dashboard",
      icon: <GoHome className="text-green-400 text-xl" />,
    },
    {
      path: "/order-info",
      label: "Orders",
      icon: <GoChecklist className="text-blue-400 text-xl" />,
    },
    {
      path: "/downloads",
      label: "Downloads",
      icon: <PiDownloadSimple className="text-yellow-400 text-xl" />,
    },
    {
      path: "/address",
      label: "Address",
      icon: <PiMapPinArea className="text-pink-400 text-xl" />,
    },
    {
      path: "/account-details",
      label: "Account Details",
      icon: <MdOutlineAccountCircle className="text-indigo-400 text-xl" />,
    },
    {
      path: "/wishlist",
      label: "Wishlist",
      icon: <GiSelfLove className="text-rose-400 text-xl" />,
    },
  ];

  return (
    <>
      <Helmet>
        <title>My Account - Menu</title>
      </Helmet>

      <div className="bg-boxbg h-screen backdrop-blur-md border border-gray-700 shadow-lg rounded-2xl p-6 text-gray-200">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;

            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-200 ${
                    isActive
                      ? "bg-blue-500 text-white font-semibold"
                      : "hover:bg-gray-800 hover:text-white"
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}

          {/* Logout */}
          <li>
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 p-3 w-full rounded-xl
                text-red-400 hover:bg-red-600/20 hover:text-red-300
                transition-all duration-200"
            >
              <ImExit className="text-red-400 text-xl" />
              <span className="font-medium">Logout</span>
            </button>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Menu;
