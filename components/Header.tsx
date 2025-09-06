'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from './ui/button';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-black/50 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Image
              src="https://cdn-icons-png.flaticon.com/512/25/25694.png"
              alt="Logo"
              width={36}
              height={36}
              className="rounded-full"
            />
            <span className="text-xl font-bold text-gray-800">MyWebsite</span>
          </Link>

          {/* Right side */}
          <Button>
            <Link
              href="/signin"
              className="px-4 py-2  text-white font-medium hover:bg-blue-700 transition"
            >
              Sign In
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
