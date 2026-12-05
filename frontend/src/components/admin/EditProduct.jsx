import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { fetchProductDetails } from "../../redux/slice/productsSlice.js";
import { updateProduct } from "../../redux/slice/adminProductSlice.js";

function EditProduct() {
  const dispatch = useDispatch();
  const { id } = useParams();
  const navigate = useNavigate();
  const { selectedProduct, loading, error } = useSelector(
    (state) => state.products,
  );

  const [productData, setProductData] = useState({
    name: "",
    description: "",
    price: 0,
    countInStock: 0,
    sku: "",
    category: "",
    brand: "",
    sizes: [],
    colors: [],
    collections: "",
    material: "",
    gender: "",
    images: [],
  });

  const [sizesText, setSizesText] = useState("");
  const [colorsText, setColorsText] = useState("");
  const [upLoading, setUpLoading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  useEffect(() => {
    if (id) {
      dispatch(fetchProductDetails(id));
    }
  }, [dispatch, id]);

  useEffect(() => {
    if (selectedProduct && typeof selectedProduct === "object") {
      const sizesArr = Array.isArray(selectedProduct.sizes)
        ? selectedProduct.sizes
        : [];
      const colorsArr = Array.isArray(selectedProduct.colors)
        ? selectedProduct.colors
        : [];
      const imagesArr = Array.isArray(selectedProduct.images)
        ? selectedProduct.images.filter((img) => img && img.url)
        : [];

      setProductData((prev) => ({
        ...prev,
        ...selectedProduct,
        name: selectedProduct.name || "",
        description: selectedProduct.description || "",
        price: selectedProduct.price ?? 0,
        countInStock: selectedProduct.countInStock ?? 0,
        sku: selectedProduct.sku || "",
        sizes: sizesArr,
        colors: colorsArr,
        images: imagesArr,
      }));
      setSizesText(sizesArr.join(", "));
      setColorsText(colorsArr.join(", "));
    }
  }, [selectedProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProductData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    try {
      setUploadError("");
      setUpLoading(true);
      const token = localStorage.getItem("userToken");
      const { data } = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/upload`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
        },
      );
      if (data?.imageUrl) {
        setProductData((prevData) => ({
          ...prevData,
          images: [
            ...(prevData.images || []),
            { url: data.imageUrl, altText: "" },
          ],
        }));
      }
      setUpLoading(false);
    } catch (err) {
      console.error(err);
      setUploadError("Image upload failed. Please try again.");
      setUpLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formattedData = {
      ...productData,
      price: Number(productData.price) || 0,
      countInStock: Number(productData.countInStock) || 0,
      sizes: sizesText
        .split(",")
        .map((size) => size.trim())
        .filter(Boolean),
      colors: colorsText
        .split(",")
        .map((color) => color.trim())
        .filter(Boolean),
    };
    try {
      await dispatch(
        updateProduct({ id, productData: formattedData }),
      ).unwrap();
      navigate("/admin/products");
    } catch (err) {
      console.error("Failed to update product:", err);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  const safeImages = Array.isArray(productData.images)
    ? productData.images.filter((img) => img && img.url)
    : [];

  return (
    <div className="max-w-5xl mx-auto p-6 shadow-md rounded-md">
      <h2 className="text-3xl font-bold mb-6">Edit Product</h2>
      <form onSubmit={handleSubmit}>
        {/* name */}
        <div className="mb-6">
          <label className="block font-semibold mb-2">Product Name</label>
          <input
            type="text"
            name="name"
            value={productData.name}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md p-2"
          />
        </div>

        {/* description */}
        <div className="mb-6">
          <label className="block font-semibold mb-2">
            Product Description
          </label>
          <textarea
            name="description"
            value={productData.description}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md p-2"
            rows={4}
            required
          />
        </div>

        {/* price */}
        <div className="mb-6">
          <label className="block font-semibold mb-2">Price</label>
          <input
            type="number"
            name="price"
            value={productData.price}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md p-2"
          />
        </div>

        {/* count in stock */}
        <div className="mb-6">
          <label className="block font-semibold mb-2">Count in Stock</label>
          <input
            type="number"
            name="countInStock"
            value={productData.countInStock}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md p-2"
          />
        </div>

        {/* SKU */}
        <div className="mb-6">
          <label className="block font-semibold mb-2">SKU</label>
          <input
            type="text"
            name="sku"
            value={productData.sku}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md p-2"
          />
        </div>

        {/* sizes */}
        <div className="mb-6">
          <label className="block font-semibold mb-2">
            Sizes (comma-separated)
          </label>
          <input
            type="text"
            name="sizes"
            value={sizesText}
            onChange={(e) => setSizesText(e.target.value)}
            className="w-full border border-gray-300 rounded-md p-2"
          />
        </div>

        {/* Colors */}
        <div className="mb-6">
          <label className="block font-semibold mb-2">
            Colors (comma-separated)
          </label>
          <input
            type="text"
            name="colors"
            value={colorsText}
            onChange={(e) => setColorsText(e.target.value)}
            className="w-full border border-gray-300 rounded-md p-2"
          />
        </div>

        {/* image upload */}
        <div className="mb-6">
          <label className="block font-semibold mb-2">Upload Image</label>
          <input type="file" onChange={handleImageUpload} />
          {upLoading && <p>Uploading Image...</p>}
          {uploadError && <p className="text-red-500 mt-1">{uploadError}</p>}
          <div className="flex gap-4 mt-4">
            {safeImages.map((image, index) => (
              <div key={image.url || index}>
                <img
                  src={image.url}
                  alt={image.altText || "Product Image"}
                  className="w-20 h-20 object-cover rounded-md shadow-md"
                />
              </div>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition-colors"
        >
          Update Product
        </button>
      </form>
    </div>
  );
}

export default EditProduct;
