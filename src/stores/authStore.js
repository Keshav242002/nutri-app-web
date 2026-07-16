import { create } from 'zustand';

// Placeholder — fully implemented in Module 1 (Auth).
export const useAuthStore = create(() => ({
  status: 'loading', // 'loading' | 'unauthenticated' | 'authenticated'
  user: null,
  error: null,
}));
