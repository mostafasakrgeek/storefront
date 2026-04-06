'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { OrderSuccessState } from '../types';

export const useOrderSuccessStore = create<OrderSuccessState>()(
  persist(
    (set) => ({
      snapshot: null,
      setSnapshot: (snapshot) => set({ snapshot }),
      clearSnapshot: () => set({ snapshot: null }),
    }),
    {
      name: 'order-success',
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
