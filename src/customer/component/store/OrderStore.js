import { create } from "zustand";

const OrderStore = create((set) => ({
  refreshOrders: false,
  toggleRefresh: () => set((state) => ({ refreshOrders: !state.refreshOrders })),
}));

export default OrderStore;
