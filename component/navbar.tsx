"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-[#f9f9f9] to-[#e0e8f0] backdrop-blur-md border-b border-gray-200 shadow-md">
      <div className="flex items-center justify-between px-8 py-4 max-w-7xl mx-auto">
        {/* Logo Only */}
        <Link href="/" className="flex items-center space-x-3">
          <Image
            src="/futerise.png" // Place your logo file in the /public folder (e.g., public/logo.png)
            alt="Futerise Logo"
            width={140}  // Set the logo size (increase/decrease as needed)
            height={50}
            className="rounded-md"
          />
        </Link>

        {/* Login Button */}
        <Button
          size="lg"
          asChild
          className="px-8 py-3 text-white font-semibold bg-gradient-to-r from-[#8fd3c5] to-[#76c7b5] rounded-full shadow-lg hover:from-[#4da9a3] hover:to-[#63a98e] transition-all duration-300 ease-in-out"
        >
          <Link href="/login">Login</Link>
        </Button>
      </div>
    </nav>
  );
}
