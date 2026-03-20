import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { Linkedin, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0f172a] text-white">

      {/* TOP */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">

        {/* COMPANY */}
        <div>
          <h2 className="text-2xl font-bold">
            <span className="text-[#bce803]">Suscom</span> Electromechanical
          </h2>

          <p className="mt-4 text-gray-400 text-sm leading-relaxed">
            High-performance automation cables for robotics, CNC machines,
            and industrial systems.
          </p>

          <div className="mt-6 space-y-3 text-sm text-gray-400">

            <div className="flex items-start gap-3">
              <MapPin size={16} className="text-[#bce803] mt-1" />
              <p>
                New Siyaganj, Indore <br />
                Madhya Pradesh, India
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Phone size={16} className="text-[#bce803]" />
              <span>+91 9876543210</span>
            </div>

            <div className="flex items-center gap-3">
              <Mail size={16} className="text-[#bce803]" />
              <span>info@suscomgroup.in</span>
            </div>

          </div>
        </div>

        {/* SERVICES */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Our Solutions</h3>

          <ul className="space-y-2 text-gray-400 text-sm">
            <li className="hover:text-[#bce803] transition">Servo Cables</li>
            <li className="hover:text-[#bce803] transition">Encoder Cables</li>
            <li className="hover:text-[#bce803] transition">Automation Cables</li>
            <li className="hover:text-[#bce803] transition">Custom Solutions</li>
          </ul>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>

          <ul className="space-y-2 text-gray-400 text-sm">

            <li>
              <Link href="/" className="hover:text-[#bce803]">Home</Link>
            </li>

            <li>
              <Link href="/about" className="hover:text-[#bce803]">About</Link>
            </li>

            <li>
              <Link href="/products" className="hover:text-[#bce803]">Products</Link>
            </li>

            <li>
              <Link href="/contact" className="hover:text-[#bce803]">Contact</Link>
            </li>

            <li>
              <Link href="/rfq" className="hover:text-[#bce803]">Request Quote</Link>
            </li>

          </ul>
        </div>

        {/* GROUP LINKS */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Suscom Group</h3>

          <ul className="space-y-2 text-gray-400 text-sm">

            <li>
              <a href="https://suscomgroup.in" target="_blank" className="hover:text-[#bce803]">
                Suscom Gorup
              </a>
            </li>

            <li>
              <a href="https://suscomenergy.com" target="_blank" className="hover:text-[#bce803]">
                Suscom Energy Solutions
              </a>
            </li>

            <li>
              <a href="https://suscomagro.in" target="_blank" className="hover:text-[#bce803]">
                Suscom Agro Foods
              </a>
            </li>

            <li>
              <a href="https://suscominfotech.in" target="_blank" className="hover:text-[#bce803]">
                Suscom Information Technology
              </a>
            </li>
               <li>
              <a href="https://suscomgroup.com/SuscomInfra" target="_blank" className="hover:text-[#bce803]">
                Suscom Infra
              </a>
            </li>   <li>
              <a href="https://suscomgroup.com/SuscomAcademy" target="_blank" className="hover:text-[#bce803]">
                Suscom Academy
              </a>
            </li>   <li>
              <a href="https://suscomgroup.com/SusmechEntpri" target="_blank" className="hover:text-[#bce803]">
                Susmech Enterprises
              </a>
            </li>   <li>
              <a href="https://suscomgroup.com/Sits" target="_blank" className="hover:text-[#bce803]">
                Sidesh Info-tech System
              </a>
            </li>
            <li>
              <a href="https://suscomgroup.com/SuscomFoundation" target="_blank" className="hover:text-[#bce803]">
                Suscom Foundation
              </a>
            </li>

          </ul>

        </div>

      </div>

      {/* BOTTOM */}
      <div className="border-t border-gray-800 py-5">

        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-500 text-sm">
            © 2026 <span className="text-white">Suscom Electromechanical</span>. All rights reserved.
          </p>

          {/* SOCIAL ICONS */}
          <div className="flex gap-4">

            <a
              href="https://linkedin.com"
              target="_blank"
              className="w-10 h-10 flex items-center justify-center border border-gray-600 rounded-full hover:bg-[#bce803] hover:text-black transition"
            >
              <Linkedin size={18} />
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              className="w-10 h-10 flex items-center justify-center border border-gray-600 rounded-full hover:bg-[#bce803] hover:text-black transition"
            >
              <Instagram size={18} />
            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              className="w-10 h-10 flex items-center justify-center border border-gray-600 rounded-full hover:bg-[#bce803] hover:text-black transition"
            >
              <Facebook size={18} />
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
}