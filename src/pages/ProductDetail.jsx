import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { productAPI, cartAPI } from "../services/api";
import { AuthContext } from "../context/AuthContext";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const { data } = await productAPI.getById(id);
      setProduct(data);
    } catch (err) {
      setError("Product not found");
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    try {
      await cartAPI.addToCart(product._id, quantity);
      setSuccess("Added to cart!");
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError("Failed to add to cart");
    }
  };

  const incrementQuantity = () => {
    if (quantity < product.quantity) {
      setQuantity(quantity + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="inline-block w-16 h-16 border-4 border-orange-500 rounded-full border-t-transparent animate-spin"></div>
          <p className="mt-4 text-lg font-semibold text-orange-800">
            Loading product...
          </p>
        </div>
      </div>
    );
  }

  if (error && !product) {
    return (
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-md p-6 text-red-700 border-l-4 border-red-500 rounded-lg shadow-lg bg-red-50">
          <div className="flex items-center">
            <svg
              className="w-6 h-6 mr-3"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                clipRule="evenodd"
              />
            </svg>
            <div>
              <p className="font-bold">Error</p>
              <p>{error}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-xl text-gray-500">Product not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Success Message */}
        {success && (
          <div className="p-4 mb-6 text-green-700 border-l-4 border-green-500 rounded-lg shadow-md bg-green-50 animate-fadeIn">
            <div className="flex items-center">
              <svg
                className="w-6 h-6 mr-3"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <p className="font-semibold">{success}</p>
            </div>
          </div>
        )}

        {/* Product Content */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Image Section */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative overflow-hidden bg-white shadow-2xl rounded-2xl">
              <img
                src={`http://localhost:5000${product.images[selectedImage]}`}
                alt={product.name}
                className="w-full h-64 sm:h-80 md:h-96 lg:h-[500px] object-cover"
              />
              {/* Stock Badge */}
              <div className="absolute px-2 py-1 bg-white rounded-full shadow-lg top-2 right-2 sm:top-4 sm:right-4 bg-opacity-95 backdrop-blur-sm sm:px-4 sm:py-2">
                <span
                  className={`text-xs sm:text-sm font-bold ${
                    product.quantity > 0 ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {product.quantity > 0
                    ? `${product.quantity} in stock`
                    : "Out of Stock"}
                </span>
              </div>
            </div>

            {/* Thumbnail Images */}
            {product.images.length > 1 && (
              <div
                className="flex gap-3 pb-2 overflow-x-auto scrollbar-hide"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
                {product.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 rounded-xl overflow-hidden transition-all duration-300 ${
                      selectedImage === index
                        ? "ring-4 ring-orange-500 shadow-lg scale-105"
                        : "ring-2 ring-gray-200 hover:ring-orange-300"
                    }`}
                  >
                    <img
                      src={`http://localhost:5000${img}`}
                      alt={`${product.name} ${index + 1}`}
                      className="object-cover w-20 h-20 sm:w-24 sm:h-24"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            {/* Title and Description */}
            <div>
              <h1 className="mb-3 text-2xl font-bold text-transparent sm:text-3xl md:text-4xl lg:text-5xl bg-clip-text bg-gradient-to-r from-orange-600 to-amber-600 sm:mb-4">
                {product.name}
              </h1>
              <p className="text-sm leading-relaxed text-gray-600 sm:text-base lg:text-lg">
                {product.description}
              </p>
            </div>

            {/* Price */}
            <div className="p-4 shadow-md bg-gradient-to-r from-orange-50 to-amber-50 sm:p-6 rounded-2xl">
              <p className="mb-1 text-xs text-gray-600 sm:text-sm">Price</p>
              <p className="text-3xl font-bold text-transparent sm:text-4xl lg:text-5xl bg-clip-text bg-gradient-to-r from-orange-600 to-amber-600">
                ${product.price}
              </p>
            </div>

            {/* Quantity Control */}
            <div className="p-4 bg-white border border-gray-100 shadow-md sm:p-6 rounded-2xl">
              <label className="block mb-2 text-xs font-semibold text-gray-700 sm:text-sm sm:mb-3">
                Quantity
              </label>
              <div className="flex items-center gap-3 sm:gap-4">
                <button
                  onClick={decrementQuantity}
                  disabled={quantity <= 1}
                  className="flex items-center justify-center w-10 h-10 transition-colors bg-gray-100 shadow-sm sm:w-12 sm:h-12 hover:bg-gray-200 disabled:bg-gray-50 disabled:cursor-not-allowed rounded-xl"
                >
                  <svg
                    className="w-4 h-4 text-gray-700 sm:w-5 sm:h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M20 12H4"
                    />
                  </svg>
                </button>

                <input
                  type="number"
                  min="1"
                  max={product.quantity}
                  value={quantity}
                  onChange={(e) =>
                    setQuantity(
                      Math.max(
                        1,
                        Math.min(product.quantity, Number(e.target.value))
                      )
                    )
                  }
                  className="w-16 h-10 text-lg font-bold text-center border-2 border-gray-200 outline-none sm:w-20 sm:h-12 sm:text-xl rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                />

                <button
                  onClick={incrementQuantity}
                  disabled={quantity >= product.quantity}
                  className="flex items-center justify-center w-10 h-10 transition-colors bg-gray-100 shadow-sm sm:w-12 sm:h-12 hover:bg-gray-200 disabled:bg-gray-50 disabled:cursor-not-allowed rounded-xl"
                >
                  <svg
                    className="w-4 h-4 text-gray-700 sm:w-5 sm:h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              disabled={product.quantity === 0}
              className="w-full py-3 text-sm font-bold text-white transition-all duration-300 transform shadow-lg bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 disabled:from-gray-400 disabled:to-gray-500 sm:py-4 lg:py-5 rounded-2xl disabled:cursor-not-allowed hover:shadow-2xl hover:-translate-y-1 disabled:hover:translate-y-0 sm:text-base lg:text-lg"
            >
              {product.quantity === 0 ? (
                <span className="flex items-center justify-center">
                  <svg
                    className="w-5 h-5 mr-2 sm:w-6 sm:h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                  Out of Stock
                </span>
              ) : (
                <span className="flex items-center justify-center">
                  <svg
                    className="w-5 h-5 mr-2 sm:w-6 sm:h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                  Add to Cart
                </span>
              )}
            </button>

            
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
