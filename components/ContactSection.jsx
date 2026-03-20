"use client";

import { useState } from "react";

export default function SimpleCTAForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form); // later connect API
  };

  return (
    <section className="py-24 bg-gray-50">

      <div className="max-w-3xl mx-auto px-6 text-center">

        {/* HEADING */}
        <h2 className="text-4xl font-bold mb-4">
          Get a Quick Quote
        </h2>

        <p className="text-gray-600 mb-8">
          Fill the form and our team will contact you shortly.
        </p>
        

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-xl shadow space-y-4"
        >

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            onChange={handleChange}
            className="w-full border p-3 rounded-md focus:ring-2 focus:ring-[#bce803]"
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
            className="w-full border p-3 rounded-md focus:ring-2 focus:ring-[#bce803]"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            onChange={handleChange}
            className="w-full border p-3 rounded-md focus:ring-2 focus:ring-[#bce803]"
          />

          <textarea
            name="message"
            placeholder="Your Requirement"
            onChange={handleChange}
            className="w-full border p-3 rounded-md focus:ring-2 focus:ring-[#bce803]"
            rows="3"
          />

          <button className="bg-[#bce803] text-black px-6 py-3 rounded-md w-full font-semibold hover:scale-105 transition">
            Request Quote →
          </button>

        </form>

      </div>

    </section>
  );
}