import { SparkleIcon, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NavMenu } from "@/components/navbar/NavMenu";
import { Logo } from "@/components/navbar/Logo";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link, useNavigate } from "react-router-dom";
import useAuthStore from "@/store/authStore";

export const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="flex items-center w-full justify-between bg-white px-3 py-2 mt-4 rounded-full shadow-[0_2px_2px_0_#00000040] max-w-7xl mx-auto">
      <div className="flex items-center gap-2">
        <Logo />
      </div>

      {isAuthenticated && (
        <div className="hidden md:block">
          <NavMenu />
        </div>
      )}

      <div className="flex items-center gap-2 md:gap-6">
        <Button className="btn-brand text-black rounded font-semibold hover:bg-[linear-gradient(355.55deg,rgba(175, 162, 237, 0.5) 63.59%,rgba(248, 239, 249, 0.5) 102.67%)] ">
          <SparkleIcon />
          <span>Explore More</span>
        </Button>

        {isAuthenticated ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="relative h-11 w-11 rounded-full p-0 overflow-hidden border-2 border-transparent hover:border-blue-500 focus:border-blue-500"
              >
                {user?.avatar ? (
                  <img
                    src={user.avatar}
                    alt="Profile"
                    className="rounded-full w-11 h-11 border border-blue-500"
                  />
                ) : (
                  <User className="h-6 w-6" />
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link to="/profile" className="flex items-center">
                  <User className="mr-2 h-4 w-4" />
                  Profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={handleLogout}
                className="flex items-center"
              >
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <div className="flex  items-center gap-2">
            <Button asChild variant="outline">
              <Link to="/login">Login</Link>
            </Button>
            <Button asChild>
              <Link to="/signup">Sign Up</Link>
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};
