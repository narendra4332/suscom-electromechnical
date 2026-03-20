import Link from "next/link";

export default function RFQCTA() {
  return (
    <section className="relative py-24 text-center overflow-hidden">

      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-[#0f172a]" />

      {/* GLOW */}
      <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-[#bce803]/20 blur-[120px] rounded-full -translate-x-1/2 -translate-y-1/2" />

      {/* CONTENT */}
      <div className="relative max-w-4xl mx-auto px-6 text-white">

        <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
          Need Custom <span className="text-[#bce803]">Automation Cable</span> Solutions?
        </h2>

        <p className="text-gray-300 text-lg mb-8">
          Tell us your requirements and get a fast, accurate quotation
          from our engineering team.
        </p>

        {/* BUTTON */}
        <Link
          href="/rfq"
          className="inline-block bg-[#bce803] text-black px-8 py-4 rounded-lg font-semibold shadow-lg hover:scale-105 hover:shadow-xl transition duration-300"
        >
          Request a Quote →
        </Link>

        {/* SMALL TRUST TEXT */}
        <p className="text-gray-400 text-sm mt-6">
          Response within 24 hours • Custom solutions available
        </p>

      </div>

    </section>
  );
}