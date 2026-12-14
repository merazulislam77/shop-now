import { Link } from "react-router";

const Success = () => {
  return (
    <section className="min-h-screen bg-gray-950 text-white flex items-center justify-center px-5 py-16">
      <div className="bg-gray-900 border border-gray-800 p-10 md:p-12 rounded-2xl shadow-2xl shadow-blue-500/10 text-center max-w-md w-full">

        <div className="w-24 h-24 mx-auto mb-7 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-6xl">
          ✅
        </div>

        <p className="text-blue-400 font-semibold mb-3">
          THANK YOU FOR SHOPPING
        </p>

        <h1 className="text-3xl md:text-4xl font-extrabold text-white">
          Order <span className="text-blue-500">Successful!</span>
        </h1>

        <p className="text-gray-400 mt-5 leading-7">
          Thank you for your order. Your order has been submitted successfully.
        </p>

        <Link
          to="/"
          className="inline-block bg-blue-600 hover:bg-blue-500 hover:scale-105 text-white font-bold px-8 py-4 rounded-xl mt-8 transition-all duration-300 shadow-lg shadow-blue-500/20"
        >
          ← Continue Shopping
        </Link>

      </div>
    </section>
  );
};

export default Success;