"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { MenuToggleIcon } from "@/components/ui/menu-toggle-icon";
import { useScroll } from "@/components/ui/use-scroll";
import { NAV_LINKS, WA_LINKS } from "@/lib/constants";

export default function Header() {
  const [open, setOpen] = useState(false);
  const scrolled = useScroll(10);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300 ease-out",
        scrolled && !open
          ? "bg-white/95 backdrop-blur-lg shadow-md border-b border-gray-100"
          : "bg-white border-b border-gray-200 shadow-sm"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "flex items-center justify-between transition-all duration-300 ease-out",
            scrolled ? "h-13" : "h-16"
          )}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0">
            <Image
              src="/logo.png"
              alt="Factos Solutions"
              width={160}
              height={48}
              className={cn(
                "w-auto transition-all duration-300",
                scrolled ? "h-8" : "h-10"
              )}
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-gray-600 hover:text-[#0F2D52] transition-colors font-medium"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/servicios"
              className="text-sm font-semibold px-3 py-1.5 rounded-full border-2 transition-colors"
              style={{ borderColor: "#F59E0B", color: "#F59E0B" }}
            >
              Web con IA ✨
            </Link>
          </nav>

          {/* Desktop CTA */}
          <a
            href={WA_LINKS.general}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white transition-colors"
            style={{ backgroundColor: "#0F2D52" }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#0A1F3A")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#0F2D52")}
          >
            Diagnóstico Gratuito
          </a>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-gray-600"
            onClick={() => setOpen(!open)}
            aria-label="Menú"
          >
            <MenuToggleIcon open={open} className="size-6" duration={300} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "md:hidden bg-white border-t border-gray-100 overflow-hidden transition-all duration-300 ease-out",
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="px-4 py-4 flex flex-col gap-3">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-700 py-2"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={WA_LINKS.general}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 text-center px-4 py-2 rounded-lg text-sm font-semibold text-white"
            style={{ backgroundColor: "#0F2D52" }}
            onClick={() => setOpen(false)}
          >
            Diagnóstico Gratuito
          </a>
        </div>
      </div>
    </header>
  );
}
