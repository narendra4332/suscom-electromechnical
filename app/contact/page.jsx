"use client";

import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert("Message Sent Successfully");
  }

  return (
    <div className="bg-white text-gray-900">

      {/* HERO */}
      <section className="bg-gradient-to-b from-white to-gray-50 text-center py-20">

        <h1 className="text-4xl md:text-5xl font-bold">
          Get in <span className="text-[#bce803]">Touch</span>
        </h1>

        <p className="text-gray-600 mt-4 max-w-xl mx-auto">
          Have questions or need a quotation? Our team is here to help you.
        </p>
        <div className="w-12 h-[2px] bg-[#bce803] mx-auto mt-2"></div>


      </section>

      {/* MAIN */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12">

        {/* LEFT INFO */}
        <div>

          <h2 className="text-2xl font-bold mb-6">
            Contact Information
          </h2>

          <p className="text-gray-600 mb-8">
            Reach out to us for product inquiries, quotations, or technical support.
          </p>

          <div className="space-y-6">

            <div className="flex items-center gap-4">
              <div className="bg-[#bce803] p-3 rounded-md">
                <Phone className="text-black" size={18} />
              </div>
              <div>
                <p className="font-medium">Phone</p>
                <p className="text-gray-600 text-sm">+91 98765 43210</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-[#bce803] p-3 rounded-md">
                <Mail className="text-black" size={18} />
              </div>
              <div>
                <p className="font-medium">Email</p>
                <p className="text-gray-600 text-sm">info@yourcompany.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-[#bce803] p-3 rounded-md">
                <MapPin className="text-black" size={18} />
              </div>
              <div>
                <p className="font-medium">Location</p>
                <p className="text-gray-600 text-sm">
                  Industrial Area, India
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* RIGHT FORM */}
        <div className="bg-gray-50 p-8 rounded-xl shadow-sm">

          <h2 className="text-xl font-semibold mb-6">
            Send Us a Message
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">

            <input
              name="name"
              placeholder="Your Name"
              className="w-full border p-3 rounded-md focus:ring-2 focus:ring-[#bce803] outline-none"
              onChange={handleChange}
              required
            />

            <input
              name="email"
              type="email"
              placeholder="Your Email"
              className="w-full border p-3 rounded-md focus:ring-2 focus:ring-[#bce803] outline-none"
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              className="w-full border p-3 rounded-md focus:ring-2 focus:ring-[#bce803] outline-none"
              onChange={handleChange}
              required
            />

            <button className="w-full bg-[#bce803] text-black py-3 rounded-md font-semibold hover:opacity-90 transition">
              Send Message
            </button>

          </form>

        </div>

      </section>
      {/* MAPS SECTION */}
<section className="max-w-7xl mx-auto px-6 pb-24">

  <h2 className="text-2xl font-bold text-center mb-10">
    Our Locations
  </h2>

  <div className="grid md:grid-cols-2 gap-8">

    {/* BHOPAL */}
    <div className="border rounded-xl overflow-hidden shadow-sm">

      <div className="p-4 bg-gray-50 border-b">
        <h3 className="font-semibold">Bhopal Office</h3>
        <p className="text-sm text-gray-600">
          Bhopal, Madhya Pradesh, India
        </p>
      </div>

      <iframe
        src="https://www.google.com/maps?q=Bhopal,Madhya%20Pradesh&output=embed"
        className="w-full h-[300px] border-0"
        loading="lazy"
      />

    </div>

    {/* INDORE */}
    <div className="border rounded-xl overflow-hidden shadow-sm">

      <div className="p-4 bg-gray-50 border-b">
        <h3 className="font-semibold">Indore Office</h3>
        <p className="text-sm text-gray-600">
          Indore, Madhya Pradesh, India
        </p>
      </div>

      <iframe
        src="https://www.google.com/maps?q=Indore,Madhya%20Pradesh&output=embed"
        className="w-full h-[300px] border-0"
        loading="lazy"
      />

    </div>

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