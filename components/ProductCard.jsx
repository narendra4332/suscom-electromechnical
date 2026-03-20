import Link from "next/link";

export default function ProductCard({ product }) {
  return (
    <div className="group border border-gray-200 rounded-xl overflow-hidden bg-white hover:shadow-xl transition duration-300 flex flex-col">

      {/* IMAGE */}
      <Link href={`/products/${product.id}`}>
        <div className="relative overflow-hidden">
          <img
            src={product.image ? `/uploads/${product.image}` : "/placeholder.png"}
            alt={product.name}
            className="w-full h-48 sm:h-52 object-cover group-hover:scale-110 transition duration-500"
          />

          {/* Accent Line */}
          <div className="absolute top-0 left-0 w-full h-1 bg-[#bce803]" />
        </div>
      </Link>

      {/* CONTENT */}
      <div className="p-4 sm:p-5 flex flex-col flex-grow">

        {/* TEXT */}
        <div className="flex-grow">
          <h3 className="font-semibold text-base sm:text-lg group-hover:text-[#bce803] transition line-clamp-2">
            {product.name}
          </h3>

          <p className="text-gray-600 mt-2 text-sm line-clamp-3">
            {product.description}
          </p>
        </div>

        {/* ACTIONS */}
        <div className="mt-4 flex flex-col sm:flex-row gap-3 sm:justify-between sm:items-center">

          <Link
            href={`/products/${product.id}`}
            className="text-sm font-medium text-gray-700 hover:text-[#bce803] transition"
          >
            View Details →
          </Link>

          <Link
            href={`/rfq?product=${encodeURIComponent(product.name)}`}
            className="text-sm bg-[#bce803] text-black px-4 py-2 rounded-md font-medium text-center hover:opacity-90 transition"
          >
            Request Quote
          </Link>

        </div>

      </div>

    </div>
  );
}