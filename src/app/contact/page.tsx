'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const ContactPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newMessage = { id: Date.now(), name, email, message };
    await fetch('/api/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newMessage),
    });
    alert('Message sent successfully!');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden border-2 border-black m-2">
      <header className="sticky top-0 z-10 border-b-2 border-black bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between whitespace-nowrap px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8">
              <img alt="INWA Logo" className="h-full w-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXfeUPrxjhQPnWk5DkFnvXeaPnt8KtPkIks_VyFjHxMR0IvQEm97vz44qJf_aKTqo_IvTegwhA4Hx9-VIJsBvc_h77zfXXK9jCsRqFRcooHD4J_XoR1AM6cpkKm0WbgF48GPth3j-hTfZt_-JBKgVrUULakpme-PD8AvR-FMaknAJbtOptwR0jT5m1AtaP0XRLJQBQ4AaGEas_BeXvMyXxbCQgmj8HMch-4BA2zoS3jQZ_qI0GatrrqI29tTAAwM1MJ3Wa8we1uVQ" />
            </div>
            <h2 className="text-2xl font-bold tracking-tight">INWA</h2>
          </div>
          <nav className="hidden items-center gap-8 md:flex">
            <Link href="/" className="text-sm font-medium hover:text-secondary">Home</Link>
            <Link href="/products" className="text-sm font-medium hover:text-secondary">Products</Link>
            <a className="text-sm font-medium hover:text-secondary" href="#">About</a>
            <a className="text-sm font-bold text-secondary underline decoration-2 underline-offset-4" href="#">Contact Us</a>
          </nav>
        </div>
      </header>
      <main className="flex-grow">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-24">
            <div className="flex flex-col">
              <h1 className="text-6xl font-bold tracking-tighter text-secondary sm:text-7xl lg:text-8xl">REACH OUT</h1>
              <p className="mt-6 max-w-xl text-lg text-black/90">
                We're here to help with any questions about our products. For fastest response, connect with us directly on WhatsApp for product inquiries.
              </p>
              <div className="mt-12 flex flex-col space-y-8">
                <div>
                  <h3 className="text-lg font-bold uppercase tracking-wider text-black">Product Question?</h3>
                  <a className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-3 overflow-hidden border-2 border-black bg-white px-6 py-4 text-base font-bold text-black transition-all hover:bg-black hover:text-white sm:w-auto" href="#">
                    <svg fill="currentColor" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M0 0h24v24H0z" fill="none"></path><path d="M.05 12.02c0 6.63 5.37 12 12 12s12-5.37 12-12-5.37-12-12-12-12 5.37-12 12zm2.38 5.96c-.23-.74-.12-1.29.13-1.72.25-.43.89-.69 1.34-.73.45-.04.83.19 1.2.62.37.43.98.98 1.13 1.13.15.15.22.37.07.62-.15.25-.3.44-.52.62-.23.18-.44.22-.74.3-.3.07-.62.15-1.02.43-.4.29-.82.69-1.09 1.13-.28.44-.31.9-.07 1.48.23.58.74 1.32 1.48 2.23.98 1.2 2.13 2.18 3.48 2.83.58.28 1.13.34 1.62.22.48-.12.86-.3 1.34-.82.48-.52 1.02-1.13 1.34-1.48.32-.35.62-.52.98-.52.35 0 .69.04.9.15.22.11.52.22.82.4.3.18.52.3.62.48.1.18.15.37.07.52-.07.15-.22.34-.37.48-.15.15-.3.22-.37.22s-.22-.04-.3-.07c-.08-.04-.15-.04-.15-.04-.23-.11-.48-.22-.74-.3-.26-.07-.52-.04-.74.07-.22.12-.48.26-.69.44-.22.18-.4.4-.52.58-.12.18-.26.37-.4.52-.15.15-.3.34-.37.44-.07.11-.22.26-.4.44-.18.18-.4.37-.62.52-.22.15-.48.3-.74.37-.26.08-.56.11-1.02.11-.45 0-.9-.08-1.34-.22-.44-.15-.86-.34-1.2-.52-.35-.19-.69-.4-1.02-.62-.32-.22-.62-.48-.9-.73-.28-.25-.52-.52-.74-.82-.22-.3-.4-.56-.52-.86-.12-.3-.22-.62-.22-.98 0-.37.04-.69.11-1.02z"></path></svg>
                    <span className="truncate">Chat on WhatsApp</span>
                  </a>
                </div>
                <div>
                  <h3 className="text-lg font-bold uppercase tracking-wider text-black">General Contact</h3>
                  <div className="mt-4 space-y-3 text-black/90">
                    <p className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-secondary">mail</span>
                      <span>contact@inwa.com</span>
                    </p>
                    <p className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-secondary">schedule</span>
                      <span>Mon - Fri, 9:00 AM - 5:00 PM</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="border-2 border-black p-8 lg:p-12">
              <h2 className="text-3xl font-bold tracking-tight text-secondary">Send a Message</h2>
              <p className="mt-2 text-black/90">
                For general inquiries, use this form. For product questions, WhatsApp is faster.
              </p>
              <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2">
                  <label className="flex flex-col">
                    <span className="font-medium uppercase tracking-wider text-sm">Name</span>
                    <input
                      className="form-input"
                      placeholder="Enter your name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </label>
                  <label className="flex flex-col">
                    <span className="font-medium uppercase tracking-wider text-sm">Email</span>
                    <input
                      className="form-input"
                      placeholder="Enter your email address"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </label>
                </div>
                <label className="flex flex-col">
                  <span className="font-medium uppercase tracking-wider text-sm">Message</span>
                  <textarea
                    className="form-textarea min-h-[120px]"
                    placeholder="Your message here..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  ></textarea>
                </label>
                <div>
                  <button
                    className="flex w-full cursor-pointer items-center justify-center overflow-hidden h-12 px-5 bg-secondary text-white text-base font-bold tracking-wide transition-all hover:bg-black"
                    type="submit"
                  >
                    <span className="truncate">Submit</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>
      <footer className="border-t-2 border-black">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-black/70">© 2024 INWA. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a className="text-black/70 hover:text-secondary" href="#">
                <span className="sr-only">Twitter</span>
                <svg aria-hidden="true" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path>
                </svg>
              </a>
              <a className="text-black/70 hover:text-secondary" href="#">
                <span className="sr-only">Instagram</span>
                <svg aria-hidden="true" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path clipRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.012-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049-1.064.218 1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.08 2.525c.636-.247 1.363-.416 2.427-.465C9.53 2.013 9.884 2 12.315 2zM12 7a5 5 0 100 10 5 5 0 000-10zm0 8a3 3 0 110-6 3 3 0 010 6zm6.406-11.845a1.25 1.25 0 100 2.5 1.25 1.25 0 000-2.5z" fillRule="evenodd"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ContactPage;