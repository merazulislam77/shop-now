import { useSelector } from "react-redux";
import { Link } from "react-router";
import type { RootState } from "../redux/store";

const Navbar = () => {
  const cartItems = useSelector((state: RootState) => state.cart.items);

  return (
    <nav className="bg-gray-950 border-b border-gray-800 sticky top-0 z-50 shadow-lg shadow-black/20">
      <div className="max-w-7xl mx-auto px-5 py-4 flex justify-between items-center">

        <Link
          to="/"
          className="text-3xl font-extrabold text-blue-500 hover:text-blue-400 transition duration-300"
        >
          Shop<span className="text-white">Now</span>
        </Link>

        <ul className="flex gap-8 font-medium text-gray-300">
          <li>
            <Link to="/" className="hover:text-blue-400 transition duration-300">
              Home
            </Link>
          </li>

          <li>
            <Link to="/#products" className="hover:text-blue-400 transition duration-300">
              Products
            </Link>
          </li>

          <li>
            <Link to="/dashboard" className="text-blue-400 hover:text-blue-300 transition duration-300">
              Dashboard
            </Link>
          </li>

          <li>
            <a href="#" className="hover:text-blue-400 transition duration-300">
              About
            </a>
          </li>

          <li>
            <a href="#" className="hover:text-blue-400 transition duration-300">
              Contact
            </a>
          </li>
        </ul>

        <Link
          to="/cart"
          className="bg-blue-600 hover:bg-blue-500 hover:scale-105 transition-all duration-300 text-white font-semibold px-6 py-3 rounded-xl shadow-lg shadow-blue-500/20"
        >
          🛒 Cart ({cartItems.length})
        </Link>

      </div>
    </nav>
  );
};

export default Navbar;