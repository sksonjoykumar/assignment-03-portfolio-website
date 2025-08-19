import { useEffect, useState } from "react";
import { FaMoon } from "react-icons/fa";
import { HiOutlineBars3BottomLeft } from "react-icons/hi2";
import { IoClose } from "react-icons/io5";
import { LiaSunSolid } from "react-icons/lia";
import { useNavigate } from "react-router-dom";
import { HashLink as Link } from "react-router-hash-link";
import "./navbar.css";
import { navLinks } from "./navLink";

function Navbar() {
  const [showMenu, setShowMenu] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const navigate = useNavigate();

  // Detect system dark mode on first load
  useEffect(() => {
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    setDarkMode(prefersDark);

    if (prefersDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  // Toggle menu
  const handleShowMenu = () => setShowMenu(!showMenu);

  // Handle scroll to top when clicking "Home"
  const handleClick = () => {
    navigate("/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Dark mode toggle
  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);

    if (newMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <div className="border-gray-00 sticky top-0 z-50 border-b bg-white py-2 text-gray-900 shadow-sm dark:border-[#00adf155] dark:bg-[#171D32] dark:text-white">
      <div className="flex items-center justify-between px-6 md:px-28">
        {/* Logo */}
        <div>
          <Link
            onClick={handleClick}
            smooth
            className="text-[30px] font-bold tracking-wide text-[#00ABF1]"
          >
            SK
          </Link>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden gap-6 font-inter sm:flex md:gap-10">
          {navLinks.map((link) => (
            <li
              key={link.id}
              className="transition-all duration-200 hover:text-[#00ABF1]"
            >
              <Link
                smooth
                to={link.to}
                onClick={link.id === "home" ? handleClick : undefined}
              >
                {link.label}
              </Link>
            </li>
          ))}

          {/* Dark Mode Button */}
          <li>
            <button type="button" onClick={toggleDarkMode}>
              {darkMode ? <LiaSunSolid size={20} /> : <FaMoon size={20} />}
            </button>
          </li>
        </ul>

        {/* Mobile Menu Icon */}
        <button
          className="block sm:hidden"
          type="button"
          onClick={handleShowMenu}
        >
          {showMenu ? (
            ""
          ) : (
            <HiOutlineBars3BottomLeft
              size={35}
              className="cursor-pointer text-gray-900 dark:text-white"
            />
          )}
        </button>

        {/* Mobile Menu */}
        {showMenu && (
          <div className="absolute right-0 top-0 z-10 block h-screen w-[180px] border-l border-gray-300 bg-white text-gray-900 shadow-md dark:border-gray-700 dark:bg-[#171D32] dark:text-white sm:hidden">
            <ul className="flex flex-col items-center justify-center gap-4 pt-4 text-lg">
              <button className="block sm:hidden" onClick={handleShowMenu}>
                <IoClose
                  size={35}
                  className="cursor-pointer transition-all duration-300 hover:text-red-600"
                />
              </button>

              {navLinks.map((link) => (
                <li
                  key={link.id}
                  className="transition-all duration-200 hover:text-[#00ABF1]"
                >
                  <Link smooth to={link.to} onClick={handleShowMenu}>
                    {link.label}
                  </Link>
                </li>
              ))}

              {/* Dark Mode Toggle in Mobile */}
              <li>
                <button type="button" onClick={toggleDarkMode}>
                  {darkMode ? <LiaSunSolid size={20} /> : <FaMoon size={20} />}
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default Navbar;
