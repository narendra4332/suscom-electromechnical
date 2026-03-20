"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { ArrowRight } from "lucide-react";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">

            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                {/* LOGO */}
                <Link href="/" className="flex items-center">

                    <img
                        src="/logoSepl.svg"
                        alt="Suscom Logo"
                        className="h-10 w-auto md:h-12 object-contain"
                    />
                </Link>

                {/* DESKTOP MENU */}
                <div className="hidden md:flex items-center gap-8">

                    <Link href="/" className="hover:text-[#bce803] transition">
                        Home
                    </Link>

                    <Link href="/about" className="hover:text-[#bce803] transition">
                        About
                    </Link>

                    <Link href="/products" className="hover:text-[#bce803] transition">
                        Products
                    </Link>

                    <Link href="/contact" className="hover:text-[#bce803] transition">
                        Contact
                    </Link>

                    {/* CTA BUTTON */}
                    <Link
                        href="/rfq"
                        className="bg-[#bce803] text-black px-5 py-2 rounded-lg font-semibold flex items-center gap-2"
                    >
                        Request Quote <ArrowRight size={16} />
                    </Link>
                </div>

                {/* MOBILE BUTTON */}
                <button
                    className="md:hidden"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* MOBILE MENU */}
            {menuOpen && (
                <div className="md:hidden px-6 pb-6 flex flex-col gap-4 bg-white border-t">

                    <Link href="/" onClick={() => setMenuOpen(false)}>
                        Home
                    </Link>

                    <Link href="/about" onClick={() => setMenuOpen(false)}>
                        About
                    </Link>

                    <Link href="/products" onClick={() => setMenuOpen(false)}>
                        Products
                    </Link>

                    <Link href="/contact" onClick={() => setMenuOpen(false)}>
                        Contact
                    </Link>

                    <Link
                        href="/rfq"
                        onClick={() => setMenuOpen(false)}
                        className="bg-[#bce803] text-black px-4 py-2 rounded-md text-center font-semibold"
                    >
                        Request Quote
                    </Link>

                </div>
            )}

        </nav>
    );
}