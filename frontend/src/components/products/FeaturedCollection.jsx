import { Link } from "react-router-dom";
import featured from "../../assets/featured.webp";

function FeaturedCollection() {
  return (
    <section className="py-16 px-4 lg:px-0">
      <div className="container mx-auto flex flex-col-reverse lg:flex-row items-center bg-green-50 rounded-3xl">
        {/* left content  */}
        <div className="lg:w-1/2 p-8 text-center lg:text-left">
          <h2 className="text-lg font-semibold mb-2 text-gray-700">
            Comfort And Style
          </h2>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 ">
            Apparel made for your everyday comfort
          </h2>
          <p className="text-lg text-gray-600 mb-6">
            Discover our latest collection of comfortable and stylish apparel.
            Designed for the modern individual who values both comfort and
            style.
          </p>
          <Link
            to="/collection/all"
            className="bg-black text-white px-6 py-3 rounded-lg text-lg hover:bg-gray-800"
          >
            Shop Now
          </Link>
        </div>

        {/* Right image  */}
        <div className="lg:w-1/2">
          <img
            src={featured}
            alt="featured Image"
            className="w-full h-full object-cover lg:rounded-tr-3xl lg:rounded-br-3xl"
          />
        </div>
      </div>
    </section>
  );
}

export default FeaturedCollection;
