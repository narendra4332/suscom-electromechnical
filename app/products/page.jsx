"use client";

import { useEffect, useState } from "react";
import ProductCard from "../../components/ProductCard";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProducts() {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();

        setProducts(data);
        setFiltered(data);
      } catch (err) {
        console.log("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  useEffect(() => {
    let result = products;

    if (search) {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category) {
      result = result.filter((p) => p.category === category);
    }

    setFiltered(result);
  }, [search, category, products]);

  const categories = [...new Set(products.map((p) => p.category))];

  return (
    <div className="min-h-screen bg-white">
        {/* HERO */}
      <section className="bg-gradient-to-b from-white to-gray-50 text-center py-20">

        <h1 className="text-4xl md:text-5xl font-bold">
           Our <span className="text-[#bce803]">Automation Cables</span>
        </h1>

        <p className="text-gray-600 mt-4 max-w-xl mx-auto ">
          High-performance cables designed for industrial automation systems.
        </p>
        <div className="w-12 h-[2px] bg-[#bce803] mx-auto mt-2"></div>


      </section>

      <div className="max-w-7xl mx-auto px-6 py-16">
    
        {/* FILTER BAR */}
        <div className="mb-10 flex flex-col md:flex-row gap-4">

          <input
            type="text"
            placeholder="Search cables..."
            className="flex-1 border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-[#bce803] outline-none"
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="border border-gray-300 p-3 rounded-md md:w-60 focus:ring-2 focus:ring-[#bce803]"
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All Categories</option>

            {categories.map((cat) => (
              <option key={cat}>{cat}</option>
            ))}
          </select>

        </div>

        {/* PRODUCTS */}
        {loading ? (
          <p className="text-center text-gray-500 py-20">
            Loading products...
          </p>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <h3 className="text-lg font-semibold">
              No products found
            </h3>
            <p className="text-gray-500">
              Try changing your search or filters
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}

          </div>
        )}

      </div>

    </div>
  );
}