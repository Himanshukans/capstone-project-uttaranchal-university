import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { HiMiniXMark } from "react-icons/hi2";
import {
  setFilters,
  fetchProductsByFilters,
} from "../../redux/slice/productsSlice";

const SearchBar = ({ isSearchOpen, setIsSearchOpen }) => {
  const [searchItem, setSearchItem] = useState("");
  const [internalOpen, setInternalOpen] = useState(false);
  const containerRef = useRef(null);
  const inputRef = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const isOpen =
    typeof isSearchOpen === "boolean" ? isSearchOpen : internalOpen;
  const setOpen = (val) => {
    setInternalOpen(val);
    if (setIsSearchOpen) setIsSearchOpen(val);
  };

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleClose = () => {
    setSearchItem("");
    setOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const query = searchItem.trim();
    if (!query) return;

    dispatch(setFilters({ search: query }));
    dispatch(fetchProductsByFilters({ search: query }));
    navigate(`/collections/all?search=${encodeURIComponent(query)}`);

    setSearchItem("");
    setOpen(false);
  };

  return (
    <div
      ref={containerRef}
      className="relative flex items-center justify-end max-w-full"
    >
      <div
        className={`flex items-center bg-white border transition-all duration-300 ease-out overflow-hidden ${
          isOpen
            ? "w-44 sm:w-72 md:w-96 px-2.5 sm:px-3 py-1.5 rounded-full border-gray-300 shadow-sm"
            : "w-9 h-9 rounded-full border-transparent hover:bg-gray-100 justify-center"
        }`}
      >
        {isOpen ? (
          <form
            onSubmit={handleSearch}
            className="flex items-center w-full gap-1.5 sm:gap-2"
          >
            <FaMagnifyingGlass className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-500 shrink-0" />

            <input
              ref={inputRef}
              type="text"
              placeholder="Search..."
              value={searchItem}
              onChange={(e) => setSearchItem(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") handleClose();
              }}
              className="w-full min-w-0 bg-transparent text-xs sm:text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none"
            />

            {searchItem && (
              <button
                type="button"
                onClick={() => setSearchItem("")}
                aria-label="Clear search"
                className="text-gray-400 hover:text-gray-700 shrink-0"
              >
                <HiMiniXMark className="h-4 w-4" />
              </button>
            )}

            <button
              type="button"
              onClick={handleClose}
              aria-label="Close search"
              className="text-gray-500 hover:text-gray-800 shrink-0"
            >
              <HiMiniXMark className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>
          </form>
        ) : (
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open search"
            className="flex items-center justify-center w-full h-full text-gray-800 hover:text-black"
          >
            <FaMagnifyingGlass className="h-5 w-5" />
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
