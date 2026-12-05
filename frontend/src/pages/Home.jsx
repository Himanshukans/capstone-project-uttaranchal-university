import { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import Hero from "../components/layout/Hero";
import CollectionSec from "../components/products/CollectionSec";
import FeaturedCollection from "../components/products/FeaturedCollection";
import FeatureSection from "../components/products/FeatureSection";
import NewArrival from "../components/products/NewArrival";
import ProductDetails from "../components/products/ProductDetails";
import ProductGrid from "../components/products/ProductGrid";
import { fetchProductsByFilters } from "../redux/slice/productsSlice";

function Home() {
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector((state) => state.products);
  const [bestSellerProduct, setBestSellerProduct] = useState(null);

  useEffect(() => {
    // fetch products for a specific collection
    dispatch(
      fetchProductsByFilters({
        gender: "Women",
        category: "Bottom Wear",
        limit: 8,
      }),
    );

    // fetch best selling product
    const fetchBestSeller = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/products/best-seller`,
        );
        const data = Array.isArray(response.data)
          ? response.data[0]
          : response.data?.product || response.data;
        setBestSellerProduct(data || null);
      } catch (error) {
        console.log(error);
      }
    };
    fetchBestSeller();
  }, [dispatch]);

  return (
    <div>
      <Hero />
      <CollectionSec />
      <NewArrival />

      {/* best selling products */}
      <div>
        <h2 className="text-3xl text-center font-bold mb-4">
          Best Selling Products
        </h2>
        {bestSellerProduct ? (
          <ProductDetails productId={bestSellerProduct._id} />
        ) : (
          <p className="text-center">Loading best selling product...</p>
        )}

        <div className="container mx-auto">
          <h2 className="text-3xl text-center font-bold mb-4">
            Top Wears For Women
          </h2>
          <ProductGrid
            products={products || []}
            loading={loading}
            error={error}
          />
        </div>
      </div>

      <FeaturedCollection />
      <FeatureSection />
    </div>
  );
}

export default Home;
