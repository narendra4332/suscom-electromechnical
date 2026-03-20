"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function ProductDetail() {
  const params = useParams();
  const id = params.id;

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProduct() {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();

        const item = data.find((p) => p.id === Number(id));
        setProduct(item);
      } catch (err) {
        console.log("Product fetch error:", err);
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="py-20 text-center text-gray-500">
        Loading product...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-xl font-semibold">Product not found</h2>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">

      <div className="max-w-6xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-2 gap-12 items-start">

          {/* IMAGE */}
          <div className="border border-gray-200 rounded-xl p-4">

            <img
              src={
                product.image
                  ? `/uploads/${product.image}`
                  : "/placeholder.png"
              }
              alt={product.name}
              className="w-full h-[350px] object-contain"
            />

          </div>

          {/* CONTENT */}
          <div>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              {product.name}
            </h1>

            <p className="mt-4 text-gray-600 leading-relaxed">
              {product.description}
            </p>

            {/* CATEGORY */}
            {product.category && (
              <p className="mt-4 text-sm text-gray-500">
                Category:{" "}
                <span className="font-medium text-gray-700">
                  {product.category}
                </span>
              </p>
            )}

            {/* CTA */}
            <Link
              href={`/rfq?product=${encodeURIComponent(product.name)}`}
              className="mt-6 inline-block bg-[#bce803] text-black px-5 py-2 rounded-md font-semibold hover:opacity-90 transition"
            >
              Request Quote →
            </Link>

          </div>

        </div>

        {/* OPTIONAL: EXTRA SECTION */}
        <div className="mt-16 border-t pt-10">

          {/* <h2 className="text-2xl font-semibold mb-4">
            Product Details
          </h2>

          <p className="text-gray-600">
            More technical specifications and product details can be added here
            (like voltage, insulation, conductor type, etc.)
          </p> */}

        </div>

      </div>

    </div>
  );
}