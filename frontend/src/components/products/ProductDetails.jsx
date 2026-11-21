import { useState } from "react";
import ProductGrid from "./ProductGrid";

const selectedProduct = {
  name: "Stylish Jacket",
  price: 1200,
  originalPrice: 1500,
  description:
    "This jacket is made from high-quality materials and designed to keep you warm and stylish during the colder months. It features a sleek design, comfortable fit, and durable construction.",
  brand: "Fashion Co.",
  material: "Leather",
  sizes: ["S", "M", "L", "XL"],
  colors: ["Black", "Brown", "Navy"],
  images: [
    {
      url: "https://picsum.photos/500/500?random=1",
      altText: "Stylish Jacket 1",
    },
    {
      url: "https://picsum.photos/500/500?random=2",
      altText: "Stylish Jacket 2",
    },
  ],
};

const similarProducts = [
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
];

function ProductDetails() {
  const [mainImage, setMainImage] = useState(
    selectedProduct.images[0]?.url || "",
  );
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [quantity, setQuantity] = useState(1);
  // const [buttonDisabled, setButtonDisabled] = useState(false);

  // useEffect(() => {
  //   try {
  //     const mainImageUrl = selectedProduct.images[0].url;
  //     if (!mainImageUrl) return;
  //     setMainImage(mainImageUrl);
  //   } catch (error) {
  //     console.log("Error caught while getting main image ", error);
  //   }
  // }, [selectedProduct]);

  const handleQuantityChange = (type) => {
    try {
      setQuantity((prev) => {
        if (type === "minus") {
          return Math.max(1, prev - 1);
        }
        if (type === "plus") {
          return Math.min(10, prev + 1);
        }
        return prev;
      });
      // if (type === "minus" && quantity > 1) {
      //   setQuantity((prev) => prev - 1);
      // }
      // if (type === "plus" && quantity < 10) {
      //   setQuantity((prev) => prev + 1);
      // }
    } catch (error) {
      console.log("Error changing quantity in best seller ", error);
    }
  };

  const handleAddToCart = () => {
    try {
      if (!selectedColor || !selectedSize) {
        alert("Please select a color and size before adding to cart.");
        return;
      } else {
        // Add to cart logic here
        alert(
          `Added ${quantity} ${selectedProduct.name} (Color: ${selectedColor}, Size: ${selectedSize}) to cart.`,
        );
      } // there can be use sonner library to show toast notification instead of alert but for now we can use alert
    } catch (error) {
      console.log("Error adding product to cart ", error);
    }
  };

  return (
    <div className="p-6">
      <div className="max-w-6xl mx-auto bg-white p-8 rounded-lg">
        <div className="flex flex-col md:flex-row">
          {/* left thumbnail images */}
          <div className="hidden md:flex flex-col space-y-4 mr-6">
            {selectedProduct.images.map((image, index) => (
              <img
                key={index}
                src={image.url}
                alt={image.altText || `Thumbnail ${index + 1}`}
                className="w-20 h-20 object-cover rounded-lg cursor-pointer border transition-all duration-300 ease-in-out hover:scale-105 hover:border-gray-400"
                onClick={() => setMainImage(image.url)}
              />
            ))}
          </div>

          {/* main Image */}
          <div>
            <div className="flex-1 min-w-0">
              <img
                src={mainImage}
                alt="Main Product"
                className="w-full aspect-square object-cover rounded-lg"
              />
            </div>
          </div>

          {/* mobile thumbnail */}
          <div className="md:hidden flex overflow-x-auto space-x-4 mb-4 ">
            {selectedProduct.images.map((image, index) => (
              <img
                key={index}
                src={image.url}
                alt={image.altText || `Thumbnail ${index + 1}`}
                className="w-20 h-20 object-cover rounded-lg cursor-pointer border mt-2"
                onClick={() => setMainImage(image.url)}
              />
            ))}
          </div>

          {/* right product details */}
          <div className="flex-1 min-w-0 md:ml-8">
            <h1 className="text-2xl md:text-3xl font-semibold mb-2">
              {selectedProduct.name}
            </h1>

            <p className="text-lg text-gray-600 mb-1 line-through">
              ₹
              {selectedProduct.originalPrice &&
                `${selectedProduct.originalPrice}`}
            </p>
            <p className="text-xl text-gray-500 mb-2 ">
              ₹{selectedProduct.price}
            </p>
            <p className="text-gray-600 mb-4 ">{selectedProduct.description}</p>

            <div className="mb-4">
              <p className="text-gray-700">Color: </p>
              <div className="flex gap-2 mt-2">
                {selectedProduct.colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    aria-label={`Select ${color}`}
                    aria-pressed={selectedColor === color}
                    title={color}
                    className={`w-9 h-9 rounded-full border-2 ${selectedColor === color ? "border-black ring-2 ring-gray-300" : "border-gray-300"} `}
                    style={{
                      backgroundColor: color.toLowerCase(),
                    }}
                    onClick={() => setSelectedColor(color)}
                  ></button>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <p className="text-gray-700">Size:</p>
              <div className="flex gap-2 mt-2">
                {selectedProduct.sizes.map((size) => (
                  <button
                    key={size}
                    className={`px-4 py-2 rounded border ${selectedSize === size ? "border-4 border-black" : "border-gray-300"} `}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <p className="text-gray-700">Quantity: </p>
              <div className="flex items-center space-x-4 mt-2  ">
                <button
                  onClick={() => handleQuantityChange("minus")}
                  className="px-2 py-1 bg-gray-200 rounded text-lg"
                >
                  -
                </button>
                <span className="text-lg">{quantity}</span>
                <button
                  onClick={() => handleQuantityChange("plus")}
                  className="px-2 py-1 bg-gray-200 rounded text-lg"
                >
                  +
                </button>
              </div>
            </div>

            {/* <button
              onClick={handleAddToCart}
              disabled={buttonDisabled}
              className={`bg-black text-white py-2 px-6 rounded w-full mb-4 ${buttonDisabled ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-900"}`}
            >
              {buttonDisabled ? "Adding..." : "ADD TO CART"}
            </button> */}
            <button
              onClick={handleAddToCart}
              className="bg-black text-white py-2 px-6 rounded w-full mb-4 hover:bg-gray-900 transition"
            >
              ADD TO CART
            </button>

            <div className="mt-10 text-gray-700">
              <h3 className="text-xl font-bold mb-4">Characteristics</h3>
              <table className="w-full text-left text-sm text-gray-600">
                <tbody>
                  <tr>
                    <td className="py-1">Brand</td>
                    <td className="py-1">{selectedProduct.brand}</td>
                  </tr>
                  <tr>
                    <td className="py-1">Material</td>
                    <td className="py-1">{selectedProduct.material}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* You may also like */}
        <div className="mt-20">
          <h2 className="text-2xl text-center font-medium mb-4">
            You May Also Like
          </h2>
          <ProductGrid products={similarProducts} />
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
