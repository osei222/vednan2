import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Card, CardContent } from "@/components/ui/card"
import {
  Heart,
  Brain,
  Baby,
  Bone,
  Eye,
  Ear,
  Stethoscope,
  Activity,
  Microscope,
  Pill,
  Syringe,
  Ambulance,
  UserCheck,
  Scan,
  Dna,
  Thermometer,
} from "lucide-react"

const services = [
  {
    icon: Heart,
    title: "Cardiology",
    description:
      "Comprehensive heart care including diagnostics, treatment, and cardiac rehabilitation for all cardiovascular conditions.",
  },
  {
    icon: Brain,
    title: "Neurology",
    description:
      "Expert diagnosis and treatment of neurological disorders including stroke, epilepsy, and neurodegenerative diseases.",
  },
  {
    icon: Baby,
    title: "Pediatrics",
    description:
      "Specialized healthcare for infants, children, and adolescents with a focus on growth, development, and preventive care.",
  },
  {
    icon: Bone,
    title: "Orthopedics",
    description: "Treatment of musculoskeletal conditions including fractures, joint problems, and sports injuries.",
  },
  {
    icon: Eye,
    title: "Ophthalmology",
    description:
      "Complete eye care services including vision testing, cataract surgery, and treatment of eye diseases.",
  },
  {
    icon: Ear,
    title: "ENT (Ear, Nose & Throat)",
    description: "Diagnosis and treatment of conditions affecting the ear, nose, throat, and related structures.",
  },
  {
    icon: Stethoscope,
    title: "General Medicine",
    description:
      "Primary healthcare services for adults including health screenings, chronic disease management, and preventive care.",
  },
  {
    icon: Activity,
    title: "Surgery",
    description:
      "Advanced surgical procedures performed by experienced surgeons using minimally invasive techniques when possible.",
  },
  {
    icon: Microscope,
    title: "Laboratory Services",
    description:
      "State-of-the-art diagnostic testing including blood work, pathology, and specialized laboratory analysis.",
  },
  {
    icon: Scan,
    title: "Radiology & Imaging",
    description: "Advanced imaging services including X-ray, CT scan, MRI, and ultrasound for accurate diagnosis.",
  },
  {
    icon: Pill,
    title: "Pharmacy",
    description: "24/7 pharmacy services providing prescription medications and pharmaceutical consultation.",
  },
  {
    icon: Syringe,
    title: "Vaccination Services",
    description: "Comprehensive immunization programs for children and adults including travel vaccines.",
  },
  {
    icon: Ambulance,
    title: "Emergency Services",
    description: "24/7 emergency care with fully equipped ambulances and experienced emergency medicine specialists.",
  },
  {
    icon: UserCheck,
    title: "Health Checkups",
    description: "Comprehensive health screening packages for early detection and prevention of diseases.",
  },
  {
    icon: Dna,
    title: "Genetic Counseling",
    description: "Expert guidance on genetic conditions, testing, and family planning.",
  },
  {
    icon: Thermometer,
    title: "Infectious Diseases",
    description: "Specialized care for infectious diseases including diagnosis, treatment, and prevention strategies.",
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />

      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden mt-16">
        <div className="absolute inset-0 bg-primary/80 z-10" />
        <img
          src="/medical-services-hospital-equipment.jpg"
          alt="Our Services"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 text-center px-6">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Our Medical Services</h1>
          <p className="text-xl text-white/90">Comprehensive healthcare solutions for all your medical needs</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Complete Healthcare Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We offer a wide range of medical services delivered by experienced professionals using advanced technology
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <service.icon className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-primary to-secondary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Need to Schedule an Appointment?</h2>
          <p className="text-xl mb-8 opacity-90">
            Our team is ready to assist you. Contact us today to book your appointment or learn more about our services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-md bg-white text-primary px-8 py-3 text-lg font-semibold hover:bg-white/90 transition-colors"
            >
              Book Appointment
            </a>
            <a
              href="tel:+233240000000"
              className="inline-flex items-center justify-center rounded-md border-2 border-white px-8 py-3 text-lg font-semibold hover:bg-white/10 transition-colors"
            >
              Call Us Now
            </a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
