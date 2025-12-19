import { create } from "zustand";
import axios from "axios";

const useSearchStore = create((set) => ({
  keyword: "",
  results: [],
  loading: false,
  error: null,

  setKeyword: (keyword) => set({ keyword }),

  searchProducts: async (keyword) => {
    if (!keyword.trim()) {
      set({ results: [] });
      return;
    }

    set({ loading: true, error: null });

    try {
      const { data } = await axios.get(`/api/v1/search/${keyword}`);
      set({ results: data.results || [], loading: false });
    } catch (error) {
      console.error("Search error:", error);
      set({ error: error.message, loading: false });
    }
  },

  clearResults: () => set({ results: [] }),
}));

export default useSearchStore;
