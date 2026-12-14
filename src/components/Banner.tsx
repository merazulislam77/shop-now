const Banner = () => {
  return (
    <section className="relative bg-gray-950 text-white py-24 px-5 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-10 left-0 w-72 h-72 bg-blue-600/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-500/10 blur-[120px] rounded-full"></div>

      <div className="relative max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-14">

        {/* Left Content */}
        <div className="max-w-xl">

          <p className="inline-block text-blue-400 font-semibold mb-5 bg-blue-500/10 border border-blue-500/20 px-5 py-2 rounded-full">
            ✨ WELCOME TO SHOPNOW
          </p>

          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
            Discover Your
            <span className="text-blue-500"> Favorite </span>
            Products
          </h1>

          <p className="text-gray-400 text-lg mt-6 leading-relaxed">
            Find amazing products at the best prices.
            Shop smart, shop easy with ShopNow.
          </p>

          <a
            href="#products"
            className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-500 hover:scale-105 transition-all duration-300 text-white font-bold px-9 py-4 rounded-xl mt-9 shadow-xl shadow-blue-500/20"
          >
            Shop Now <span className="text-xl">→</span>
          </a>

        </div>

        {/* Right Image */}
        <div className="w-full md:w-1/2 relative">

          <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full"></div>

          <img
            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80"
            alt="ShopNow Products"
            className="relative w-full h-[350px] md:h-[420px] object-cover rounded-3xl border border-blue-500/30 shadow-2xl shadow-blue-500/20 hover:scale-[1.03] transition-transform duration-500"
          />

        </div>

      </div>
    </section>
  );
};

export default Banner;