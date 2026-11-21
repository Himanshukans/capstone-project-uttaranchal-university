import { Link } from "react-router-dom";
import {
  FaRegUser,
  FaShoppingCart,
  FaBars,
  FaRegWindowClose,
} from "react-icons/fa";
import SearchBar from "./SearchBar";
import CartSlide from "../layout/CartSlide";
import { useState } from "react";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [slideOpen, setSlideOpen] = useState(false);

  const handleSlideOpen = () => {
    setSlideOpen(!slideOpen);
  };

  const handleToggleCart = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <nav className="container mx-auto flex justify-between items-center py-4 px-6">
        {/* logo */}
        <div>
          <Link to="/" className="text-2xl font-medium">
            LOGO
          </Link>
        </div>

        {/* nav links */}
        <div className="hidden md:flex space-x-6">
          <Link
            to="/collections/men"
            className="text-gray-700 hover:text-black text-small font-medium uppercase"
          >
            men
          </Link>
          <Link
            to="/collections/women"
            className="text-gray-700 hover:text-black text-small font-medium uppercase"
          >
            women
          </Link>
          <Link
            to="/men"
            className="text-gray-700 hover:text-black text-small font-medium uppercase"
          >
            top wear
          </Link>
          <Link
            to="/men"
            className="text-gray-700 hover:text-black text-small font-medium uppercase"
          >
            bottom wear
          </Link>
          <Link
            to="/men"
            className="text-gray-700 hover:text-black text-small font-medium uppercase"
          >
            accessories
          </Link>
        </div>

        {/* Right side icons */}
        <div className="flex items-center space-x-4">
          <Link to="/profile">
            <FaRegUser className="h-6 w-6 text-gray-800 hover:text-black" />
          </Link>
          <button onClick={handleToggleCart} className="relative">
            <FaShoppingCart className="h-6 w-6 text-gray-800 hover:text-black" />
            <span className="absolute -top-1 bg-amber-600 text-white text-xs rounded-full px-2 py-0.5">
              2
            </span>
          </button>

          {/* search */}
          <div className="overflow-hidden">
            <SearchBar />
          </div>

          <button onClick={handleSlideOpen} className="md:hidden">
            <FaBars className="h-6 w-6 text-gray-700 hover:text-black" />
            {/*hamburger menu icon */}
          </button>
        </div>
      </nav>

      {/* cart drawer slide */}
      <CartSlide isOpen={isOpen} handleToggleCart={handleToggleCart} />

      {/* mobile menu slide */}
      <div
        className={`fixed top-0 left-0 w-3/4 sm:w-1/2 md:w-1/4 h-full bg-white shadow-lg transform transition-transform duration-300 z-50 ${slideOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex justify-end p-4 ">
          <button onClick={handleSlideOpen}>
            <FaRegWindowClose className="h-4 w-6 text-gray-600" />
          </button>
        </div>

        <div className="p-4">
          <h2 className="text-xl font-semibold mb-4">Menu</h2>
          <nav className="space-y-4">
            <Link
              to="#"
              onClick={handleSlideOpen}
              className="block text-gray-600 hover:text-black"
            >
              Men
            </Link>
            <Link
              to="#"
              onClick={handleSlideOpen}
              className="block text-gray-600 hover:text-black"
            >
              Women
            </Link>
            <Link
              to="#"
              onClick={handleSlideOpen}
              className="block text-gray-600 hover:text-black"
            >
              Top Wear
            </Link>
            <Link
              to="#"
              onClick={handleSlideOpen}
              className="block text-gray-600 hover:text-black"
            >
              Bottom Wear
            </Link>
            <Link
              to="#"
              onClick={handleSlideOpen}
              className="block text-gray-600 hover:text-black"
            >
              Accessories
            </Link>
          </nav>
        </div>
      </div>
    </>
  );
};

export default NavBar;
