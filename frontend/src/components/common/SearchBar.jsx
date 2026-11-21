import { useState } from "react";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { HiMiniXMark } from "react-icons/hi2";

const SearchBar = () => {
  const [searchItem, setSearchItem] = useState("");
  const [isTabOpen, setIsTabOpen] = useState(false);

  const handleSearchBar = () => {
    setIsTabOpen((prev) => !prev);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("search for ", searchItem);

    setSearchItem("");
    setIsTabOpen(false);
  };

  const handleClose = () => {
    setSearchItem("");
    setIsTabOpen(false);
  };

  return (
    <div
      className={`flex items-center justify-center w-full transition-all duration-300 ${isTabOpen ? "absolute top-0 left-0 w-full bg-white h-24 z-50" : "w-auto"}`}
    >
      {isTabOpen ? (
        <form
          onSubmit={handleSearch}
          className="relative flex items-center justify-center w-full"
        >
          <div className="relative w-1/2">
            <input
              type="text"
              placeholder="Search..."
              value={searchItem}
              onChange={(e) => setSearchItem(e.target.value)}
              className="bg-gray-100 px-4 py-2 pl-2 pr-12 rounded-lg focus:outline-none w-full placeholder:text-gray-700"
            />

            {/* Close Icon */}
            <button
              type="button"
              onClick={handleClose}
              className="absolute right-9 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-gray-900"
            >
              <HiMiniXMark className="h-6 w-6" />
            </button>

            {/* Search Icon */}
            <button
              type="submit"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-gray-900"
            >
              <FaMagnifyingGlass className="h-5 w-5" />
            </button>
          </div>
        </form>
      ) : (
        <button onClick={handleSearchBar}>
          <FaMagnifyingGlass className="h-6 w-6" />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
