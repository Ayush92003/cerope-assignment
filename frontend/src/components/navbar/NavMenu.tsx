import { SIDEBAR_ITEMS } from "@/data/constants";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

export const NavMenu = () => {
  return (
    <ul className="flex items-center justify-evenly">
      {SIDEBAR_ITEMS.map((item) => (
        <li
          key={item.name}
          className="font-semibold px-4 hover:text-blue-500 flex items-center gap-2"
        >
          <Link to={item.link}>{item.name}</Link>
          {item.hasSubmenu && <ChevronDown className="size-4" />}
        </li>
      ))}
    </ul>
  );
};
