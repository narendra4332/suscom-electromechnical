import Link from "next/link";

export default function About() {
  return (
    <div className="bg-white text-gray-900">

      {/* HERO */}
      <section className="bg-gradient-to-b from-white to-gray-50">

        <div className="max-w-7xl mx-auto px-6 pt-24 pb-16 grid md:grid-cols-2 gap-12 items-center">

          {/* LEFT */}
          <div>

            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Built for{" "}
              <span className="text-[#bce803]">
                Industrial Performance
              </span>
            </h1>

            <p className="mt-5 text-gray-600 text-lg max-w-lg leading-relaxed">
              High-performance automation cables engineered for reliability,
              precision, and long-term industrial use.
            </p>

            {/* STATS */}
            <div className="mt-8 grid grid-cols-3 gap-6">

              <div className="text-center md:text-left">
                <h3 className="text-2xl font-bold text-[#bce803]">10+</h3>
                <p className="text-sm text-gray-500">Years Experience</p>
              </div>

              <div className="text-center md:text-left">
                <h3 className="text-2xl font-bold text-[#bce803]">500+</h3>
                <p className="text-sm text-gray-500">Clients</p>
              </div>

              <div className="text-center md:text-left">
                <h3 className="text-2xl font-bold text-[#bce803]">1200+</h3>
                <p className="text-sm text-gray-500">Projects</p>
              </div>

            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="relative">

            <div className="absolute w-[280px] h-[280px] bg-[#bce803]/20 blur-[110px] rounded-full" />

            <img
              src="/hero2.png"
              alt="Automation Cable"
              className="relative rounded-xl shadow-2xl border border-gray-200 w-full object-cover"
            />

          </div>

        </div>

      </section>

      {/* LEADERSHIP */}
      <section className="bg-[#0f172a] text-white py-24">

        <div className="max-w-7xl mx-auto px-6 text-center">

          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Leadership That Drives Innovation
          </h2>

          <p className="text-gray-400 max-w-xl mx-auto mb-12 leading-relaxed">
            Experienced leadership focused on quality, innovation,
            and long-term industrial partnerships.
          </p>

          <div className="grid md:grid-cols-2 gap-10">

            {/* DIRECTOR 1 */}
            <div className="bg-[#111827] p-8 rounded-xl border border-gray-700 hover:border-[#bce803] hover:shadow-xl transition duration-300">

              <img
                src="/Director1.png"
                alt="Director"
                className="w-28 h-28 mx-auto rounded-full object-cover mb-5 border-2 border-[#bce803]"
              />

              <h3 className="text-lg font-semibold">
                Mr. Bhartendu Bhushan
              </h3>

              <p className="text-sm text-gray-400 mb-2">
                Chairman & Managing Director
              </p>

              <div className="w-10 h-[2px] bg-[#bce803] mx-auto mt-2"></div>

            </div>

            {/* DIRECTOR 2 */}
            <div className="bg-[#111827] p-8 rounded-xl border border-gray-700 hover:border-[#bce803] hover:shadow-xl transition duration-300">

              <img
                src="/Director2.png"
                alt="Director"
                className="w-28 h-28 mx-auto rounded-full object-cover mb-5 border-2 border-[#bce803]"
              />

              <h3 className="text-lg font-semibold">
                Mrs. Sushma Bhushan
              </h3>

              <p className="text-sm text-gray-400 mb-2">
                Director
              </p>

              <div className="w-10 h-[2px] bg-[#bce803] mx-auto mt-2"></div>

            </div>

          </div>

        </div>

      </section>

      {/* DIFFERENTIATORS */}
      <section className="max-w-7xl mx-auto px-6 py-24">

        <h2 className="text-3xl font-bold text-center mb-14">
          What Sets Us Apart
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="p-8 border rounded-xl hover:border-[#bce803] hover:shadow-lg transition text-center">

            <h3 className="font-semibold mb-3 text-lg">
              Engineered Precision
            </h3>

            <p className="text-gray-600 text-sm leading-relaxed">
              Designed to meet demanding industrial standards with high accuracy.
            </p>

          </div>

          <div className="p-8 border rounded-xl hover:border-[#bce803] hover:shadow-lg transition text-center">

            <h3 className="font-semibold mb-3 text-lg">
              Automation Expertise
            </h3>

            <p className="text-gray-600 text-sm leading-relaxed">
              Specialized solutions built for automation and robotics systems.
            </p>

          </div>

          <div className="p-8 border rounded-xl hover:border-[#bce803] hover:shadow-lg transition text-center">

            <h3 className="font-semibold mb-3 text-lg">
              Proven Reliability
            </h3>

            <p className="text-gray-600 text-sm leading-relaxed">
              Trusted by industries for consistent and long-term performance.
            </p>

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="bg-[#bce803] text-black py-20 text-center">

        <h2 className="text-3xl font-bold mb-4">
          Ready to Power Your Next Project?
        </h2>

        <p className="mb-6 text-lg">
          Get fast quotations and expert support today.
        </p>

        <Link
          href="/rfq"
          className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-md font-medium hover:scale-105 transition"
        >
          Request a Quote →
        </Link>

      </section>

    </div>
  );
}   