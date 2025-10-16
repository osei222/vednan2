"use client"

import Link from "next/link"
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail, Clock, Youtube } from "lucide-react"
import { motion } from "framer-motion"

export function SiteFooter() {
  return (
    <footer className="bg-[#0a1a44] text-white">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          {/* About Section */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold mb-4">Vednan Medical</h3>
            <p className="text-sm text-white/80 mb-4">
              Providing quality healthcare services with compassion, excellence, and innovation since 2010.
            </p>
            <div className="flex gap-4">
              <Link href="https://facebook.com/vednanmedical" target="_blank" className="hover:text-[#6eb4ff]">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="https://twitter.com/vednanmedical" target="_blank" className="hover:text-[#6eb4ff]">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="https://instagram.com/vednanmedical" target="_blank" className="hover:text-[#6eb4ff]">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="https://linkedin.com/company/vednanmedical" target="_blank" className="hover:text-[#6eb4ff]">
                <Linkedin className="h-5 w-5" />
              </Link>
              <Link href="https://youtube.com/@vednanmedical" target="_blank" className="hover:text-[#6eb4ff]">
                <Youtube className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-[#6eb4ff]">About Us</Link></li>
              <li><Link href="/services" className="hover:text-[#6eb4ff]">Our Services</Link></li>
              <li><Link href="/departments" className="hover:text-[#6eb4ff]">Departments</Link></li>
              <li><Link href="/doctors" className="hover:text-[#6eb4ff]">Our Doctors</Link></li>
              <li><Link href="/facilities" className="hover:text-[#6eb4ff]">Facilities</Link></li>
              <li><Link href="/outreach" className="hover:text-[#6eb4ff]">Community Outreach</Link></li>
            </ul>
          </div>

          {/* Patient Resources */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Patient Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/contact" className="hover:text-[#6eb4ff]">Book Appointment</Link></li>
              <li><Link href="/contact" className="hover:text-[#6eb4ff]">Emergency Services</Link></li>
              <li><Link href="/testimonials" className="hover:text-[#6eb4ff]">Patient Reviews</Link></li>
              <li><Link href="/gallery" className="hover:text-[#6eb4ff]">Photo Gallery</Link></li>
              <li><Link href="#insurance" className="hover:text-[#6eb4ff]">Insurance Partners</Link></li>
              <li><Link href="#careers" className="hover:text-[#6eb4ff]">Careers</Link></li>
              <li><Link href="#privacy" className="hover:text-[#6eb4ff]">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2"><MapPin className="h-5 w-5" /><span>123 Medical Avenue, Accra, Ghana</span></li>
              <li className="flex items-center gap-2"><Phone className="h-5 w-5" /><span>+233 24 000 0000</span></li>
              <li className="flex items-center gap-2"><Phone className="h-5 w-5" /><span className="font-semibold">Emergency: +233 24 111 1111</span></li>
              <li className="flex items-center gap-2"><Mail className="h-5 w-5" /><span>info@vednanmedical.com</span></li>
              <li className="flex items-start gap-2"><Clock className="h-5 w-5" /><span>24/7 Emergency Services Available</span></li>
            </ul>
          </div>
        </div>

        {/* 🔹 Insurance Partners Section (Animated) */}
        <div className="mt-12 border-t border-white/20 pt-8" id="insurance">
          <h4 className="text-lg font-semibold mb-6 text-center">Our Insurance Partners</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center">
            {[
              { name: "NHIS", img: "/Nhis.png" },
              { name: "Liberty Health", img: "/liberty-medical-150x150.png" },
              { name: "Cosmopolitan", img: "/cosmopolitan-health-insurance-logo.png" },
              { name: "Apex Health", img: "/apex.png" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-md p-4 w-full max-w-[180px] h-24 flex items-center justify-center hover:shadow-xl transition-shadow"
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="max-h-16 w-auto object-contain hover:scale-105 transition-transform duration-300"
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/80">
            <p>&copy; {new Date().getFullYear()} Vednan Medical Hospital. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="#terms" className="hover:text-[#6eb4ff]">Terms of Service</Link>
              <Link href="#privacy" className="hover:text-[#6eb4ff]">Privacy Policy</Link>
              <Link href="#sitemap" className="hover:text-[#6eb4ff]">Sitemap</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}