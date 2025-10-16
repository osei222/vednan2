import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Phone } from "lucide-react"

const doctors = [
  {
    name: "Dr. Kwame Mensah",
    specialty: "Chief Cardiologist",
    qualifications: "MD, FACC, PhD",
    experience: "20+ years",
    image: "male cardiologist doctor",
    description: "Specialist in interventional cardiology and heart disease management.",
  },
  {
    name: "Dr. Ama Osei",
    specialty: "Head of Pediatrics",
    qualifications: "MD, FAAP",
    experience: "15+ years",
    image: "female pediatrician doctor",
    description: "Expert in child healthcare and developmental pediatrics.",
  },
  {
    name: "Dr. Kofi Asante",
    specialty: "Senior Surgeon",
    qualifications: "MD, FACS",
    experience: "18+ years",
    image: "male surgeon in scrubs",
    description: "Specialized in minimally invasive and laparoscopic surgery.",
  },
  {
    name: "Dr. Akosua Boateng",
    specialty: "Obstetrician & Gynecologist",
    qualifications: "MD, FACOG",
    experience: "12+ years",
    image: "female obgyn doctor",
    description: "Expert in maternal-fetal medicine and high-risk pregnancies.",
  },
  {
    name: "Dr. Yaw Owusu",
    specialty: "Neurologist",
    qualifications: "MD, PhD",
    experience: "16+ years",
    image: "male neurologist doctor",
    description: "Specialist in stroke management and neurodegenerative diseases.",
  },
  {
    name: "Dr. Efua Adjei",
    specialty: "Orthopedic Surgeon",
    qualifications: "MD, FAAOS",
    experience: "14+ years",
    image: "female orthopedic surgeon",
    description: "Expert in joint replacement and sports medicine.",
  },
  {
    name: "Dr. Kwabena Mensah",
    specialty: "Emergency Medicine",
    qualifications: "MD, FACEP",
    experience: "10+ years",
    image: "male emergency doctor",
    description: "Specialist in trauma care and emergency medical services.",
  },
  {
    name: "Dr. Abena Sarpong",
    specialty: "Radiologist",
    qualifications: "MD, FRCR",
    experience: "13+ years",
    image: "female radiologist doctor",
    description: "Expert in diagnostic imaging and interventional radiology.",
  },
  {
    name: "Dr. Samuel Nkrumah",
    specialty: "General Physician",
    qualifications: "MD, MRCP",
    experience: "11+ years",
    image: "male general physician",
    description: "Specialist in internal medicine and chronic disease management.",
  },
]

export default function DoctorsPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />

      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden mt-16">
        <div className="absolute inset-0 bg-primary/80 z-10" />
        <img
          src="/medical-team-doctors-and-nurses.jpg"
          alt="Our Doctors"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 text-center px-6">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Meet Our Medical Experts</h1>
          <p className="text-xl text-white/90">Highly qualified professionals dedicated to your health</p>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Medical Team</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our doctors are board-certified specialists with extensive experience and a commitment to patient care
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {doctors.map((doctor, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className="aspect-[3/4] relative">
                  <img
                    src={`/.jpg?height=400&width=300&query=${doctor.image}`}
                    alt={doctor.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-1">{doctor.name}</h3>
                  <p className="text-primary font-medium mb-2">{doctor.specialty}</p>
                  <p className="text-sm text-muted-foreground mb-2">{doctor.qualifications}</p>
                  <p className="text-sm font-medium text-accent mb-3">{doctor.experience} Experience</p>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{doctor.description}</p>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                      <Mail className="h-4 w-4 mr-1" />
                      Email
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                      <Phone className="h-4 w-4 mr-1" />
                      Call
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-primary to-secondary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Schedule a Consultation</h2>
          <p className="text-xl mb-8 opacity-90">Book an appointment with one of our specialists today</p>
          <Button size="lg" variant="secondary" asChild>
            <a href="/contact">Book Appointment Now</a>
          </Button>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
