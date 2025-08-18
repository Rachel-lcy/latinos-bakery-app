'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';

const NAV_ITEMS = [
  { label: 'HOME', href: '/' },
  { label: 'ABOUT', href: '/about' },
  { label: 'MENU', href: '/menu' },
  { label: 'ORDER', href: '/order' },
];

export default function Navbar({ onClearCart, cartCount = 0 }) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();




  const handleAuthClick = () => {
    router.push('/sign-in');
  };

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);


  const isActive = (href) =>
    pathname === href || (href !== '/' && pathname?.startsWith(href));

  return (
    <nav className="fixed inset-x-0 top-0 z-50 bg-[#fdf8f8] text-blue-700 shadow-md">

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">

        <div className="flex h-24 items-center gap-4">

          <Link
            href="/"
            className="flex items-center gap-2 justify-center mt-3"
            aria-label="Latinos logo"
          >
            <Image
              src="/logo.png"
              alt="Latinos Bakery & Restaurant"
              width={160}
              height={48}
              priority
            />
          </Link>


          <div className="hidden md:flex flex-1 justify-center items-center gap-10">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={[
                  'font-bold text-xl uppercase tracking-wide transition-colors',
                  isActive(item.href)
                    ? 'text-yellow-400'
                    : 'text-blue-700 hover:text-yellow-400',
                ].join(' ')}
              >
                {item.label}
              </Link>
            ))}
          </div>


          <div className="ml-auto flex items-center gap-3">

            {/* Sign in button */}
            <button
              onClick={handleAuthClick}
              className="inline-flex items-center justify-center h-10 px-4 rounded-md
                        bg-amber-400 text-[#24336f] font-semibold uppercase tracking-wide
                        shadow-sm hover:bg-amber-300 active:translate-y-px
                        focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/50"
            >
              Sign in
            </button>


            <button
              className="md:hidden rounded-md p-2 hover:bg-white/10"
              onClick={() => setIsOpen((v) => !v)}
              aria-label="Toggle Menu"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen ? (
                // close icon
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                // hamburger icon
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>


        <div
          id="mobile-menu"
          className={[
            'md:hidden overflow-hidden transition-[max-height] duration-300',
            isOpen ? 'max-h-80' : 'max-h-0',
          ].join(' ')}
        >
          <div className="flex flex-col gap-2 pb-4">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={[
                  'rounded-md px-3 py-2 uppercase font-semibold tracking-wide',
                  isActive(item.href)
                    ? 'bg-white/10 text-yellow-400'
                    : 'hover:bg-white/10',
                ].join(' ')}
              >
                {item.label}
              </Link>
            ))}


            <button
              onClick={handleAuthClick}
              className="rounded-md px-3 py-2 text-left hover:bg-white/10"
            >
              SIGN IN / ACCOUNT
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
