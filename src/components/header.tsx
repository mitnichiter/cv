import React from 'react';
import Link from 'next/link';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full bg-background-light/80 backdrop-blur-sm border-b border-gray-200">
      <div className="mx-auto flex max-w-7xl items-center justify-between whitespace-nowrap p-4 sm:p-6 lg:p-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="size-8">
            <img alt="INWA Logo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaB7yA54nOcoMPl8gFHCHMx-ziJVjC0NOgDraBqChNQKJgs251-45T6RYqYLAOegTwyHVz8015n9OmoEU8g3EG1QOHDTiNloyrU__syhkaFygC7y5poRYlF4N0BUSKI_j0UWMujmGZ1z7sXwR-9voY7uPafSZFp1QUVczrV4DuykR0WGgp_K96tVWW6i432t5gMYOz2AKAt-FqHq5LVZaURikxEibZOdNHFzuNKDwSn1dznWCkAD7gV1PLYFNdYWy9dCSLXKbz5Pc" />
          </div>
          <h2 className="text-2xl font-bold leading-tight tracking-tighter">INWA</h2>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          <Link href="#story" className="text-sm font-medium leading-normal transition-colors hover:text-primary">Our Story</Link>
          <Link href="#products" className="text-sm font-medium leading-normal transition-colors hover:text-primary">Products</Link>
          <a
            className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-6 border-2 border-primary bg-primary text-white text-sm font-bold leading-normal tracking-wide transition-all hover:bg-transparent hover:text-primary"
            href="https://wa.me"
            target="_blank"
          >
            <span className="truncate">Inquire on WhatsApp</span>
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;