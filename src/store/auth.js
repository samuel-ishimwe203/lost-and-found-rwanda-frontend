// store/useAuthStore.js
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { authService } from '../services/auth.service';

const useAuthStore = create(
  persist(
    (set, get) => ({
      // ================= STATE =================
      user: null,
      token: null,
      loading: false,
      error: null,

      // ================= COMPUTED =================
      isAuthenticated: () => !!get().token,
      isPolice: () => get().user?.role === 'police',
      isAdmin: () => get().user?.role === 'admin',
      getUserName: () => get().user?.name || get().user?.email,

      // ================= ACTIONS =================
      login: async (credentials) => {
        set({ error: null });

        try {
          const response = await authService.login(credentials);
        console.log(response,"services")
          set({
            user: response.user,
            token: response.token,
            loading: false,
          });

          return response;
        } catch (error) {
          set({
            error: error.response?.data?.message || 'Login failed',
            loading: false,
          });
          throw error;
        }
      },

      logout: () => {
        authService.logout();
        set({
          user: null,
          token: null,
          error: null,
          loading: false,
        });
        // Storage is automatically cleared by persist middleware when state is reset
      },

      register: async (userData) => {
        set({ loading: true, error: null });

        try {
          const response = await authService.register(userData);
          set({ loading: false });
          return response;
        } catch (error) {
          set({
            error: error.response?.data?.message || 'Registration failed',
            loading: false,
          });
          throw error;
        }
      },

      registerPolice: async (policeData) => {
        set({ loading: true, error: null });

        try {
          const response = await authService.registerPolice(policeData);
          set({ loading: false });
          return response;
        } catch (error) {
          set({
            error: error.response?.data?.message || 'Police registration failed',
            loading: false,
          });
          throw error;
        }
      },

      fetchCurrentUser: async () => {
        const { token } = get();
        if (!token) return null;

        set({ loading: true });

        try {
          const response = await authService.getCurrentUser();

          set({
            user: response.user,
            loading: false,
          });

          return response;
        } catch (error) {
          if (error.response?.status === 401) {
            get().logout();
          }
          set({ loading: false });
          throw error;
        }
      },

      clearError: () => {
        set({ error: null });
      },

      updateUser: (userData) => {
        set((state) => ({
          user: state.user ? { ...state.user, ...userData } : null,
        }));
      },
    }),
    {
      name: 'auth-storage', // Key name in localStorage
      storage: createJSONStorage(() => localStorage),
      // Optional: Specify which parts of the state to persist
      partialize: (state) => ({
        user: state.user,
        token: state.token,
      }),
    }
  )
);

export default useAuthStore;