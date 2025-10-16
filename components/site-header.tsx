"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone } from "lucide-react"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Departments", href: "/departments" },
  { name: "Doctors", href: "/doctors" },
  { name: "Facilities", href: "/facilities" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
]

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[#001B44]/95 backdrop-blur-md shadow-lg"
          : "bg-[#001B44]"
      )}
    >
      <nav
        className="mx-auto flex max-w-[1400px] items-center justify-between px-8 py-4 text-white"
        aria-label="Global"
      >
        {/* === Left: Logo + Brand === */}
        <Link href="/" className="flex items-center gap-3 flex-shrink-0">
          <img
            src="/logo.png"
            alt="Vednan Medical Logo"
            className="h-10 w-10 object-contain rounded-full bg-white p-1"
          />
          <span className="text-2xl font-bold tracking-wide whitespace-nowrap">
            Vednan Medical
          </span>
        </Link>

        {/* === Center: Desktop Navigation === */}
        <div className="hidden lg:flex items-center gap-x-12 flex-1 justify-center">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium hover:text-[#7ec8ff] transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* === Right: Buttons === */}
        <div className="hidden lg:flex items-center gap-x-5 flex-shrink-0">
          <Button
            variant="outline"
            size="sm"
            className="border-white text-white hover:bg-white hover:text-[#001B44]"
          >
            <Link href="tel:+233240000000" className="flex items-center">
              <Phone className="mr-2 h-4 w-4" />
              Emergency
            </Link>
          </Button>
          <Button
            size="sm"
            className="bg-[#007bff] hover:bg-[#006ae6] text-white"
          >
            <Link href="/contact">Book Appointment</Link>
          </Button>
        </div>

        {/* === Mobile Menu Button === */}
        <button
          type="button"
          className="lg:hidden inline-flex items-center justify-center rounded-md p-2 text-white hover:bg-white/10"
          onClick={() => setMobileMenuOpen(true)}
        >
          <Menu className="h-6 w-6" />
        </button>
      </nav>

      {/* === Mobile Menu === */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-[#001B44] text-white p-6">
          <div className="flex items-center justify-between mb-8">
            <Link href="/" className="flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
              <img
                src="/logo.png"
                alt="Vednan Logo"
                className="h-8 w-8 rounded-full bg-white p-1"
              />
              <span className="text-lg font-semibold">Vednan Medical</span>
            </Link>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-white hover:text-gray-300"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Mobile Links */}
          <div className="space-y-4">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-lg font-medium hover:text-[#7ec8ff]"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Mobile Buttons */}
          <div className="mt-8 space-y-3">
            <Button
              variant="outline"
              className="w-full border-white text-white hover:bg-white hover:text-[#001B44]"
            >
              <Phone className="mr-2 h-4 w-4" /> Emergency Call
            </Button>
            <Button className="w-full bg-[#007bff] hover:bg-[#006ae6] text-white">
              Book Appointment
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}