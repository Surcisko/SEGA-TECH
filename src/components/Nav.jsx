import { useState } from "react";
import { Link } from "react-router-dom";
import { IoMenu, IoClose, IoSearch } from "react-icons/io5";

export const Nav = () => {
  const [isactive, setIsactive] = useState("HOME");
  const [isopen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "HOME", to: "/" },
    { label: "PRODUCTS", to: "/products" },
    { label: "BLOG", to: "/blog" },
    { label: "CLIENTS", to: "/clients" },
    { label: "PARTNERS", to: "/partners" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full backdrop-blur-md bg-white py-1 lg:py-3 lg:px-2 z-50">
      {/* <header className="flex items-center justify-between max-w-8xl px-6 mx-auto text-black"> */}
      <header className="flex items-center justify-between w-full px-5 mx-auto  text-black">
        {/* Logo */}
        <Link to="/" onClick={() => setIsOpen(false)}>
          <img
            src="/sega-logo.png"
            alt="SEGA Logo"
            className="w-20 lg:w-32 h-auto"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex flex-1 justify-center items-center gap-6 lg:gap-10">
          {navLinks.map((nav) => (
            <Link
              key={nav.label}
              to={nav.to}
              onClick={() => setIsactive(nav.label)}
              className={`font-medium lg:text-md ${
                isactive === nav.label
                  ? "border-b-2 border-orange-400"
                  : "hover:text-orange-400"
              }`}
            >
              {nav.label}
            </Link>
          ))}
        </div>

        {/* Desktop Button */}
        <Link
          to="/blog"
          className="hidden md:block rounded-full bg-orange-400 text-white px-5 py-3 ml-auto"
        >
          Get Started
        </Link>

        {/* Mobile Menu Button */}
        <div className="flex flex-row text-center items-center ">
          <IoSearch className="md:hidden" size={20} lg:size={28} />

          <button
            onClick={() => setIsOpen(true)}
            className="md:hidden p-2"
            aria-label="Open navigation menu"
          >
            <IoMenu size={20} lg:size={28} />
          </button>
        </div>

        {/* Mobile Menu */}
        {isopen && (
          <>
            {/* Overlay */}
            <div
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 z-40"
            />

            {/* Sidebar */}
            <div className="fixed top-0 right-0 h-screen w-[75vw] max-w-sm bg-white z-50 flex flex-col items-center py-10">
              {/* Close Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 p-2 text-white  hover:text-orange-200"
                aria-label="Close navigation menu"
              >
                <IoClose size={28} />
              </button>

              {/* Mobile Links */}
              <div className="flex flex-col items-center gap-8 mt-12">
                {navLinks.map((nav) => (
                  <Link
                    key={nav.label}
                    to={nav.to}
                    onClick={() => {
                      setIsactive(nav.label);
                      setIsOpen(false);
                    }}
                    className={`text-xl font-medium ${
                      isactive === nav.label
                        ? "text-orange-300"
                        : "text-white hover:text-orange-200"
                    }`}
                  >
                    {nav.label}
                  </Link>
                ))}

                <Link
                  to="/blog"
                  onClick={() => setIsOpen(false)}
                  className="rounded-full bg-orange-400 text-white px-6 py-3"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </>
        )}
      </header>
    </nav>
  );
};
