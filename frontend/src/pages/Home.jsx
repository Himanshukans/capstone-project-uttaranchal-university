import Hero from "../components/layout/Hero";
import CollectionSec from "../components/products/CollectionSec";
import FeaturedCollection from "../components/products/FeaturedCollection";
import FeatureSection from "../components/products/FeatureSection";
import NewArrival from "../components/products/NewArrival";
import ProductDetails from "../components/products/ProductDetails";
import ProductGrid from "../components/products/ProductGrid";

const placeholderProducts = [
  {
    _id: "1",
    name: "Product 1",
    price: 1000,
    images: [{ url: "https://picsum.photos/500/500?random=1" }],
  },
  {
    _id: "2",
    name: "Product 2",
    price: 1500,
    images: [{ url: "https://picsum.photos/500/500?random=2" }],
  },
  {
    _id: "3",
    name: "Product 3",
    price: 2000,
    images: [{ url: "https://picsum.photos/500/500?random=3" }],
  },
  {
    _id: "4",
    name: "Product 4",
    price: 2500,
    images: [{ url: "https://picsum.photos/500/500?random=4" }],
  },
  {
    _id: "5",
    name: "Product 5",
    price: 3000,
    images: [{ url: "https://picsum.photos/500/500?random=5" }],
  },
  {
    _id: "6",
    name: "Product 6",
    price: 3500,
    images: [{ url: "https://picsum.photos/500/500?random=6" }],
  },
  {
    _id: "7",
    name: "Product 7",
    price: 4000,
    images: [{ url: "https://picsum.photos/500/500?random=7" }],
  },
  {
    _id: "8",
    name: "Product 8",
    price: 4500,
    images: [{ url: "https://picsum.photos/500/500?random=8" }],
  },
];

function Home() {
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
        <ProductDetails />

        <div className="container mx-auto">
          <h2 className="text-3xl text-center font-bold mb-4">
            Top Wears For Women
          </h2>
          <ProductGrid products={placeholderProducts} />
        </div>
      </div>

      <FeaturedCollection />
      <FeatureSection />
    </div>
  );
}

export default Home;
