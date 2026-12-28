import { create } from "zustand";

export const useUser = create((set, get) => ({
  globalUser: null,
  loading: false,
  layoutLoading: true,

  setData: (data) => set({ ...data }),
}));
