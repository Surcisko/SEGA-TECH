import { useState } from "react";
import { Link } from "react-router-dom";
import { IoMenu, IoClose, IoSearch } from "react-icons/io5";
import { LuContact, LuGift, LuHouse, LuPersonStanding } from "react-icons/lu";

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

  const navIcons = [
    { label: <LuHouse />, to: "/" },
    { label: <LuGift />, to: "/products" },
    { label: <LuPersonStanding />, to: "/blog" },
    { label: <LuContact />, to: "/clients" },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 w-full backdrop-blur-md bg-white py-1 lg:py-3 lg:px-2 z-50">
        {/* <header className="flex items-center justify-between max-w-8xl px-6 mx-auto text-black"> */}
        <header className="flex items-center justify-between w-full px-5 mx-auto  text-black max-w-8xl mxx-auto">
          {/* Logo */}
          <Link to="/" onClick={() => setIsOpen(false)}>
            <img
              src="/sega-logo.png"
              alt="SEGA Logo"
              className="w-20 lg:w-32 h-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex flex-1 justify-center items-center gap-6 lg:gap-10 ">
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
                className="fixed inset-0 bg-black/60 z-40 h-screen"
              />

              {/* Sidebar */}
              <div className="absolute top-40 right-20  w-[65vw] max-w-sm bg-white shadow-2xl z-50 flex flex-col items-center py-10 rounded-2xl ">
                {/* Close Button */}
                <button
                  onClick={() => setIsOpen(false)}
                  className="absolute -top-5 -right-5 bg-orange-400 rounded-full p-1 text-white  hover:text-black/60"
                  aria-label="Close navigation menu"
                >
                  <IoClose size={28} />
                </button>

                {/* Mobile Links */}
                <div className="flex flex-col items-center gap-4  ">
                  {navLinks.map((nav) => (
                    <Link
                      key={nav.label}
                      to={nav.to}
                      onClick={() => {
                        setIsactive(nav.label);
                        setIsOpen(false);
                      }}
                      className={`text-[0.6rem] font-medium ${
                        isactive === nav.label
                          ? "text-orange-400"
                          : "text-black hover:text-orange-200"
                      }`}
                    >
                      {nav.label}
                    </Link>
                  ))}

                  <Link
                    to="/blog"
                    onClick={() => setIsOpen(false)}
                    className="rounded-full bg-orange-400 text-white text-[0.8rem] px-4 py-2 hover:text-black hover:bg-orange-300"
                  >
                    Get Started
                  </Link>
                </div>
              </div>
            </>
          )}
        </header>
      </nav>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed mx-auto inset-x-0 bottom-0 w-[85%] mb-6 rounded-xl bg-white shadow-[0_-4px_15px_rgba(251, 146, 60, 1)] z-[9999]">
        <div className="flex items-center justify-around px-3  py-0.5 text-black">
          {navIcons.map((nav, index) => {
            const labels = ["HOME", "PRODUCTS", "BLOG", "CLIENTS"];

            return (
              <Link
                key={nav.to}
                to={nav.to}
                onClick={() => setIsactive(labels[index])}
                className={`flex flex-col items-center justify-center gap-1 flex-1 py-1 transition-all duration-200 ${
                  isactive === labels[index]
                    ? "text-orange-500"
                    : "text-gray-600 hover:text-orange-400"
                }`}
              >
                <span className="text-sm">{nav.label}</span>
                <span className="text-[0.5rem] font-medium">
                  {labels[index]}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
};
