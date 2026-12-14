import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "../redux/cartSlice";

const Cart = () => {
  const dispatch = useDispatch();

  const cartItems = useSelector((state: any) => state.cart.items);

  const totalPrice = cartItems.reduce(
    (total: number, item: any) =>
      total + item.price * item.quantity,
    0
  );

  return (
    <section className="min-h-screen bg-gray-950 text-white py-16 px-5">

      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <div className="mb-10 text-center">
          <p className="text-blue-400 font-semibold mb-3">
            YOUR SHOPPING BAG
          </p>

          <h1 className="text-4xl md:text-5xl font-extrabold">
            My <span className="text-blue-500">Cart</span>
          </h1>

          <p className="text-gray-400 mt-4">
            Review your products before checkout.
          </p>
        </div>

        {/* Empty Cart */}
        {cartItems.length === 0 ? (
          <div className="bg-gray-900 border border-gray-800 rounded-2xl text-center py-16 px-5 shadow-xl">

            <div className="text-6xl mb-5">🛒</div>

            <h2 className="text-2xl font-bold text-white">
              Your Cart is Empty!
            </h2>

            <p className="text-gray-400 mt-3">
              Looks like you haven't added anything yet.
            </p>

            <Link
              to="/"
              className="inline-block bg-blue-600 hover:bg-blue-500 hover:scale-105 text-white font-semibold px-8 py-3 rounded-xl mt-7 transition-all duration-300 shadow-lg shadow-blue-500/20"
            >
              Start Shopping →
            </Link>

          </div>
        ) : (

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Cart Products */}
            <div className="lg:col-span-2 space-y-5">

              {cartItems.map((item: any) => (
                <div
                  key={item.id}
                  className="bg-gray-900 border border-gray-800 hover:border-blue-500/50 rounded-2xl p-5 flex flex-col sm:flex-row items-center gap-6 transition-all duration-300 shadow-lg"
                >

                  {/* Product Image */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-28 h-28 object-cover rounded-xl border border-gray-700"
                  />

                  {/* Product Details */}
                  <div className="flex-1 text-center sm:text-left">

                    <h2 className="font-bold text-xl text-white">
                      {item.name}
                    </h2>

                    <p className="text-blue-400 font-bold text-lg mt-2">
                      ৳ {item.price}
                    </p>

                    {/* Quantity */}
                    <div className="flex items-center justify-center sm:justify-start gap-4 mt-4">

                      <button
                        onClick={() => dispatch(decreaseQuantity(item.id))}
                        className="bg-gray-800 hover:bg-blue-600 border border-gray-700 hover:border-blue-500 w-9 h-9 rounded-lg transition-all duration-300 font-bold"
                      >
                        -
                      </button>

                      <span className="text-white font-bold text-lg">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => dispatch(increaseQuantity(item.id))}
                        className="bg-blue-600 hover:bg-blue-500 w-9 h-9 rounded-lg transition-all duration-300 font-bold"
                      >
                        +
                      </button>

                    </div>

                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => dispatch(removeFromCart(item.id))}
                    className="bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-600 hover:text-white px-5 py-2.5 rounded-xl transition-all duration-300 font-semibold"
                  >
                    Remove
                  </button>

                </div>
              ))}

            </div>

            {/* Order Summary */}
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-7 h-fit shadow-xl">

              <h2 className="text-2xl font-bold mb-7">
                Order <span className="text-blue-500">Summary</span>
              </h2>

              <div className="flex justify-between text-gray-400 mb-5">
                <span>Total Products</span>
                <span>{cartItems.length}</span>
              </div>

              <div className="border-t border-gray-700 pt-5 flex justify-between items-center">

                <span className="text-gray-300 font-semibold">
                  Total Price
                </span>

                <span className="text-2xl font-extrabold text-blue-400">
                  ৳ {totalPrice}
                </span>

              </div>

              <Link
                to="/checkout"
                className="block text-center bg-blue-600 hover:bg-blue-500 hover:scale-105 text-white font-bold px-6 py-4 rounded-xl mt-8 transition-all duration-300 shadow-lg shadow-blue-500/20"
              >
                Proceed to Checkout →
              </Link>

              <Link
                to="/"
                className="block text-center text-gray-400 hover:text-blue-400 mt-5 transition-colors duration-300"
              >
                ← Continue Shopping
              </Link>

            </div>

          </div>

        )}

      </div>

    </section>
  );
};

export default Cart;