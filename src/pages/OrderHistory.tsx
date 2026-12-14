import { Link } from "react-router";

const OrderHistory = () => {
  return (
    <section className="min-h-screen bg-gray-950 text-white py-16 px-5">
      <div className="max-w-5xl mx-auto">

        <div className="text-center mb-10">
          <p className="text-blue-400 font-semibold mb-3">
            YOUR PURCHASES
          </p>

          <h1 className="text-4xl md:text-5xl font-extrabold">
            Order <span className="text-blue-500">History</span>
          </h1>

          <p className="text-gray-400 mt-4">
            Keep track of your shopping activity.
          </p>
        </div>

        <div className="bg-gray-900 border border-gray-800 p-10 md:p-14 rounded-2xl shadow-2xl shadow-blue-500/10 text-center">

          <div className="w-24 h-24 mx-auto mb-7 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-6xl">
            📦
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-white">
            No Orders Yet
          </h2>

          <p className="text-gray-400 mt-4 leading-7">
            Your previous orders will appear here.
          </p>

          <Link
            to="/"
            className="inline-block bg-blue-600 hover:bg-blue-500 hover:scale-105 text-white font-bold px-8 py-4 rounded-xl mt-8 transition-all duration-300 shadow-lg shadow-blue-500/20"
          >
            ← Continue Shopping
          </Link>

        </div>

      </div>
    </section>
  );
};

export default OrderHistory;