import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/cartSlice";

const Products = () => {
  const dispatch = useDispatch();

  const products = useSelector((state: any) => state.cart.products);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  // Search + Category Filter
  const filteredProducts = products.filter((item: any) => {
    const matchSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "All" || (item.category || "Other") === category;

    return matchSearch && matchCategory;
  });

  return (
    <section
      id="products"
      className="relative bg-gray-950 py-20 px-5 overflow-hidden"
    >
      <div className="absolute top-20 left-0 w-72 h-72 bg-blue-600/10 blur-[120px] rounded-full"></div>

      <div className="relative max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <p className="inline-block text-blue-400 font-semibold mb-4 bg-blue-500/10 border border-blue-500/20 px-5 py-2 rounded-full">
            ✨ OUR COLLECTION
          </p>

          <h2 className="text-4xl md:text-5xl font-extrabold text-white">
            Featured <span className="text-blue-500">Products</span>
          </h2>

          <p className="text-gray-400 mt-4 text-lg">
            Explore our latest and most popular products.
          </p>

          <div className="w-24 h-1 bg-blue-600 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Search + Category */}
        <div className="max-w-4xl mx-auto mb-12 grid grid-cols-1 md:grid-cols-2 gap-5">

          {/* Search Box */}
          <input
            type="text"
            placeholder="🔍 Search your products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-gray-900 border border-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-white placeholder-gray-500 px-6 py-4 rounded-xl outline-none transition-all duration-300"
          />

          {/* Category Filter */}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-gray-900 border border-gray-700 focus:border-blue-500 text-white px-6 py-4 rounded-xl outline-none cursor-pointer"
          >
            <option value="All">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Clothing">Clothing</option>
            <option value="Shoes">Shoes</option>
            <option value="Other">Other</option>
          </select>

        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {filteredProducts.map((item: any) => (
            <div
              key={item.id}
              className="group bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 hover:border-blue-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300"
            >

              {/* Product Image */}
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                />

                <div className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg">
                  {item.category || "OTHER"}
                </div>
              </div>

              {/* Product Details */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors duration-300">
                  {item.name}
                </h3>

                <div className="flex items-center justify-between mt-4">
                  <p className="text-blue-400 text-2xl font-extrabold">
                    ৳ {item.price}
                  </p>

                  <span className="text-yellow-400 text-sm">
                    ★★★★★
                  </span>
                </div>

                <button
                  onClick={() => dispatch(addToCart(item))}
                  className="w-full bg-blue-600 hover:bg-blue-500 hover:scale-[1.03] text-white font-bold py-3.5 rounded-xl mt-6 transition-all duration-300 shadow-lg shadow-blue-500/20"
                >
                  🛒 Add to Cart +
                </button>
              </div>
            </div>
          ))}

        </div>

        {/* No Product Found */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <h3 className="text-2xl font-bold text-white">
              No Products Found!
            </h3>

            <p className="text-gray-400 mt-3">
              Try another product name or category.
            </p>
          </div>
        )}

      </div>
    </section>
  );
};

export default Products;