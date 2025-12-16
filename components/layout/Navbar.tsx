"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full h-20 bg-white border-b border-gray-200">
      <nav className="max-w-7xl h-full mx-auto flex items-center justify-between px-6 py-4">
        
        {/* Left: Menu + Links */}
        <div className="flex items-center gap-6">
          {/* Mobile Menu Icon */}
          <button
            className="md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <svg
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700">
            <li><Link href="/news">News</Link></li>
            <li><Link href="/fixtures">Fixtures</Link></li>
            <li><Link href="/club">Club</Link></li>
            <li><Link href="/players">Players</Link></li>
          </ul>
        </div>

        {/* Center: Logo */}
        <Link href="/" className="absolute left-1/2 -translate-x-1/2">
          <Image
            src="/bechem-united.png"
            alt="Bechem United FC"
            width={44}
            height={44}
            priority
          />
        </Link>

        {/* Right: Sign In */}
        <div>
          <Link
            href="/auth/sign-in"
            className="inline-flex items-center gap-2 rounded-full bg-[#3F2A78] px-5 py-2 text-sm font-medium text-white hover:bg-purple-700 transition"
          >
            Sign In
            <span aria-hidden>→</span>
          </Link>
        </div>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-200 px-6 py-4">
          <ul className="flex flex-col gap-4 text-sm font-medium text-gray-700">
            <li><Link href="/news">News</Link></li>
            <li><Link href="/fixtures">Fixtures</Link></li>
            <li><Link href="/club">Club</Link></li>
            <li><Link href="/players">Players</Link></li>
          </ul>
        </div>
      )}
    </header>
  );
}
