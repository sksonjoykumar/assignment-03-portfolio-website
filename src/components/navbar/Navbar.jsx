import { useState } from "react";
import { HiOutlineBars3BottomLeft } from "react-icons/hi2";
import { IoClose } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { HashLink as Link } from "react-router-hash-link";
import "./navbar.css";

function Navbar() {
  const [showMenu, setShowMenu] = useState(false);

  // Toggle the mobile menu
  const handleShowMenu = () => {
    setShowMenu(!showMenu);
  };

  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <div className="sticky top-0 z-50 border-b border-[#00adf155] bg-[#171D32] py-2 shadow-md">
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
          <ul className="hidden gap-6 font-inter text-white sm:flex md:gap-10">
            <li className="transition-all duration-200 hover:text-[#00ABF1]">
              <Link smooth onClick={handleClick}>
                Home
              </Link>
            </li>
            <li className="transition-all duration-200 hover:text-[#00ABF1]">
              <Link smooth to="#about">
                About
              </Link>
            </li>
            <li className="transition-all duration-200 hover:text-[#00ABF1]">
              <Link smooth to="#skills">
                Skills
              </Link>
            </li>
            <li className="transition-all duration-200 hover:text-[#00ABF1]">
              <Link smooth to="#projects">
                Projects
              </Link>
            </li>
            <li className="transition-all duration-200 hover:text-[#00ABF1]">
              <Link smooth to="#education">
                Education
              </Link>
            </li>
            <li className="transition-all duration-200 hover:text-[#00ABF1]">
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
                className="cursor-pointer sm:hidden"
              />
            ) : (
              <HiOutlineBars3BottomLeft
                color="white"
                size={35}
                className="cursor-pointer sm:hidden"
              />
            )}
          </button>

          {/* Mobile Menu */}
          {showMenu && (
            <div className="absolute right-0 top-[3.8rem] z-10 block h-screen w-[200px] rounded-md bg-[#171D32] sm:hidden">
              <ul className="flex flex-col items-center justify-center gap-4 text-lg text-white">
                <li className="transition-all duration-200 hover:text-[#00ABF1]">
                  <Link
                    smooth
                    to="#home"
                    onClick={handleShowMenu && handleClick}
                  >
                    Home
                  </Link>
                </li>
                <li className="transition-all duration-200 hover:text-[#00ABF1]">
                  <Link smooth to="#about" onClick={handleShowMenu}>
                    About
                  </Link>
                </li>
                <li className="transition-all duration-200 hover:text-[#00ABF1]">
                  <Link smooth to="#skills" onClick={handleShowMenu}>
                    Skills
                  </Link>
                </li>
                <li className="transition-all duration-200 hover:text-[#00ABF1]">
                  <Link smooth to="#projects" onClick={handleShowMenu}>
                    Projects
                  </Link>
                </li>
                <li className="transition-all duration-200 hover:text-[#00ABF1]">
                  <Link smooth to="#education" onClick={handleShowMenu}>
                    Education
                  </Link>
                </li>
                <li className="transition-all duration-200 hover:text-[#00ABF1]">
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
