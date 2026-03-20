import Link from "next/link";

export default function WhyChooseUs() {
    return (
        <section className="bg-[#0f172a] text-white">

            <div className="grid md:grid-cols-2">

                {/* LEFT */}
                <div className="px-6 md:px-16 py-16 md:py-20 flex flex-col justify-center">

                    <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-4">
                        Why Top Industries <br />
                        <span className="text-[#bce803]">
                            Choose Our Cables
                        </span>
                    </h2>

                    <p className="text-gray-300 text-sm md:text-base max-w-lg">
                        We provide engineered cable solutions designed for durability,
                        performance, and safety in demanding industrial applications.
                    </p>

                    <Link
                        href="/rfq"
                        className="mt-6 inline-flex w-fit items-center gap-1 bg-[#bce803] text-black px-4 py-3 rounded-md text-sm font-medium hover:opacity-90 transition"
                    >
                        Request a Quote →
                    </Link>

                </div>

                {/* RIGHT */}
                <div className="bg-[#111827] px-6 md:px-16 py-16 md:py-20 grid sm:grid-cols-2 gap-6 md:gap-8">

                    {[
                        "Premium Materials",
                        "Industrial Design",
                        "Fast Delivery",
                        "Expert Support",
                    ].map((item, i) => (
                        <div
                            key={i}
                            className="border-l-4 border-[#bce803] pl-4"
                        >
                            <h3 className="font-semibold text-sm md:text-lg mb-1">
                                {item}
                            </h3>
                            <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
                                High-quality solutions for industrial automation.
                            </p>
                        </div>
                    ))}

                </div>

            </div>

        </section>
    );
}