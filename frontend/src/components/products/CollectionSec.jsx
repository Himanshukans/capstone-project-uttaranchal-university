import { Link } from "react-router-dom";

const WOMEN_COLLECTION_URL =
  "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796394420/women-collection-banner_bxel2i.jpg";

const MEN_COLLECTION_URL =
  "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796395258/men-collection-banner_lzbdfr.jpg";

function CollectionSec() {
  return (
    <section className="py-16 px-4 lg:px-0">
      <div className="container mx-auto flex flex-col md:flex-row gap-8 ">
        {/* women collection */}
        <div className="relative flex-1">
          <img
            src={WOMEN_COLLECTION_URL}
            alt="Women Collection"
            draggable="false"
            className="w-full h-[400px] object-cover"
          />
          <div className="absolute w-full bottom-8 left-8 bg-white/25 p-4">
            <h2 className="text-2xl font-bold text-center text-gray-900 mb-3">
              Women's Collection
            </h2>
            <Link
              to="/collections/all?gender=women"
              className="text-gray-900 underline text-center block"
            >
              Shop Now
            </Link>
          </div>
        </div>

        {/* men collection */}
        <div className="relative flex-1">
          <img
            src={MEN_COLLECTION_URL}
            alt="Men Collection"
            className="w-full h-[400px] object-cover"
          />
          <div className="absolute w-full bottom-8 left-8 bg-white/25 p-4">
            <h2 className="text-2xl text-center font-bold text-gray-900 mb-3">
              Men's Collection
            </h2>
            <Link
              to="/collections/all?gender=men"
              className="text-gray-900 underline text-center block"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CollectionSec;
