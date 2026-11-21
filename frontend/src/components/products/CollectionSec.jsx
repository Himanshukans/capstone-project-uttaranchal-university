import { Link } from "react-router-dom";
import mensCollection from "../../assets/mens-collection.webp";
import womensCollection from "../../assets/womens-collection.webp";

function CollectionSec() {
  return (
    <section className="py-16 px-4 lg:px-0">
      <div className="container mx-auto flex flex-col md:flex-row gap-8 ">
        {/* women collection */}
        <div className="relative flex-1">
          <img
            src={womensCollection}
            alt="Women Collection"
            draggable="false"
            className="w-full h-[700px] object-cover"
          />
          <div className="absolute bottom-8 left-8 bg-white/25 p-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Women's Collection
            </h2>
            <Link to="/womens" className="text-gray-900 underline">
              Shop Now
            </Link>
          </div>
        </div>

        {/* men collection */}
        <div className="relative flex-1">
          <img
            src={mensCollection}
            alt="Men Collection"
            className="w-full h-[700px] object-cover"
          />
          <div className="absolute bottom-8 left-8 bg-white/25 p-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Men's Collection
            </h2>
            <Link to="/mens" className="text-gray-900 underline">
              Shop Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CollectionSec;
