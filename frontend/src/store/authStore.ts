import { create } from "zustand";
import { persist } from "zustand/middleware";
import api from "@/lib/api";
import { API_PATHS } from "@/data/apiPaths";
import type { AuthState, User } from "@/types/auth";
import { toast } from "sonner";

const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, password: string) => {
        try {
          set({ isLoading: true });
          const response = await api.post(API_PATHS.LOGIN, { email, password });

          if (response.data.success) {
            console.log("Login response data:", response.data);
            const { token } = response.data;
            localStorage.setItem("token", token);

            // Get user data after successful login
            // await get().getUser();

            toast.success("Login successful!");
          }
        } catch (error: any) {
          const message = error.response?.data?.message || "Login failed";
          toast.error(message);
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },

      signup: async (name: string, email: string, password: string) => {
        try {
          set({ isLoading: true });
          const response = await api.post(API_PATHS.SIGNUP, {
            name,
            email,
            password,
          });

          if (response.data.success) {
            toast.success("Account created successfully! Please login.");
          }
        } catch (error: any) {
          const message = error.response?.data?.message || "Signup failed";
          toast.error(message);
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },

      logout: () => {
        localStorage.removeItem("token");
        set({ user: null, isAuthenticated: false });
        toast.success("Logged out successfully");
      },

      getUser: async () => {
        try {
          set({ isLoading: true });
          const token = localStorage.getItem("token");

          if (!token) {
            set({ user: null, isAuthenticated: false });
            return;
          }

          const response = await api.get(API_PATHS.GET_ME);

          if (response.data.success) {
            set({
              user: response.data.user,
              isAuthenticated: true,
            });
          }
        } catch (error: any) {
          console.error("Failed to fetch user:", error);
          // Don't show toast for 401 errors as they're handled by interceptor
          if (error.response?.status !== 401) {
            toast.error("Failed to fetch user data");
          }
          set({ user: null, isAuthenticated: false });
        } finally {
          set({ isLoading: false });
        }
      },

      updateUser: async (userData: Partial<User>) => {
        try {
          set({ isLoading: true });
          const response = await api.patch(API_PATHS.UPDATE_PROFILE, userData);

          if (response.data.success) {
            // Refresh user data
            await get().getUser();
            toast.success("Profile updated successfully!");
          }
        } catch (error: any) {
          const message =
            error.response?.data?.message || "Failed to update profile";
          toast.error(message);
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

export default useAuthStore;
