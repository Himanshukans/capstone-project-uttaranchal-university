import { useEffect, useRef, useState } from "react";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
import { Link } from "react-router-dom";

function NewArrival() {
  const arrowRef = useRef(null);

  // Scroll button states
  const [isScrollLeft, setIsScrollLeft] = useState(false);
  const [isScrollRight, setIsScrollRight] = useState(false);

  // mouse drag refs
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollStart = useRef(0);

  //   const [sliding, setSliding] = useState(false);
  //   const [startX, setStartX] = useState(0);

  //   const [scrollLeft, setScrollLeft] = useState(false);

  const newArrivalProducts = [
    {
      _id: "1",
      name: "Stylish Jacket",
      price: 1200,
      images: [
        {
          url: "https://picsum.photos/500/500?random=1",
          altText: "Stylish Jacket",
        },
      ],
    },
    {
      _id: "2",
      name: "Stylish Jacket",
      price: 1200,
      images: [
        {
          url: "https://picsum.photos/500/500?random=2",
          altText: "Stylish Jacket",
        },
      ],
    },
    {
      _id: "3",
      name: "Stylish Jacket",
      price: 1200,
      images: [
        {
          url: "https://picsum.photos/500/500?random=3",
          altText: "Stylish Jacket",
        },
      ],
    },
    {
      _id: "4",
      name: "Stylish Jacket",
      price: 1200,
      images: [
        {
          url: "https://picsum.photos/500/500?random=4",
          altText: "Stylish Jacket",
        },
      ],
    },
    {
      _id: "5",
      name: "Stylish Jacket",
      price: 1200,
      images: [
        {
          url: "https://picsum.photos/500/500?random=5",
          altText: "Stylish Jacket",
        },
      ],
    },
    {
      _id: "6",
      name: "Stylish Jacket",
      price: 1200,
      images: [
        {
          url: "https://picsum.photos/500/500?random=6",
          altText: "Stylish Jacket",
        },
      ],
    },
    {
      _id: "7",
      name: "Stylish Jacket",
      price: 1200,
      images: [
        {
          url: "https://picsum.photos/500/500?random=7",
          altText: "Stylish Jacket",
        },
      ],
    },
    {
      _id: "8",
      name: "Stylish Jacket",
      price: 1200,
      images: [
        {
          url: "https://picsum.photos/500/500?random=8",
          altText: "Stylish Jacket",
        },
      ],
    },
  ];

  //update scroll button
  const updateScrollButtons = () => {
    try {
      const container = arrowRef.current;
      if (!container) return;
      setIsScrollLeft(container.scrollLeft > 0);
      setIsScrollRight(
        container.scrollLeft + container.clientWidth <
          container.scrollWidth - 1,
      );
    } catch (error) {
      console.log("Error updating scroll buttons", error);
    }
  };

  //scroll event listener
  useEffect(() => {
    try {
      const container = arrowRef.current;
      if (!container) return;

      updateScrollButtons();

      container.addEventListener("scroll", updateScrollButtons);
      window.addEventListener("resize", updateScrollButtons);

      return () => {
        container.removeEventListener("scroll", updateScrollButtons);
        window.removeEventListener("resize", updateScrollButtons);
      };
    } catch (error) {
      console.log("Error setting up scroll event Listener", error);
    }
  }, []);

  //arrow button scrolling
  const scroll = (direction) => {
    try {
      const container = arrowRef.current;
      if (!container) return;

      const scrollAmount = container.clientWidth * 0.8;

      container.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    } catch (error) {
      console.log("Error scrolling pruducts ", error);
    }
  };

  //mouse drag start
  const handleMouseDown = (e) => {
    try {
      if (e.button !== 0) return; // Only respond to left mouse button

      const container = arrowRef.current;
      if (!container) return;

      isDragging.current = true;
      startX.current = e.pageX;
      scrollStart.current = container.scrollLeft;
    } catch (error) {
      console.log("Error starting mouse drag ", error);
    }
  };

  //mouse drag movement
  const handleMouseMove = (e) => {
    try {
      const container = arrowRef.current;
      if (!container || !isDragging.current) return;

      e.preventDefault();

      const walk = e.pageX - startX.current;

      container.scrollLeft = scrollStart.current - walk;
    } catch (error) {
      console.log("Error dragging products ", error);
    }
  };

  //Stop dragging
  const handleMouseUp = (e) => {
    try {
      isDragging.current = false;
    } catch (error) {
      console.log("Error stopping mouse drag ", error);
    }
  };

  return (
    <section className="container mx-auto px-4 py-10">
      {/* heading & description */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4">Explore Our New Arrivals</h2>
        <p className="text-lg text-gray-600 ">
          Have a look at our latest collection of products. Which one catches
          your eye?
        </p>

        {/* navigation arrow button  */}
        <div className=" flex justify-end gap-2 mb-4">
          <button
            onClick={() => scroll("left")}
            disabled={!isScrollLeft}
            aria-label="Scroll products left"
            className="p-2 rounded border bg-white text-black disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed"
          >
            <MdKeyboardArrowLeft className="text-2xl" />
          </button>
          <button
            onClick={() => scroll("right")}
            disabled={!isScrollRight}
            aria-label="Scroll products right"
            className="p-2 rounded border bg-white text-black disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed"
          >
            <MdKeyboardArrowRight className="text-2xl" />
          </button>
        </div>

        {/* product slider  */}
        <div
          ref={arrowRef}
          className="flex gap-6 overflow-x-auto cursor-grab active:cursor-grabbing select-none"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          {newArrivalProducts.map((product) => (
            <div
              key={product._id}
              className="relative shrink-0 basis-full sm:basis-1/2 lg:basis-[30%]"
            >
              <img
                src={product.images[0]?.url}
                alt={product.images[0]?.altText || product.name}
                draggable="false"
                className="w-full h-[400px] object-cover rounded-lg  "
              />

              {/* product details  */}
              <div className="absolute bottom-0 left-0 right-0 text-black/30 backdrop-blur-sm text-white p-4 rounded-b-lg">
                <Link to={`/product/${product._id}`}>
                  <h4 className="font-medium">{product.name}</h4>
                  <p className="mt-1">₹{product.price}</p>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default NewArrival;
