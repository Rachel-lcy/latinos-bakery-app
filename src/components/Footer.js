import Image from "next/image";
import Link from "next/link";

const NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Menu", href: "/menu" },
  { label: "order", href: "/order" },
];

const LEGAL = [
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Accessibility", href: "/accessibility" },
  { label: "Legal", href: "/legal" },
];

export default function Footer() {
  return (
    <footer className="bg-[#A01012] text-white">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">

        <div className="flex flex-col items-center gap-8 py-10 md:flex-row md:items-center md:justify-between">

          <Link href="/" className="shrink-0">
            <Image
              src="/logo.png"
              alt="Latinos Bakery & Restaurant"
              width={180}
              height={56}
              priority
            />
          </Link>


          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-base font-bold"
          >
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-amber-300"
              >
                {item.label}
              </Link>
            ))}
          </nav>


          <div className="flex items-center gap-6">
            {/* Instagram */}
            <Link
              href="#"
              aria-label="Instagram"
              className="group inline-flex h-10 w-10 items-center justify-center rounded-full ring-1 ring-white/40 hover:bg-white/10"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="3.5" />
                <circle cx="17.3" cy="6.7" r="1" />
              </svg>
            </Link>

            {/* Facebook */}
            <Link
              href="#"
              aria-label="Facebook"
              className="group inline-flex h-10 w-10 items-center justify-center rounded-full ring-1 ring-white/40 hover:bg-white/10"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="currentColor"
              >
                <path d="M13.5 9H15V6h-1.5C11.6 6 10 7.6 10 9.5V11H8v3h2v7h3v-7h2.1l.4-3H13v-1.2c0-.5.4-.8.9-.8z" />
              </svg>
            </Link>

            {/* WhatsApp */}
            <Link
              href="#"
              aria-label="WhatsApp"
              className="group inline-flex h-10 w-10 items-center justify-center rounded-full ring-1 ring-white/40 hover:bg-white/10"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="currentColor"
              >
                <path d="M20 11.4c0 4.7-3.8 8.4-8.4 8.4-1.5 0-2.9-.4-4.1-1.1L4 21l1.3-3.3c-.8-1.2-1.2-2.6-1.2-4.1C4.1 8 7.9 4.2 12.6 4.2S20 8 20 11.4zm-7.4 5.1c2.9 0 5.2-2.3 5.2-5.2S15.5 6 12.6 6 7.4 8.3 7.4 11.2c0 1 .3 1.9.8 2.7l-.5 1.7 1.8-.5c.8.5 1.8.8 2.8.8zm3.1-3.8c-.2-.1-1.2-.6-1.3-.7-.2-.1-.3-.1-.5.1-.1.2-.5.7-.6.8-.1.1-.2.1-.4 0-.2-.1-.9-.3-1.7-1.1-.6-.5-1.1-1.3-1.2-1.5-.1-.2 0-.3.1-.4.1-.1.2-.2.2-.3.1-.1.1-.2.2-.3.1-.1.1-.2.2-.3.1-.1 0-.2 0-.3 0-.1-.5-1.1-.7-1.5-.2-.4-.4-.3-.5-.3h-.4c-.1 0-.3 0-.5.2-.2.2-.7.7-.7 1.7 0 1 .7 2 1 2.4.2.3 1.4 2.1 3.4 3 .5.2.8.3 1.1.4.5.1 1 0 1.4 0 .4-.1 1.2-.5 1.3-1 .1-.4.1-.8.1-.9 0-.1-.1-.1-.3-.2z" />
              </svg>
            </Link>
          </div>
        </div>


        <div className="border-t border-white/15" />


        <div className="flex flex-col items-center justify-between gap-3 py-4 text-base text-white/80 md:flex-row">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {LEGAL.map((item, i) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="hover:text-amber-300 transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>


          <span className="hidden md:inline-block select-none">&nbsp;</span>
        </div>
      </div>
    </footer>
  );
}
