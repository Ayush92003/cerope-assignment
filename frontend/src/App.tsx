import { Route, Routes } from "react-router-dom";
import { useEffect } from "react";
import { Toaster } from "sonner";
// Components
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import AuthRoute from "@/components/AuthRoute";
import OnboardingRoute from "@/components/OnboardingRoute";
import ProfileRoute from "@/components/ProfileRoute";
// Pages
import HomePage from "@/pages/HomePage";
import SignupPage from "@/pages/SignupPage";
import LoginPage from "@/pages/LoginPage";
import SetupPage from "@/pages/SetupPage";
import ProfilePage from "@/pages/ProfilePage";
// Store
import useAuthStore from "@/store/authStore";

export default function App() {
  const { getUser } = useAuthStore();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      getUser();
    }
  }, [getUser]);

  return (
    <div className="flex flex-col w-full h-full bg-signup bg-cover overflow-x-hidden">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/login"
          element={
            <AuthRoute>
              <LoginPage />
            </AuthRoute>
          }
        />
        <Route
          path="/signup"
          element={
            <AuthRoute>
              <SignupPage />
            </AuthRoute>
          }
        />
        <Route
          path="/onboarding"
          element={
            <OnboardingRoute>
              <SetupPage />
            </OnboardingRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProfileRoute>
              <ProfilePage />
            </ProfileRoute>
          }
        />
        <Route path="*" element={<HomePage />} />
      </Routes>
      <Footer />
      <Toaster position="top-center" />
    </div>
  );
}
