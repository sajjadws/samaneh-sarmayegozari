import { create } from "zustand";
import { getUserBySession } from "@/lib/actions-helpers/get-user-by-session";

export const useUser = create((set, get) => ({
  user: null,
  loading: false,

  setUser: (data) => set({ user: data }),

  getUser: async () => {
    set({ loading: true });
    const res = await getUserBySession();

    if (res?.status === 200) {
      get().setUser(res?.data?.data);
    }

    set({ loading: false });

    return res;
  },
}));
