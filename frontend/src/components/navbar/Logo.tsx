import { Link } from "react-router-dom";

export const Logo = () => {
  return (
    <>
      <Link to="/" className="hidden md:block">
        <img src="/logo.svg" />
      </Link>
      <Link to="/" className="block md:hidden">
        <img src="/footerlogo.png" className="w-16 h-10" />
      </Link>
    </>
  );
};
