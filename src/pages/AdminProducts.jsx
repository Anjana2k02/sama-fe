import { useState, useEffect } from "react";
import {
  Package,
  Plus,
  X,
  Edit2,
  Trash2,
  Upload,
  RefreshCw,
  ShoppingBag,
} from "lucide-react";
import { productAPI } from "../services/api";

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // Form state
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [imageFiles, setImageFiles] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data } = await productAPI.getAll();
      setProducts(data);
    } catch (err) {
      alert("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setName("");
    setDescription("");
    setPrice("");
    setQuantity("");
    setImageFiles([]);
    setImagePreviews([]);
    setEditingProduct(null);
    setShowForm(false);
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);

    if (files.length > 4) {
      alert("Maximum 4 images allowed");
      return;
    }

    setImageFiles(files);

    // Create preview URLs
    const previews = files.map((file) => URL.createObjectURL(file));
    setImagePreviews(previews);
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setName(product.name);
    setDescription(product.description);
    setPrice(product.price);
    setQuantity(product.quantity);
    setImagePreviews(
      product.images.map((img) => `http://localhost:5000${img}`)
    );
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("quantity", quantity);

    // Append image files
    imageFiles.forEach((file) => {
      formData.append("images", file);
    });

    // Check if images are provided for new products
    if (!editingProduct && imageFiles.length === 0) {
      alert("Please upload at least one image");
      return;
    }

    try {
      const config = {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${
            JSON.parse(localStorage.getItem("user")).token
          }`,
        },
      };

      if (editingProduct) {
        await fetch(
          `http://localhost:5000/api/products/${editingProduct._id}`,
          {
            method: "PUT",
            headers: {
              Authorization: `Bearer ${
                JSON.parse(localStorage.getItem("user")).token
              }`,
            },
            body: formData,
          }
        );
        alert("Product updated!");
      } else {
        await fetch("http://localhost:5000/api/products", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${
              JSON.parse(localStorage.getItem("user")).token
            }`,
          },
          body: formData,
        });
        alert("Product created!");
      }

      resetForm();
      fetchProducts();
    } catch (err) {
      alert("Operation failed");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this product?")) return;

    try {
      await productAPI.delete(id);
      alert("Product deleted!");
      fetchProducts();
    } catch (err) {
      alert("Delete failed");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-amber-50">
        <div className="text-center">
          <RefreshCw className="w-12 h-12 mx-auto mb-4 text-amber-700 animate-spin" />
          <p className="text-lg text-amber-800">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="flex items-center gap-3 mb-2 text-4xl font-bold text-amber-900">
              <Package className="w-10 h-10 text-amber-700" />
              Manage Products
            </h1>
            <p className="text-amber-800">
              Add, edit, and manage your product inventory
            </p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 px-6 py-3 text-white transition-colors rounded-lg shadow-lg bg-amber-700 hover:bg-amber-800 hover:shadow-xl"
          >
            {showForm ? (
              <>
                <X className="w-5 h-5" />
                Cancel
              </>
            ) : (
              <>
                <Plus className="w-5 h-5" />
                Add Product
              </>
            )}
          </button>
        </div>

        {/* Form */}
        {showForm && (
          <div className="p-8 mb-8 bg-white border shadow-lg rounded-xl border-slate-200">
            <h2 className="mb-6 text-2xl font-bold text-amber-900">
              {editingProduct ? "Edit Product" : "Create New Product"}
            </h2>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Product Name */}
              <div className="md:col-span-2">
                <label className="block mb-2 text-sm font-medium text-slate-700">
                  Product Name
                </label>
                <input
                  type="text"
                  placeholder="Enter product name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-700 focus:border-amber-700 outline-none transition-all"
                />
              </div>

              {/* Description */}
              <div className="md:col-span-2">
                <label className="block mb-2 text-sm font-medium text-slate-700">
                  Description
                </label>
                <textarea
                  placeholder="Enter product description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows="4"
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-700 focus:border-amber-700 outline-none transition-all resize-none"
                />
              </div>

              {/* Price */}
              <div>
                <label className="block mb-2 text-sm font-medium text-slate-700">
                  Price ($)
                </label>
                <input
                  type="number"
                  placeholder="0.00"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  step="0.01"
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-700 focus:border-amber-700 outline-none transition-all"
                />
              </div>

              {/* Quantity */}
              <div>
                <label className="block mb-2 text-sm font-medium text-slate-700">
                  Quantity
                </label>
                <input
                  type="number"
                  placeholder="0"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-700 focus:border-amber-700 outline-none transition-all"
                />
              </div>

              {/* Image Upload */}
              <div className="md:col-span-2">
                <label className="block mb-2 text-sm font-medium text-slate-700">
                  Product Images (Max 4)
                </label>
                <label className="flex items-center justify-center gap-3 px-6 py-4 transition-colors border-2 border-dashed rounded-lg cursor-pointer bg-amber-50 border-amber-300 hover:bg-amber-100">
                  <Upload className="w-5 h-5 text-amber-700" />
                  <span className="font-medium text-amber-800">
                    Click to upload images
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>

                {/* Image Previews */}
                {imagePreviews.length > 0 && (
                  <div className="grid grid-cols-2 gap-4 mt-4 md:grid-cols-4">
                    {imagePreviews.map((preview, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={preview}
                          alt={`Preview ${index + 1}`}
                          className="object-cover w-full h-32 transition-all border-2 rounded-lg border-slate-200 group-hover:border-amber-500"
                        />
                        <div className="absolute inset-0 transition-all bg-black bg-opacity-0 rounded-lg group-hover:bg-opacity-20" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <button
              onClick={handleSubmit}
              className="w-full px-6 py-3 mt-6 text-lg font-semibold text-white transition-colors rounded-lg shadow-lg bg-amber-700 hover:bg-amber-800 hover:shadow-xl"
            >
              {editingProduct ? "Update Product" : "Create Product"}
            </button>
          </div>
        )}

        {/* Products Grid */}
        <div>
          <h2 className="flex items-center gap-2 mb-6 text-2xl font-bold text-amber-900">
            <ShoppingBag className="w-6 h-6" />
            Product Inventory ({products.length})
          </h2>

          {products.length === 0 ? (
            <div className="p-12 text-center bg-white border shadow-lg rounded-xl border-slate-200">
              <Package className="w-16 h-16 mx-auto mb-4 text-slate-300" />
              <p className="text-lg font-medium text-slate-500">
                No products yet
              </p>
              <p className="text-sm text-slate-400">
                Click "Add Product" to create your first product
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product) => (
                <div
                  key={product._id}
                  className="overflow-hidden transition-all bg-white border shadow-lg rounded-xl border-slate-200 hover:shadow-xl group"
                >
                  {/* Product Image */}
                  <div className="relative h-48 overflow-hidden bg-slate-100">
                    <img
                      src={`http://localhost:5000${product.images[0]}`}
                      alt={product.name}
                      className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute px-3 py-1 text-sm font-semibold text-white rounded-full shadow-lg top-3 right-3 bg-amber-700">
                      ${product.price}
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-5">
                    <h3 className="mb-2 text-lg font-bold text-slate-800 line-clamp-1">
                      {product.name}
                    </h3>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm text-slate-600">
                        Stock:{" "}
                        <span className="font-semibold text-amber-700">
                          {product.quantity}
                        </span>
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(product)}
                        className="flex items-center justify-center flex-1 gap-2 px-4 py-2 transition-colors border rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-100 border-amber-200 hover:border-amber-300"
                      >
                        <Edit2 className="w-4 h-4" />
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(product._id)}
                        className="flex items-center justify-center flex-1 gap-2 px-4 py-2 text-red-600 transition-colors border border-red-200 rounded-lg bg-red-50 hover:bg-red-100 hover:border-red-300"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminProducts;
