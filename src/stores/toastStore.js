import { create } from 'zustand';

export const useToastStore = create((set, get) => ({
  toast: null, // { message: string, type: 'error' | 'success' }
  _timer: null,

  show: (message, type = 'error') => {
    const { _timer } = get();
    if (_timer) clearTimeout(_timer);
    const timer = setTimeout(() => {
      set({ toast: null, _timer: null });
    }, 2000); // Auto-dismiss after 2 seconds (matches Flutter's ToastNotifier)
    set({ toast: { message, type }, _timer: timer });
  },

  dismiss: () => {
    const { _timer } = get();
    if (_timer) clearTimeout(_timer);
    set({ toast: null, _timer: null });
  },
}));
