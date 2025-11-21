import { useEffect, type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import useAuthStore from "@/store/authStore";
import { Spinner } from "@/components/ui/spinner";

interface OnboardingRouteProps {
  children: ReactNode;
}

const OnboardingRoute = ({ children }: OnboardingRouteProps) => {
  const { isAuthenticated, user, getUser, isLoading } = useAuthStore();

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
    return <Navigate to="/login" replace />;
  }

  if (user) {
    const isProfileComplete =
      user.country && user.city && user.dateOfBirth && user.phoneNumber;

    if (isProfileComplete) {
      return <Navigate to="/profile" replace />;
    }
  }

  // Authenticated but profile incomplete - show onboarding
  return <>{children}</>;
};

export default OnboardingRoute;
