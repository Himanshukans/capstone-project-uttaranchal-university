import { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  FaRegUser,
  FaShoppingCart,
  FaBars,
  FaRegWindowClose,
} from "react-icons/fa";
import SearchBar from "./SearchBar";
import CartSlide from "../layout/CartSlide";

const LOGO_URL =
  "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796398526/logo-Photoroom_ov870i.png";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [slideOpen, setSlideOpen] = useState(false);
  const { cart } = useSelector((state) => state.cart);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { user } = useSelector((state) => state.auth);

  const cartItemCount =
    cart?.products?.reduce((total, product) => total + product.quantity, 0) ||
    0;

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
          <Link to="/" className="flex items-center">
            <img
              src={LOGO_URL}
              alt="Logo"
              className="h-12 w-auto md:h-16 object-contain"
            />
          </Link>
        </div>

        {/* nav links */}
        <div className="hidden md:flex space-x-6">
          <Link
            to="/collections/all?gender=men"
            className="text-gray-700 hover:text-black text-small font-medium uppercase"
          >
            men
          </Link>
          <Link
            to="/collections/all?gender=women"
            className="text-gray-700 hover:text-black text-small font-medium uppercase"
          >
            women
          </Link>
          <Link
            to="/collections/all?category=top wear"
            className="text-gray-700 hover:text-black text-small font-medium uppercase"
          >
            top wear
          </Link>
          <Link
            to="/collections/all?category=bottom wear"
            className="text-gray-700 hover:text-black text-small font-medium uppercase"
          >
            bottom wear
          </Link>
        </div>

        {/* Right side icons */}
        <div className="flex items-center space-x-4">
          {user && user.role === "admin" && (
            <Link
              to="/admin"
              className={`bg-black px-2 rounded text-sm text-white ${isSearchOpen ? "hidden sm:block" : "block"}`}
            >
              Admin
            </Link>
          )}

          <Link
            to="/profile"
            className={`${isSearchOpen ? "hidden sm:block" : "block"}`}
          >
            <FaRegUser className="h-6 w-6 text-gray-800 hover:text-black" />
          </Link>
          <button onClick={handleToggleCart} className="relative">
            <FaShoppingCart className="h-6 w-6 text-gray-800 hover:text-black" />
            {cartItemCount > 0 && (
              <span className="absolute -top-1 bg-amber-600 text-white text-xs rounded-full px-2 py-0.5">
                {cartItemCount}
              </span>
            )}
          </button>

          {/* search */}
          <div>
            <SearchBar
              isSearchOpen={isSearchOpen}
              setIsSearchOpen={setIsSearchOpen}
            />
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
              to="/collections/all?gender=men"
              onClick={handleSlideOpen}
              className="block text-gray-600 hover:text-black"
            >
              Men
            </Link>
            <Link
              to="/collections/all?gender=women"
              onClick={handleSlideOpen}
              className="block text-gray-600 hover:text-black"
            >
              Women
            </Link>
            <Link
              to="/collections/all?category=top wear"
              onClick={handleSlideOpen}
              className="block text-gray-600 hover:text-black"
            >
              Top Wear
            </Link>
            <Link
              to="/collections/all?category=bottom wear"
              onClick={handleSlideOpen}
              className="block text-gray-600 hover:text-black"
            >
              Bottom Wear
            </Link>
          </nav>
        </div>
      </div>
    </>
  );
};

export default NavBar;
