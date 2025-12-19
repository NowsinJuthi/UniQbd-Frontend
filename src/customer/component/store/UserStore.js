import axios from "axios";
import { create } from "zustand";
import Cookies from "js-cookie";
import { toast } from "react-toastify";

axios.defaults.headers.common["Authorization"] = `Bearer ${Cookies.get("token")}`;

const UserStore = create((set) => ({
  // Initial state
  FormData: JSON.parse(localStorage.getItem("formData") || "{}"),
  LoginData: JSON.parse(localStorage.getItem("loginData") || "{}"),
  userLogin: JSON.parse(localStorage.getItem("userLogin") || "null"),
  profileDetails: null,

  ForgotData: JSON.parse(localStorage.getItem("forgotData") || "{}"),

  // Form set functions
  setFormData: (name, value) => {
    set((state) => {
      const newFormData = { ...state.FormData, [name]: value };
      localStorage.setItem("formData", JSON.stringify(newFormData));
      return { FormData: newFormData };
    });
  },

  setLoginData: (name, value) => {
    set((state) => {
      const newLoginData = { ...state.LoginData, [name]: value };
      localStorage.setItem("loginData", JSON.stringify(newLoginData));
      return { LoginData: newLoginData };
    });
  },

  setForgot: (name, value) => {
    set((state) => {
      const newForgotData = { ...state.ForgotData, [name]: value };
      localStorage.setItem("forgotData", JSON.stringify(newForgotData));
      return { ForgotData: newForgotData };
    });
  },

  // Registration
  registerUser: async (formData) => {
    try {
      const res = await axios.post(`/api/v1/register`, formData);
      if (res.data.message === "Register Successful") {
        Cookies.set("token", res.data.jwt);
        const user = {
          name: formData.name,
          email: formData.email,
          role: res.data.role || 0,
        };
        set({ userLogin: user, profileDetails: res.data.user || null });
        localStorage.setItem("userLogin", JSON.stringify(user));
        toast.success("Registration successful!");
      }
      return res;
    } catch (err) {
      console.error("Registration failed:", err);
      throw err;
    }
  },

  // Login
  loginUser: async (LoginData) => {
    try {
      const res = await axios.post(`/api/v1/login`, {
        email: LoginData.email,
        password: LoginData.password,
      });

      if (res.data.message === "Login Success") {
        Cookies.set("token", res.data.jwt);
        Cookies.set("role", res.data.role);

        // API থেকে আসল user info
        const userFromAPI = res.data.user;
        const user = {
          name: userFromAPI?.name || "",
          email: userFromAPI?.email || LoginData.email,
          role: Number(res.data.role) || 0,
        };

        set({ userLogin: user, profileDetails: userFromAPI });
        localStorage.setItem("userLogin", JSON.stringify(user));
        return res.data;
      } else {
        return res.data;
      }
    } catch (error) {
      console.error("Login failed:", error);
      throw error;
    }
  },

  // Forgot Password
  ForgotUser: async (ForgotData) => {
    try {
      const res = await axios.post(`/api/v1/forgot-password`, {
        email: ForgotData.email,
        newPassword: ForgotData.newPassword,
      });

      if (res.data.message === "Password reset Success") {
        const user = { name: ForgotData.name, email: ForgotData.email };
        set({ userLogin: user, profileDetails: res.data.user || null });
        localStorage.setItem("userLogin", JSON.stringify(user));
        return res.data;
      } else {
        return res.data;
      }
    } catch (error) {
      console.error("Password reset failed:", error);
      throw error;
    }
  },

  // Logout
  logOutUser: () => {
    Cookies.remove("token");
    Cookies.remove("role");
    localStorage.removeItem("userLogin");
    localStorage.removeItem("formData");
    localStorage.removeItem("loginData");
    set({ userLogin: null, profileDetails: null });
  },

  // Fetch Profile from API
  profileDetailsRequest: async (updateForm = true) => {
    try {
      const res = await axios.get(`/api/v1/profile`);
      if (res.data?.data?.length > 0) {
        const profile = res.data.data[0];
        set({ profileDetails: profile });

        // Update form fields if needed
        if (updateForm) {
          set((state) => {
            const newFormData = {
              ...state.FormData,
              name: profile.name || "",
              email: profile.email || "",
              oldPassword: "",
              newPassword: "",
              confirmPassword: "",
            };
            localStorage.setItem("formData", JSON.stringify(newFormData));
            return { FormData: newFormData };
          });
        }
      }
    } catch (err) {
      console.error("Profile fetch failed:", err);
    }
  },

  profileSaveRequest: async (postBody) => {
    try {
      const res = await axios.post(`/api/v1/profile`, postBody);
      return res.data?.status === "success";
    } catch (error) {
      console.error("Profile save failed:", error);
      return false;
    }
  },

  // Initialize user from localStorage
  initUser: () => {
    const user = JSON.parse(localStorage.getItem("userLogin"));
    if (user) set({ userLogin: user });
  },

  isLogin: () => !!Cookies.get("token"),
}));

export default UserStore;
