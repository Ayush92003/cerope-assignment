import { useEffect, type ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import useAuthStore from "@/store/authStore";

interface AuthRouteProps {
  children: ReactNode;
}

// Component for routes that should redirect authenticated users away (login/signup)
const AuthRoute = ({ children }: AuthRouteProps) => {
  const { isAuthenticated, user, getUser, isLoading } = useAuthStore();

  useEffect(() => {
    if (!user && localStorage.getItem("token")) {
      getUser();
    }
  }, [user, getUser]);

  // Show loading while checking authentication
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  // If authenticated, redirect based on profile completion
  if (isAuthenticated && user) {
    const isProfileComplete =
      user.country && user.city && user.dateOfBirth && user.phoneNumber;

    if (isProfileComplete) {
      return <Navigate to="/profile" replace />;
    } else {
      return <Navigate to="/onboarding" replace />;
    }
  }

  // Not authenticated, show the auth form (login/signup)
  return <>{children}</>;
};

export default AuthRoute;
