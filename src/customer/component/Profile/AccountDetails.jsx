import React, { useState } from "react";
import { Helmet } from "react-helmet";
import { toast } from "react-toastify";
import Menu from "../Profile/Menu";
import { Eye, EyeOff } from "lucide-react";

const AccountDetails = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState({
    oldPassword: false,
    newPassword: false,
    confirmPassword: false,
  });

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      formData.newPassword &&
      formData.newPassword !== formData.confirmPassword
    ) {
      return toast.error("New Password and Confirm Password do not match!");
    }

    toast.success("Profile updated (frontend only)");

    // Clear password fields
    setFormData((prev) => ({
      ...prev,
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
    }));
  };

  return (
    <>
      <Helmet>
        <title>Account Details | UniQbd</title>
      </Helmet>

      <div className="min-h-screen text-gray-100 p-5">
        <div className="mx-auto grid grid-cols-12 gap-6">
          {/* Sidebar */}
          <aside className="col-span-12 md:col-span-4 lg:col-span-3 bg-box backdrop-blur-md p-6 rounded-3xl shadow-xl border border-gray-700">
            <h2 className="text-3xl font-bold text-blue-400 mb-8 text-center">
              My Account
            </h2>
            <Menu />
          </aside>

          {/* Main Content */}
          <main className="col-span-12 md:col-span-8 lg:col-span-9 bg-box backdrop-blur-md p-8 rounded-3xl shadow-xl border border-gray-700">
            <h1 className="text-4xl font-extrabold text-blue-400 mb-10 text-center">
              Account Details
            </h1>

            <form
              onSubmit={handleSubmit}
              className="max-w-2xl mx-auto space-y-6"
            >
              {[
                "name",
                "email",
                "oldPassword",
                "newPassword",
                "confirmPassword",
              ].map((field) => {
                const isPassword = field.includes("Password");
                const type = isPassword
                  ? showPassword[field]
                    ? "text"
                    : "password"
                  : field === "email"
                  ? "email"
                  : "text";

                const label = field
                  .replace(/([A-Z])/g, " $1")
                  .replace(/^./, (str) => str.toUpperCase());

                return (
                  <div className="relative" key={field}>
                    <input
                      type={type}
                      value={formData[field]}
                      onChange={(e) =>
                        handleChange(field, e.target.value)
                      }
                      required={field === "name" || field === "email"}
                      className="peer p-4 rounded-2xl w-full outline-none
                        border-b border-blue-500 focus:border-blue-500
                        text-gray-100 placeholder-transparent shadow-lg
                        bg-boxbg transition"
                      placeholder={label}
                    />

                    <label
                      className="absolute left-4 top-4 text-gray-400 text-sm
                      pointer-events-none peer-focus:text-blue-400
                      peer-focus:text-xs peer-focus:-translate-y-3
                      transition-all peer-valid:top-1"
                    >
                      {label}
                    </label>

                    {isPassword && formData[field] && (
                      <div
                        onClick={() =>
                          setShowPassword((prev) => ({
                            ...prev,
                            [field]: !prev[field],
                          }))
                        }
                        className="absolute right-4 top-4 text-gray-400
                          cursor-pointer hover:text-blue-400 transition"
                      >
                        {showPassword[field] ? (
                          <EyeOff size={20} />
                        ) : (
                          <Eye size={20} />
                        )}
                      </div>
                    )}
                  </div>
                );
              })}

              <button
                type="submit"
                className="w-full py-4 rounded-2xl bg-gradient-to-r
                  from-blue-600 to-blue-500 hover:from-blue-500
                  hover:to-blue-400 text-white font-bold shadow-xl
                  transition transform hover:scale-105"
              >
                Update Profile
              </button>
            </form>
          </main>
        </div>
      </div>
    </>
  );
};

export default AccountDetails;
