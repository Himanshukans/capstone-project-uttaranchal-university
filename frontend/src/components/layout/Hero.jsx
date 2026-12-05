import { Link } from "react-router-dom";

const HERO_IMAGE_URL =
  "https://res.cloudinary.com/dlq3zacfn/image/upload/v1796393197/Gemini_Generated_Image_kft9pvkft9pvkft9_q7drwq.png";

function Hero() {
  return (
    <section className="relative">
      <img
        src={HERO_IMAGE_URL}
        alt="Hero"
        className="w-full h-[400px] md:h-[600px] lg:h-[750px] object-cover"
      />
      <div className="absolute inset-0 bg-black/30  flex items-center justify-center ">
        <div className="text-center text-white p-6">
          <h1 className="text-4xl md:text-9xl font-bold tracking-tighter uppercase mb-4 ">
            Vacation <br /> Ready
          </h1>
          <p className="text-sm tracking-tighter md:text-lg mb-6">
            Explore our collection of vacation ready clothing. We have
            everything you need to make your vacation unforgettable.
          </p>
          <Link
            to="/collections/all"
            className="bg-white text-gray-900 px-6 py-2 rounded-sm text-lg"
          >
            Shop Now
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;
