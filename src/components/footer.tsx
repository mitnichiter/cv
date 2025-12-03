import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-white border-t-2 border-primary">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="flex items-center gap-3">
            <div className="size-8">
              <img alt="INWA Logo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDU-8DA3-wO0zXHdqv3UexxzA-OWEjxzcwOiYuIkPuBs_3QEq7xFxS0nFkkydECKvr_x2IeKLmBaGJwfOynV9dO5ff6UyTS6bugX0JAawxgx4s004I8RS0PYeUdo-UxTsQH-yQvO-z8ZbzlfTwAmlvUbP5G7dck1GiKlvVALXrJVnPAf6_bZ-tVxt7rfU8y5vBWhkkyPOLXuKtLhnhiO5PB-0WCoZZNE_FHskZY7cobpYuKPJ1rWR8rYQVecp4ykJNPCfCY3dR8uh8" />
            </div>
            <h2 className="text-2xl font-bold leading-tight tracking-tight">INWA</h2>
          </div>
          <div className="flex items-center gap-6 text-sm text-gray-600">
            <Link href="#" className="transition-colors hover:text-primary">Home</Link>
            <Link href="#products" className="transition-colors hover:text-primary">Products</Link>
            <Link href="#story" className="transition-colors hover:text-primary">Our Story</Link>
          </div>
          <div className="flex items-center gap-4">
            <a className="text-gray-500 transition-colors hover:text-primary" href="#">
              <svg aria-hidden="true" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path clipRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" fillRule="evenodd"></path>
              </svg>
            </a>
            <a className="text-gray-500 transition-colors hover:text-primary" href="#">
              <svg aria-hidden="true" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.584.069-4.85c.149-3.225 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.85-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.059-1.281.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98C15.667.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z"></path>
              </svg>
            </a>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-200 pt-8 text-center text-sm text-gray-500">
          <p>© 2024 INWA. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;