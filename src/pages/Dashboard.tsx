import { useState, type ChangeEvent, type FormEvent } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addProduct,
  deleteProduct,
  updateProduct,
} from "../redux/cartSlice";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
}

const Dashboard = () => {
  const dispatch = useDispatch();

  const products = useSelector(
    (state: any) => state.cart.products
  );

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("Electronics");
  const [editingId, setEditingId] = useState<number | null>(null);

  // Image Upload
  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      const reader = new FileReader();

      reader.onloadend = () => {
        setImage(reader.result as string);
      };

      reader.readAsDataURL(file);
    }
  };

  // Add / Update Product
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!image) {
      alert("Please select a product image");
      return;
    }

    const productData: Product = {
      id: editingId ?? Date.now(),
      name: name.trim(),
      price: Number(price),
      image: image,
      category: category,
    };

    if (editingId !== null) {
      dispatch(updateProduct(productData));
      alert("Product updated successfully!");
    } else {
      dispatch(addProduct(productData));
      alert("Product added successfully!");
    }

    setName("");
    setPrice("");
    setImage("");
    setCategory("Electronics");
    setEditingId(null);

    e.currentTarget.reset();
  };

  // Edit Product
  const handleEdit = (product: Product) => {
    setName(product.name);
    setPrice(String(product.price));
    setImage(product.image);
    setCategory(product.category || "Other");
    setEditingId(product.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete Product
  const handleDelete = (id: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (confirmDelete) {
      dispatch(deleteProduct(id));

      if (editingId === id) {
        setName("");
        setPrice("");
        setImage("");
        setCategory("Electronics");
        setEditingId(null);
      }

      alert("Product deleted successfully!");
    }
  };

  // Cancel Edit
  const handleCancel = () => {
    setName("");
    setPrice("");
    setImage("");
    setCategory("Electronics");
    setEditingId(null);
  };

  return (
    <section className="min-h-screen bg-gray-950 text-white py-16 px-5">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-blue-400 font-semibold mb-3">
            ADMIN PANEL
          </p>

          <h1 className="text-4xl md:text-5xl font-extrabold">
            My <span className="text-blue-500">Dashboard</span>
          </h1>

          <p className="text-gray-400 mt-4">
            Manage your online store products.
          </p>
        </div>

        {/* Form Card */}
        <div className="max-w-2xl mx-auto bg-gray-900 border border-gray-800 rounded-2xl p-8 shadow-2xl shadow-blue-500/10">

          <h2 className="text-2xl font-bold mb-8">
            {editingId !== null ? "Edit" : "Add New"}{" "}
            <span className="text-blue-500">Product</span>
          </h2>

          <form onSubmit={handleSubmit}>

            {/* Product Name */}
            <label className="block text-gray-300 font-semibold mb-2">
              Product Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter product name"
              className="w-full bg-gray-800 border border-gray-700 focus:border-blue-500 outline-none p-4 rounded-xl mb-6 text-white placeholder-gray-500"
              required
            />

            {/* Product Price */}
            <label className="block text-gray-300 font-semibold mb-2">
              Product Price
            </label>

            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Enter product price"
              min="1"
              className="w-full bg-gray-800 border border-gray-700 focus:border-blue-500 outline-none p-4 rounded-xl mb-6 text-white placeholder-gray-500"
              required
            />

            {/* Product Category */}
            <label className="block text-gray-300 font-semibold mb-2">
              Product Category
            </label>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 focus:border-blue-500 outline-none p-4 rounded-xl mb-6 text-white cursor-pointer"
            >
              <option value="Electronics">Electronics</option>
              <option value="Clothing">Clothing</option>
              <option value="Shoes">Shoes</option>
              <option value="Other">Other</option>
            </select>

            {/* Product Image */}
            <label className="block text-gray-300 font-semibold mb-2">
              Product Image
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full bg-gray-800 border border-gray-700 focus:border-blue-500 outline-none p-3 rounded-xl mb-6 text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700 cursor-pointer"
              required={editingId === null}
            />

            {/* Image Preview */}
            {image && (
              <div className="mb-6">
                <p className="text-gray-300 mb-3">
                  Image Preview:
                </p>

                <img
                  src={image}
                  alt="Product Preview"
                  className="w-full h-48 object-cover rounded-xl border border-gray-700"
                />
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl transition duration-200 cursor-pointer"
            >
              {editingId !== null ? "Update Product" : "Add Product"}
            </button>

            {editingId !== null && (
              <button
                type="button"
                onClick={handleCancel}
                className="w-full mt-3 bg-gray-700 hover:bg-gray-600 text-white font-semibold py-3 rounded-xl transition cursor-pointer"
              >
                Cancel Edit
              </button>
            )}

          </form>
        </div>

        {/* Product List */}
        <div className="mt-16">

          <h2 className="text-3xl font-bold text-center mb-10">
            My <span className="text-blue-500">Products</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {products.map((product: Product) => (
              <div
                key={product.id}
                className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-lg"
              >

                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-56 object-cover"
                />

                <div className="p-5">

                  <h3 className="text-xl font-bold mb-2">
                    {product.name}
                  </h3>

                  <p className="text-blue-400 text-lg font-semibold mb-2">
                    ৳ {product.price}
                  </p>

                  <p className="text-gray-400 text-sm mb-5">
                    Category: {product.category || "Other"}
                  </p>

                  <div className="flex gap-3">

                    <button
                      onClick={() => handleEdit(product)}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold transition cursor-pointer"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(product.id)}
                      className="flex-1 bg-red-600 hover:bg-red-700 py-3 rounded-lg font-semibold transition cursor-pointer"
                    >
                      Delete
                    </button>

                  </div>
                </div>
              </div>
            ))}

          </div>

          {products.length === 0 && (
            <p className="text-center text-gray-400 text-lg">
              No products available. Add your first product!
            </p>
          )}

        </div>

      </div>
    </section>
  );
};

export default Dashboard;