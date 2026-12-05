import { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useSearchParams } from "react-router-dom";
import { FaFilter } from "react-icons/fa";
import FilterSidebar from "../components/products/FilterSidebar";
import SortOptions from "../components/products/SortOptions";
import ProductGrid from "../components/products/ProductGrid";
import { fetchProductsByFilters } from "../redux/slice/productsSlice";

function Collection() {
  const { collection } = useParams();
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector((state) => state.products);

  const sidebarRef = useRef(null);
  const filterButtonRef = useRef(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const queryParams = Object.fromEntries([...searchParams]);
    const lowerCollection = collection?.toLowerCase();
    let collectionFilter = {};

    if (lowerCollection && lowerCollection !== "all") {
      if (lowerCollection === "men" || lowerCollection === "women") {
        collectionFilter = {
          gender: lowerCollection === "men" ? "Men" : "Women",
        };
      } else if (
        lowerCollection === "top-wear" ||
        lowerCollection === "bottom-wear" ||
        lowerCollection === "accessories"
      ) {
        // convert slug to proper Title Case (e.g., "top-wear" -> "Top Wear")
        const formattedCategory = collection
          .split("-")
          .map(
            (word) =>
              word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(),
          )
          .join(" ");
        collectionFilter = { category: formattedCategory };
      } else {
        collectionFilter = { collection };
      }
    }

    const filters = {
      ...queryParams,
      ...collectionFilter,
    };
    dispatch(fetchProductsByFilters(filters));
  }, [dispatch, collection, searchParams]);

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  const handleClickOutside = (e) => {
    if (
      sidebarRef.current &&
      !sidebarRef.current.contains(e.target) &&
      filterButtonRef.current &&
      !filterButtonRef.current.contains(e.target)
    ) {
      setIsSidebarOpen(false);
    }
  };

  useEffect(() => {
    // Add event listener for clicks outside the sidebar
    document.addEventListener("mousedown", handleClickOutside);
    // Clean up the event listener when the component unmounts
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="flex flex-col lg:flex-row max-w-full overflow-x-hidden">
      {/* Mobile filter button  */}
      <button
        ref={filterButtonRef}
        onClick={toggleSidebar}
        className="lg:hidden border p-2 flex justify-center items-center"
      >
        <FaFilter className="mr-2" /> Filter
      </button>

      {/* filter sidebar */}
      <div
        ref={sidebarRef}
        className={`fixed inset-y-0 z-50 left-0 w-64 bg-white overflow-y-auto transition-transform duration-300 lg:static lg:translate-x-0 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <FilterSidebar />
      </div>

      <div className="flex flex-grow p-4 min-w-0 flex-col">
        <h2 className="text-2xl uppercase mb-4">
          {collection && collection.toLowerCase() !== "all"
            ? collection
            : "All Collection"}
        </h2>

        {/* sort options */}
        <SortOptions />

        {/* products grid */}
        <ProductGrid
          products={products || []}
          loading={loading}
          error={error}
        />
      </div>
    </div>
  );
}

export default Collection;
