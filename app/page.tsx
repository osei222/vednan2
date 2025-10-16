import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import {
  Heart,
  Stethoscope,
  Activity,
  Users,
  Clock,
  ArrowRight,
  Phone,
  Shield,
  Microscope,
  Ambulance,
  Baby,
  Brain,
} from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />

      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <img
          src="/modern-hospital-exterior.png"
          alt="Vednan Medical Hospital"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#001F3F]/90 to-blue-600/80 z-10" />
        <div className="relative z-20 text-center px-6 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Providing Quality Healthcare You Can Trust
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8">
            Compassionate care, advanced technology, and medical excellence for you and your family
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contact">
                Book Appointment
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 text-white border-white hover:bg-white hover:text-primary"
              asChild
            >
              <Link href="/services">Our Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Emergency Banner */}
      <section className="bg-red-600 text-white py-4">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Ambulance className="h-6 w-6" />
            <span className="font-semibold">24/7 Emergency Services Available</span>
          </div>
          <Button variant="secondary" size="sm" asChild>
            <Link href="tel:+233240000000">
              <Phone className="mr-2 h-4 w-4" />
              Call Now: +233 24 000 0000
            </Link>
          </Button>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Welcome to Vednan Medical Hospital</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                For over a decade, Vednan Medical Hospital has been at the forefront of healthcare excellence in Ghana.
                We combine cutting-edge medical technology with compassionate care to provide comprehensive health
                services to our community.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Our team of highly qualified medical professionals is dedicated to your well-being, offering
                personalized treatment plans and round-the-clock emergency care.
              </p>
              <div className="grid grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <div className="flex justify-center mb-2">
                    <Shield className="h-12 w-12 text-primary" />
                  </div>
                  <h3 className="font-semibold text-sm">Modern Facilities</h3>
                </div>
                <div className="text-center">
                  <div className="flex justify-center mb-2">
                    <Users className="h-12 w-12 text-primary" />
                  </div>
                  <h3 className="font-semibold text-sm">Expert Staff</h3>
                </div>
                <div className="text-center">
                  <div className="flex justify-center mb-2">
                    <Clock className="h-12 w-12 text-primary" />
                  </div>
                  <h3 className="font-semibold text-sm">24/7 Emergency</h3>
                </div>
              </div>
              <Button asChild>
                <Link href="/about">
                  Learn More About Us
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/doctors-and-nurses-medical-team.jpg"
                alt="Medical Team"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Highlights */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Medical Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive healthcare services delivered with expertise and compassion
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Heart, title: "Cardiology", description: "Advanced heart care and cardiovascular treatments" },
              { icon: Brain, title: "Neurology", description: "Expert neurological diagnosis and treatment" },
              { icon: Baby, title: "Pediatrics", description: "Specialized care for infants, children, and adolescents" },
              { icon: Stethoscope, title: "General Medicine", description: "Comprehensive primary healthcare services" },
              { icon: Activity, title: "Surgery", description: "State-of-the-art surgical procedures and care" },
              { icon: Microscope, title: "Laboratory", description: "Advanced diagnostic testing and analysis" },
            ].map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <service.icon className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <Link href="/services" className="text-primary font-medium hover:underline inline-flex items-center">
                    Learn More
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Doctors Preview (fixed images) */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Meet Our Medical Experts</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our team of highly qualified and experienced healthcare professionals
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Dr. Kwame Mensah", specialty: "Chief Cardiologist", image: "/public/kwame.jpg" },
              { name: "Dr. Ama Osei", specialty: "Head of Pediatrics", image: "/public/ama.jpg" },
              { name: "Dr. Kofi Asante", specialty: "Senior Surgeon", image: "/public/kofi.jpg" },
            ].map((doctor, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className="aspect-[3/4] relative">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-semibold mb-1">{doctor.name}</h3>
                  <p className="text-muted-foreground">{doctor.specialty}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}