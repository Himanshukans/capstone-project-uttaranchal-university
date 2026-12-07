import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import ProductGrid from "./ProductGrid";
import { useParams } from "react-router-dom";
import {
  fetchProductDetails,
  fetchSimilarProducts,
} from "../../redux/slice/productsSlice";
import { addToCart } from "../../redux/slice/cartSlice";

function ProductDetails({ productId }) {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selectedProduct, loading, error, similarProducts } = useSelector(
    (state) => state.products || {},
  );
  const { user, guestId } = useSelector((state) => state.auth || {});
  const [mainImage, setMainImage] = useState("");
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [buttonDisabled, setButtonDisabled] = useState(false);

  const productFetchId = productId || id;

  useEffect(() => {
    if (productFetchId) {
      dispatch(fetchProductDetails(productFetchId));
      dispatch(fetchSimilarProducts({ id: productFetchId }));
    }
  }, [dispatch, productFetchId]);

  useEffect(() => {
    try {
      const firstImage = selectedProduct?.images?.[0]?.url || "";
      setMainImage(firstImage);
    } catch (err) {
      console.log("Error setting main image: ", err);
    }
  }, [selectedProduct]);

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
    } catch (err) {
      console.log("Error changing quantity in best seller ", err);
    }
  };

  const handleAddToCart = async () => {
    try {
      if (!selectedColor || !selectedSize) {
        alert("Please select a color and size before adding to cart.");
        return;
      }
      setButtonDisabled(true);

      await dispatch(
        addToCart({
          productId: productFetchId,
          quantity,
          size: selectedSize,
          color: selectedColor,
          guestId,
          userId: user?._id || user?.id,
        }),
      ).unwrap();

      alert(
        `Added ${quantity} ${selectedProduct?.name || "product"} (Color: ${selectedColor}, Size: ${selectedSize}) to cart.`,
      );
    } catch (err) {
      console.log("Error adding product to cart ", err);
      alert(err?.message || "Failed to add product to cart.");
    } finally {
      setButtonDisabled(false);
    }
  };

  if (loading) {
    return <p className="p-6">Loading product details...</p>;
  }
  if (error) {
    return (
      <p className="p-6 text-red-500">Error loading product details: {error}</p>
    );
  }

  if (!selectedProduct) {
    return null;
  }

  const safeImages = Array.isArray(selectedProduct.images)
    ? selectedProduct.images.filter((img) => img && img.url)
    : [];

  return (
    <div className="p-6">
      <div className="max-w-6xl mx-auto bg-white p-8 rounded-lg">
        <div className="flex flex-col md:flex-row">
          {/* left thumbnail images */}
          <div className="hidden md:flex flex-col space-y-4 mr-6">
            {safeImages.map((image, index) => (
              <img
                key={image.url || index}
                src={image.url}
                alt={image.altText || `Thumbnail ${index + 1}`}
                className="w-20 h-20 object-cover rounded-lg cursor-pointer border transition-all duration-300 ease-in-out hover:scale-105 hover:border-gray-400"
                onClick={() => setMainImage(image.url)}
              />
            ))}
          </div>

          {/* main Image */}
          <div className="flex-1 min-w-0">
            <img
              src={mainImage || safeImages[0]?.url || ""}
              alt={selectedProduct.name || "Main Product"}
              className="w-full aspect-[3/4] sm:aspect-square object-contain bg-gray-100 rounded-lg"
            />
          </div>

          {/* mobile thumbnail */}
          <div className="md:hidden flex overflow-x-auto space-x-3 mb-4 py-1">
            {safeImages.map((image, index) => (
              <img
                key={image.url || index}
                src={image.url}
                alt={image.altText || `Thumbnail ${index + 1}`}
                className="w-20 h-24 object-contain bg-gray-100 shrink-0 rounded-lg cursor-pointer border"
                onClick={() => setMainImage(image.url)}
              />
            ))}
          </div>

          {/* right product details */}
          <div className="flex-1 min-w-0 md:ml-8">
            <h1 className="text-2xl md:text-3xl font-semibold mb-2">
              {selectedProduct.name || "Product"}
            </h1>

            {selectedProduct.originalPrice && (
              <p className="text-lg text-gray-600 mb-1 line-through">
                ₹{selectedProduct.originalPrice}
              </p>
            )}
            <p className="text-xl text-gray-500 mb-2">
              ₹{selectedProduct.price ?? 0}
            </p>
            <p className="text-gray-600 mb-4">
              {selectedProduct.description || ""}
            </p>

            <div className="mb-4">
              <p className="text-gray-700">Color: </p>
              <div className="flex gap-2 mt-2">
                {(selectedProduct.colors || []).map((color) => (
                  <button
                    key={color}
                    type="button"
                    aria-label={`Select ${color}`}
                    aria-pressed={selectedColor === color}
                    title={color}
                    className={`w-9 h-9 rounded-full border-2 ${
                      selectedColor === color
                        ? "border-black ring-2 ring-gray-300"
                        : "border-gray-300"
                    }`}
                    style={{
                      backgroundColor: String(color).toLowerCase(),
                    }}
                    onClick={() => setSelectedColor(color)}
                  ></button>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <p className="text-gray-700">Size:</p>
              <div className="flex gap-2 mt-2">
                {(selectedProduct.sizes || []).map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={`px-4 py-2 rounded border ${
                      selectedSize === size
                        ? "border-4 border-black"
                        : "border-gray-300"
                    }`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <p className="text-gray-700">Quantity: </p>
              <div className="flex items-center space-x-4 mt-2">
                <button
                  type="button"
                  onClick={() => handleQuantityChange("minus")}
                  className="px-2 py-1 bg-gray-200 rounded text-lg"
                >
                  -
                </button>
                <span className="text-lg">{quantity}</span>
                <button
                  type="button"
                  onClick={() => handleQuantityChange("plus")}
                  className="px-2 py-1 bg-gray-200 rounded text-lg"
                >
                  +
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              disabled={buttonDisabled}
              className={`bg-black text-white py-2 px-6 rounded w-full mb-4 transition ${
                buttonDisabled
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-gray-900"
              }`}
            >
              {buttonDisabled ? "Adding..." : "ADD TO CART"}
            </button>

            <div className="mt-10 text-gray-700">
              <h3 className="text-xl font-bold mb-4">Characteristics</h3>
              <table className="w-full text-left text-sm text-gray-600">
                <tbody>
                  <tr>
                    <td className="py-1">Brand</td>
                    <td className="py-1">{selectedProduct.brand || "N/A"}</td>
                  </tr>
                  <tr>
                    <td className="py-1">Material</td>
                    <td className="py-1">
                      {selectedProduct.material || "N/A"}
                    </td>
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
          <ProductGrid
            products={similarProducts || []}
            loading={loading}
            error={error}
          />
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
