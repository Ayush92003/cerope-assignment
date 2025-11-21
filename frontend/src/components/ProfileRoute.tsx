import { useEffect, type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import useAuthStore from "@/store/authStore";
import { Spinner } from "@/components/ui/spinner";

interface ProfileRouteProps {
  children: ReactNode;
}

const ProfileRoute = ({ children }: ProfileRouteProps) => {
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

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // If authenticated, check profile completion
  if (user) {
    const isProfileComplete =
      user.country && user.city && user.dateOfBirth && user.phoneNumber;

    // If profile is incomplete, redirect to onboarding
    if (!isProfileComplete) {
      return <Navigate to="/onboarding" replace />;
    }
  }

  // Authenticated and profile complete - show profile
  return <>{children}</>;
};

export default ProfileRoute;
