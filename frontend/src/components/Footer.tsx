import { FOOTER_LINKS } from "@/data/constants";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <div className="w-screen pt-20 pb-10  bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 ">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-3">
              <img src="/footerlogo.png" alt="Cerope Logo" className="h-10" />
              <p className="text-3xl font-bold">Cerope</p>
            </div>
            <p className="text-md mt-2">
              Revolutionizing fashion with AI- powered styling solutions.
            </p>
          </div>
          {FOOTER_LINKS.map((section) => (
            <div key={section.title}>
              <h3 className="text-xl font-semibold mb-2">{section.title}</h3>
              <ul className="flex flex-col gap-2">
                {section.links.map((link) => (
                  <li key={link.name} className="mb-1 text-sm">
                    <Link to={link.url} className="hover:underline">
                      {link.name}{" "}
                      {link.subHeading && (
                        <span className="text-xs text-gray-400 block">
                          {link.subHeading}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="h-px my-6 bg-white w-full" />
        <p className="text-center text-xs text-gray-400">
          &copy; {new Date().getFullYear()} Cerope. All rights reserved.
        </p>
      </div>
    </div>
  );
};
