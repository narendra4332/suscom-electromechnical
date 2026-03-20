export default function Hero() {
  return (
    <section className="relative bg-[#0f172a] text-white overflow-hidden">

      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a] via-[#111827] to-[#0f172a]" />
      <div className="absolute top-0 left-1/2 w-[500px] h-[500px] bg-[#bce803]/20 blur-[120px] rounded-full -translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT CONTENT */}
        <div>

          {/* Small Badge */}
          <span className="inline-block mb-4 text-sm px-4 py-1 border border-[#bce803] text-[#bce803] rounded-full">
            Industrial Grade Solutions
          </span>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            High Performance <br />
            <span className="text-[#bce803]">
              Cables & Connectors
            </span>
          </h1>

          <p className="mt-6 text-gray-300 max-w-lg">
            Premium servo cables, encoder cables, and industrial connectors
            designed for automation, robotics, and heavy-duty environments.
          </p>

          {/* BUTTONS */}
          <div className="mt-8 flex flex-wrap gap-4">

            <a
              href="/products"
              className="bg-[#bce803] text-black px-6 py-3 rounded-lg font-semibold hover:scale-105 transition"
            >
              Explore Products
            </a>

            <a
              href="/rfq"
              className="border border-[#bce803] text-[#bce803] px-6 py-3 rounded-lg hover:bg-[#bce803] hover:text-black transition"
            >
              Request Quote
            </a>

          </div>

        </div>

        {/* RIGHT IMAGE */}
        <div className="relative">

          {/* Glow behind image */}
          <div className="" />

          <img
            src="heroIm.png"
            alt="Industrial Cable"
            className=""
          />

        </div>

      </div>

    </section>
  );
}