"use client"

import { useState } from "react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { X } from "lucide-react"

const galleryImages = [
  { id: 1, title: "Hospital Exterior", query: "modern hospital building exterior view" },
  { id: 2, title: "Reception Area", query: "hospital reception lobby modern design" },
  { id: 3, title: "Patient Room", query: "private hospital patient room comfortable" },
  { id: 4, title: "Operating Theater", query: "modern operating theater surgical suite" },
  { id: 5, title: "ICU Ward", query: "intensive care unit hospital modern" },
  { id: 6, title: "Laboratory", query: "medical laboratory equipment modern" },
  { id: 7, title: "Radiology Department", query: "radiology imaging room mri ct scan" },
  { id: 8, title: "Emergency Department", query: "hospital emergency room modern" },
  { id: 9, title: "Pharmacy", query: "hospital pharmacy modern interior" },
  { id: 10, title: "Cafeteria", query: "hospital cafeteria dining area" },
  { id: 11, title: "Waiting Area", query: "hospital waiting room comfortable seating" },
  { id: 12, title: "Consultation Room", query: "doctor consultation room modern" },
  { id: 13, title: "Maternity Ward", query: "maternity ward hospital modern" },
  { id: 14, title: "Pediatric Ward", query: "pediatric ward colorful child friendly" },
  { id: 15, title: "Physical Therapy", query: "physical therapy rehabilitation room" },
]

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  return (
    <div className="min-h-screen">
      <SiteHeader />

      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden mt-16">
        <div className="absolute inset-0 bg-primary/80 z-10" />
        <img
          src="/hospital-interior-modern.jpg"
          alt="Photo Gallery"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 text-center px-6">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Photo Gallery</h1>
          <p className="text-xl text-white/90">Explore our state-of-the-art facilities</p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Facilities in Pictures</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Take a visual tour of Vednan Medical Hospital's modern infrastructure and patient-friendly environment
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image) => (
              <div
                key={image.id}
                className="aspect-[4/3] rounded-lg overflow-hidden shadow-lg cursor-pointer group"
                onClick={() => setSelectedImage(image.id)}
              >
                <div className="relative w-full h-full">
                  <img
                    src={`/.jpg?height=400&width=600&query=${image.query}`}
                    alt={image.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                    <p className="text-white font-semibold p-4">{image.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="h-8 w-8" />
          </button>
          <div className="max-w-5xl w-full">
            <img
              src={`/.jpg?height=800&width=1200&query=${galleryImages.find((img) => img.id === selectedImage)?.query}`}
              alt={galleryImages.find((img) => img.id === selectedImage)?.title}
              className="w-full h-auto rounded-lg"
            />
            <p className="text-white text-center mt-4 text-xl font-semibold">
              {galleryImages.find((img) => img.id === selectedImage)?.title}
            </p>
          </div>
        </div>
      )}

      {/* Virtual Tour Section */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Virtual Hospital Tour</h2>
            <p className="text-lg text-muted-foreground">Experience a 360° virtual tour of our hospital facilities</p>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-muted">
            <div className="aspect-video relative">
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20">
                <div className="text-center">
                  <div className="w-20 h-20 rounded-full bg-white/90 flex items-center justify-center mx-auto mb-4 cursor-pointer hover:bg-white transition-colors">
                    <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-primary border-b-8 border-b-transparent ml-1" />
                  </div>
                  <p className="text-foreground font-medium text-lg">Start Virtual Tour</p>
                </div>
              </div>
              <img src="/hospital-360-virtual-tour.jpg" alt="Virtual Tour" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
