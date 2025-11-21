import { useEffect, type ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import useAuthStore from "@/store/authStore";
import { Spinner } from "@/components/ui/spinner";

interface ProtectedRouteProps {
  children: ReactNode;
  requiresOnboarding?: boolean;
}

const ProtectedRoute = ({
  children,
  requiresOnboarding = false,
}: ProtectedRouteProps) => {
  const { isAuthenticated, user, getUser, isLoading } = useAuthStore();
  const location = useLocation();

  useEffect(() => {
    if (!user && localStorage.getItem("token")) {
      getUser();
    }
  }, [user, getUser]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Spinner />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (user && requiresOnboarding) {
    const isProfileComplete =
      user.country && user.city && user.dateOfBirth && user.phoneNumber;

    if (!isProfileComplete && location.pathname !== "/onboarding") {
      return <Navigate to="/onboarding" replace />;
    }
  }

  if (user && !requiresOnboarding) {
    const isProfileComplete =
      user.country && user.city && user.dateOfBirth && user.phoneNumber;

    if (location.pathname === "/onboarding" && isProfileComplete) {
      return <Navigate to="/profile" replace />;
    }
  }

  return <>{children}</>;
};

export default ProtectedRoute;
