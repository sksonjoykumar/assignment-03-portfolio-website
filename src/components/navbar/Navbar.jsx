import React, { useState } from "react";
import { HashLink as Link } from "react-router-hash-link";
import { HiOutlineBars3BottomLeft } from "react-icons/hi2";
import { IoClose } from "react-icons/io5";
import "./navbar.css";
import { NavLink } from "react-router-dom";

function Navbar() {
  const [showMenu, setShowMenu] = useState(false);

  // Toggle the mobile menu
  const handleShowMenu = () => {
    setShowMenu(!showMenu);
  };

  return (
    <>
      <div className="bg-[#171D32] py-2 sticky top-0 border-b border-[#00adf155] shadow-md z-50">
        <div className="flex justify-between items-center px-6 md:px-28">
          {/* Logo */}
          <div>
            <Link
              to="#home"
              smooth
              className="text-[30px] text-[#00ABF1] font-bold tracking-wide"
            >
              SK
            </Link>
          </div>

          {/* Desktop Menu */}
          <ul className="gap-6 md:gap-10 text-white hidden sm:flex font-inter">
            <li className="hover:text-[#00ABF1] transition-all duration-200">
              <Link smooth to="#home">
                Home
              </Link>
            </li>
            <li className="hover:text-[#00ABF1] transition-all duration-200">
              <Link smooth to="#about">
                About
              </Link>
            </li>
            <li className="hover:text-[#00ABF1] transition-all duration-200">
              <Link smooth to="#education">
                Education
              </Link>
            </li>
            <li className="hover:text-[#00ABF1] transition-all duration-200">
              <Link smooth to="#skills">
                Skills
              </Link>
            </li>
            <li className="hover:text-[#00ABF1] transition-all duration-200">
              <Link smooth to="#projects">
                Projects
              </Link>
            </li>
            <li className="hover:text-[#00ABF1] transition-all duration-200">
              <Link smooth to="#contact">
                Contact
              </Link>
            </li>
          </ul>

          {/* Mobile Menu Icon */}
          <button
            className="block sm:hidden"
            type="button"
            onClick={handleShowMenu}
          >
            {showMenu ? (
              <IoClose
                color="white"
                size={35}
                className="sm:hidden cursor-pointer"
              />
            ) : (
              <HiOutlineBars3BottomLeft
                color="white"
                size={35}
                className="sm:hidden cursor-pointer"
              />
            )}
          </button>

          {/* Mobile Menu */}
          {showMenu && (
            <div className="block sm:hidden absolute right-0 top-[3.8rem] z-10 bg-[#171D32] w-[200px] h-screen rounded-md">
              <ul className="flex flex-col items-center justify-center gap-4 text-white text-lg">
                <li className="hover:text-[#00ABF1] transition-all duration-200">
                  <Link smooth to="#home" onClick={handleShowMenu}>
                    Home
                  </Link>
                </li>
                <li className="hover:text-[#00ABF1] transition-all duration-200">
                  <Link smooth to="#about" onClick={handleShowMenu}>
                    About
                  </Link>
                </li>
                <li className="hover:text-[#00ABF1] transition-all duration-200">
                  <Link smooth to="#education" onClick={handleShowMenu}>
                    Education
                  </Link>
                </li>
                <li className="hover:text-[#00ABF1] transition-all duration-200">
                  <Link smooth to="#skills" onClick={handleShowMenu}>
                    Skills
                  </Link>
                </li>
                <li className="hover:text-[#00ABF1] transition-all duration-200">
                  <Link smooth to="#projects" onClick={handleShowMenu}>
                    Projects
                  </Link>
                </li>
                <li className="hover:text-[#00ABF1] transition-all duration-200">
                  <Link smooth to="#contact" onClick={handleShowMenu}>
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Navbar;
