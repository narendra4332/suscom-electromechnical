export default function About() {
  return (
    <div className="bg-white text-gray-900">

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          {/* IMAGE (LEFT) */}
          <div className="relative flex justify-center">
            <div className="absolute w-[260px] h-[250px] bg-[#bce803]/20 blur-[100px] rounded-full" />

            <img
              src="/hero2.png"
              alt="Industrial Cable"
              className="relative rounded-xl shadow-2xl border border-gray-2  00 max-w-full h-auto"
            />
          </div>

          {/* CONTENT */}
          <div>

            <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-5">
              Your Reliable Partner in <br />
              <span className="text-[#bce803]">
                Industrial Cable Solutions
              </span>
            </h2>

            <p className="text-gray-600 text-base md:text-lg mb-4">
              We specialize in manufacturing and supplying high-performance cables
              engineered for demanding industrial environments including automation,
              power plants, and heavy machinery.
            </p>

            <p className="text-gray-500 text-sm md:text-base">
              Our commitment to quality, innovation, and timely delivery makes us a
              trusted partner for industries across India.
            </p>

          </div>

        </div>

        {/* STATS */}
        <div className="max-w-6xl mx-auto px-6 mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">

          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-[#bce803]">10+</h3>
            <p className="text-gray-600 mt-2 text-sm">Years Experience</p>
          </div>

          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-[#bce803]">500+</h3>
            <p className="text-gray-600 mt-2 text-sm">Clients</p>
          </div>

          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-[#bce803]">1200+</h3>
            <p className="text-gray-600 mt-2 text-sm">Projects Delivered</p>
          </div>

          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-[#bce803]">24/7</h3>
            <p className="text-gray-600 mt-2 text-sm">Support</p>
          </div>

        </div>

      </section>

    </div>
  );
}