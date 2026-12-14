import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { clearCart } from "../redux/cartSlice";

const Checkout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    dispatch(clearCart());
    navigate("/success");
  };

  return (
    <section className="min-h-screen bg-gray-950 text-white py-16 px-5">
      <div className="max-w-xl mx-auto bg-gray-900 border border-gray-800 p-8 md:p-10 rounded-2xl shadow-2xl shadow-blue-500/10">

        <div className="text-center mb-10">
          <p className="text-blue-400 font-semibold mb-3">
            COMPLETE YOUR PURCHASE
          </p>

          <h1 className="text-4xl font-extrabold">
            Check<span className="text-blue-500">out</span>
          </h1>

          <p className="text-gray-400 mt-3">
            Please enter your details to place your order.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <label className="block font-semibold text-gray-200 mb-2">
            Full Name
          </label>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            className="w-full bg-gray-800 border border-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none text-white placeholder-gray-500 p-4 rounded-xl mt-1 mb-6 transition-all duration-300"
            required
          />

          <label className="block font-semibold text-gray-200 mb-2">
            Phone Number
          </label>

          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter your phone"
            className="w-full bg-gray-800 border border-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none text-white placeholder-gray-500 p-4 rounded-xl mt-1 mb-6 transition-all duration-300"
            required
          />

          <label className="block font-semibold text-gray-200 mb-2">
            Address
          </label>

          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Enter your address"
            className="w-full bg-gray-800 border border-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none text-white placeholder-gray-500 p-4 rounded-xl mt-1 mb-8 transition-all duration-300"
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-500 hover:scale-[1.02] text-white py-4 rounded-xl font-bold transition-all duration-300 shadow-lg shadow-blue-500/20"
          >
            Place Order →
          </button>
        </form>
      </div>
    </section>
  );
};

export default Checkout;