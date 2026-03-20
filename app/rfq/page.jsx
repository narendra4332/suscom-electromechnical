"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle } from "lucide-react";

export default function RFQ() {
  const searchParams = useSearchParams();

  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    gst: "",
    product: "",
    quantity: "",
    message: "",
  });

  /* GET PRODUCT FROM URL */
  useEffect(() => {
    const productName = searchParams.get("product");

    if (productName) {
      setForm((prev) => ({
        ...prev,
        product: productName,
      }));
    }
  }, [searchParams]);

  /* INPUT CHANGE */
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  /* GST VALIDATION */
  function validateGST(gst) {
    const gstRegex =
      /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;
    return gstRegex.test(gst);
  }

  /* FORM SUBMIT */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.gst && !validateGST(form.gst)) {
      alert("Invalid GST Number");
      return;
    }

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.success) {
        setSuccess(true);

        setForm({
          name: "",
          company: "",
          email: "",
          phone: "",
          gst: "",
          product: "",
          quantity: "",
          message: "",
        });
      } else {
        alert("Submission Failed");
      }
    } catch (err) {
      console.log("RFQ Error:", err);
    }
  };

  return (
    <div className="bg-white text-gray-900">

      {/* HERO */}
      <section className="bg-gradient-to-b from-white to-gray-50 text-center py-20">

        <h1 className="text-4xl md:text-5xl font-bold">
          Request a <span className="text-[#bce803]">Quote</span>
        </h1>

        <p className="text-gray-600 mt-4 max-w-xl mx-auto">
          Get fast pricing and expert assistance for your industrial cable requirements.
        </p>

      </section>

      {/* MAIN */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12">

        {/* LEFT */}
        <div>

          <h2 className="text-2xl font-bold mb-6">
            Why Choose Us
          </h2>

          <div className="space-y-5">

            {[
              "High-quality automation cables",
              "Fast quotation & support",
              "Custom cable solutions",
              "Reliable industrial performance",
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle className="text-[#bce803]" size={18} />
                <p className="text-gray-700">{item}</p>
              </div>
            ))}

          </div>

          <div className="mt-10 text-sm text-gray-500">
            Our team typically responds within 24 hours.
          </div>

        </div>

        {/* FORM */}
        <div className="bg-gray-50 p-8 rounded-xl shadow-sm">

          <h2 className="text-xl font-semibold mb-6">
            Submit Your Inquiry
          </h2>

          {/* SUCCESS MESSAGE */}
          {success && (
            <div className="bg-green-100 text-green-700 p-4 rounded-md mb-4">
              Inquiry submitted successfully. Our team will contact you soon.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">

            <input
              name="company"
              placeholder="Company Name"
              className="w-full border p-3 rounded-md focus:ring-2 focus:ring-[#bce803] outline-none"
              value={form.company}
              onChange={handleChange}
            />

            <input
              name="gst"
              placeholder="GST Number"
              className="w-full border p-3 rounded-md focus:ring-2 focus:ring-[#bce803] outline-none"
              value={form.gst}
              onChange={(e) =>
                setForm({
                  ...form,
                  gst: e.target.value.toUpperCase(),
                })
              }
            />

            <input
              name="name"
              placeholder="Your Name"
              className="w-full border p-3 rounded-md focus:ring-2 focus:ring-[#bce803] outline-none"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              name="email"
              type="email"
              placeholder="Email"
              className="w-full border p-3 rounded-md focus:ring-2 focus:ring-[#bce803] outline-none"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              name="phone"
              placeholder="Phone"
              className="w-full border p-3 rounded-md focus:ring-2 focus:ring-[#bce803] outline-none"
              value={form.phone}
              onChange={handleChange}
              required
            />

            <input
              name="product"
              placeholder="Product"
              className="w-full border p-3 rounded-md focus:ring-2 focus:ring-[#bce803] outline-none"
              value={form.product}
              onChange={handleChange}
            />

            <input
              name="quantity"
              placeholder="Quantity"
              className="w-full border p-3 rounded-md focus:ring-2 focus:ring-[#bce803] outline-none"
              value={form.quantity}
              onChange={handleChange}
            />

            <textarea
              name="message"
              placeholder="Message"
              rows="4"
              className="w-full border p-3 rounded-md focus:ring-2 focus:ring-[#bce803] outline-none"
              value={form.message}
              onChange={handleChange}
            />

            <button className="w-full bg-[#bce803] text-black py-3 rounded-md font-semibold hover:opacity-90 transition">
              Submit Inquiry
            </button>

          </form>

        </div>

      </section>

      {/* CTA */}
      <section className="bg-[#0f172a] text-white py-16 text-center">

        <h2 className="text-2xl font-bold mb-3">
          Need Immediate Assistance?
        </h2>

        <p className="text-gray-400 mb-6">
          Contact us directly for urgent inquiries.
        </p>

        <a
          href="tel:+919876543210"
          className="bg-[#bce803] text-black px-6 py-3 rounded-md font-medium hover:scale-105 transition inline-block"
        >
          Call Now
        </a>

      </section>

    </div>
  );
}