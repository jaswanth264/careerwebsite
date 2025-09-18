import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#f0f4f8] to-[#d1e7f0] border-t border-gray-300 py-8 text-center">
      <p className="text-sm text-gray-800 font-medium">
        © {new Date().getFullYear()} <span className="text-teal-600 font-bold">Futerise </span>. All rights reserved.
      </p>
      <div className="mt-4 space-x-6">
        <Link href="/privacy" className="text-teal-600 hover:text-teal-800 transition duration-300 ease-in-out">Privacy Policy</Link>
        <Link href="/terms" className="text-teal-600 hover:text-teal-800 transition duration-300 ease-in-out">Terms of Service</Link>
      </div>
      <div className="mt-4 text-sm text-gray-600">
        <p className="text-gray-500">Crafted with passion by the Futerise Team</p>
      </div>
    </footer>
  );
}
