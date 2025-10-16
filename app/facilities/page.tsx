import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Card, CardContent } from "@/components/ui/card"
import {
  Building2,
  Bed,
  Microscope,
  Scan,
  Ambulance,
  Utensils,
  Wifi,
  ParkingCircle,
  Shield,
  Zap,
  Wind,
  Droplets,
  Users,
  Baby,
  Heart,
  Activity,
  Camera,
  Lock,
  UserCheck,
  AlertCircle,
} from "lucide-react"

const facilities = [
  {
    icon: Building2,
    title: "Modern Infrastructure",
    description: "State-of-the-art hospital building with spacious, well-ventilated rooms and advanced safety systems.",
  },
  {
    icon: Bed,
    title: "Patient Rooms",
    description:
      "100+ comfortable patient rooms including private suites, semi-private, and general wards with modern amenities.",
  },
  {
    icon: Microscope,
    title: "Advanced Laboratory",
    description: "Fully equipped laboratory with latest diagnostic equipment for accurate and quick test results.",
  },
  {
    icon: Scan,
    title: "Imaging Center",
    description: "Complete radiology department with MRI, CT scan, X-ray, ultrasound, and mammography facilities.",
  },
  {
    icon: Ambulance,
    title: "Emergency Fleet",
    description: "Modern ambulances equipped with life-saving equipment and staffed by trained paramedics.",
  },
  {
    icon: Utensils,
    title: "Cafeteria & Dining",
    description: "Nutritious meal services with special dietary options for patients and visitors.",
  },
  {
    icon: Wifi,
    title: "Free WiFi",
    description: "Complimentary high-speed internet access throughout the hospital premises.",
  },
  {
    icon: ParkingCircle,
    title: "Ample Parking",
    description: "Spacious parking facility with dedicated spaces for emergency vehicles and disabled persons.",
  },
  {
    icon: Shield,
    title: "24/7 Security",
    description: "Round-the-clock security personnel and CCTV surveillance for patient and visitor safety.",
  },
  {
    icon: Zap,
    title: "Backup Power",
    description: "Uninterrupted power supply with generators ensuring continuous medical services.",
  },
  {
    icon: Wind,
    title: "Climate Control",
    description: "Central air conditioning system maintaining optimal temperature throughout the facility.",
  },
  {
    icon: Droplets,
    title: "Water Treatment",
    description: "Advanced water purification system ensuring clean and safe water supply.",
  },
]

const wards = [
  {
    icon: Users,
    title: "General Ward",
    capacity: "50 beds",
    description: "Spacious general ward with modern amenities, 24/7 nursing care, and comfortable patient beds.",
    features: ["Air-conditioned", "Attached bathrooms", "Visitor seating", "Call bell system"],
  },
  {
    icon: Heart,
    title: "ICU (Intensive Care Unit)",
    capacity: "20 beds",
    description: "Advanced critical care unit with state-of-the-art monitoring equipment and specialized staff.",
    features: ["Ventilator support", "Cardiac monitoring", "1:1 nursing ratio", "Isolation rooms"],
  },
  {
    icon: Activity,
    title: "CCU (Cardiac Care Unit)",
    capacity: "15 beds",
    description:
      "Specialized cardiac care with continuous heart monitoring and emergency cardiac intervention capabilities.",
    features: ["ECG monitoring", "Defibrillators", "Cardiac specialists", "Emergency response"],
  },
  {
    icon: Baby,
    title: "NICU (Neonatal ICU)",
    capacity: "12 beds",
    description: "Specialized care for newborns with advanced life support systems and pediatric specialists.",
    features: ["Incubators", "Phototherapy", "Ventilators", "24/7 pediatrician"],
  },
  {
    icon: Users,
    title: "Maternity Ward",
    capacity: "30 beds",
    description: "Comfortable maternity ward with labor rooms, delivery suites, and postnatal care facilities.",
    features: ["Private rooms", "Labor suites", "Lactation support", "Newborn care"],
  },
  {
    icon: Bed,
    title: "Private Suites",
    capacity: "25 rooms",
    description: "Luxury private rooms with attached bathrooms, TV, WiFi, and attendant accommodation.",
    features: ["En-suite bathroom", "LED TV", "Sofa bed", "Mini refrigerator"],
  },
]

const securityFeatures = [
  {
    icon: Camera,
    title: "CCTV Surveillance",
    description:
      "100+ HD cameras covering all corridors, entrances, parking areas, and critical zones with 24/7 monitoring.",
  },
  {
    icon: UserCheck,
    title: "Trained Security Personnel",
    description:
      "Professional security team of 25+ trained guards working in shifts to ensure round-the-clock protection.",
  },
  {
    icon: Lock,
    title: "Access Control System",
    description:
      "Electronic access control for restricted areas including ICU, NICU, pharmacy, and operation theaters.",
  },
  {
    icon: AlertCircle,
    title: "Emergency Response",
    description: "Dedicated emergency response team with direct communication to local police and fire services.",
  },
  {
    icon: Shield,
    title: "Visitor Management",
    description: "Digital visitor registration system with ID verification and visitor badges for enhanced security.",
  },
  {
    icon: Activity,
    title: "Fire Safety Systems",
    description:
      "Advanced fire detection, alarm systems, sprinklers, and regular fire safety drills for staff and patients.",
  },
]

export default function FacilitiesPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />

      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden mt-16">
        <div className="absolute inset-0 bg-primary/80 z-10" />
        <img
          src="/modern-hospital-facilities-interior.jpg"
          alt="Our Facilities"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 text-center px-6">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">World-Class Facilities</h1>
          <p className="text-xl text-white/90">Modern infrastructure for superior patient care</p>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Hospital Facilities</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We maintain state-of-the-art facilities to ensure the highest quality of patient care and comfort
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities.map((facility, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <facility.icon className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">{facility.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{facility.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Comprehensive Wards Section */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Wards & Patient Care Units</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Specialized wards equipped with modern facilities to provide comprehensive care for all patient needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {wards.map((ward, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <ward.icon className="h-12 w-12 text-primary" />
                    <span className="text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                      {ward.capacity}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{ward.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">{ward.description}</p>
                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-foreground">Key Features:</p>
                    <ul className="space-y-1">
                      {ward.features.map((feature, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-center">
                          <span className="w-1.5 h-1.5 rounded-full bg-secondary mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Security & Safety Operations Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Security & Safety Operations</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Your safety is our priority. We maintain comprehensive security measures to protect patients, visitors,
              and staff
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {securityFeatures.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow border-l-4 border-l-primary">
                <CardContent className="p-6">
                  <feature.icon className="h-10 w-10 text-primary mb-4" />
                  <h3 className="text-lg font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Security Stats */}
          <div className="grid md:grid-cols-4 gap-6 bg-primary/5 rounded-2xl p-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">100+</div>
              <div className="text-sm text-muted-foreground">CCTV Cameras</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">25+</div>
              <div className="text-sm text-muted-foreground">Security Personnel</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">Monitoring</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">100%</div>
              <div className="text-sm text-muted-foreground">Coverage</div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Gallery Section */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Facility Highlights</h2>
            <p className="text-lg text-muted-foreground">Take a visual tour of our modern medical facilities</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "hospital reception lobby modern",
              "patient room private hospital",
              "operating theater surgical suite",
              "laboratory medical equipment",
              "radiology imaging room",
              "hospital cafeteria dining area",
            ].map((query, index) => (
              <div key={index} className="aspect-[4/3] rounded-lg overflow-hidden shadow-lg">
                <img
                  src={`/.jpg?height=400&width=600&query=${query}`}
                  alt={`Facility ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Advanced Medical Technology</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Vednan Medical Hospital is equipped with the latest medical technology to provide accurate diagnoses and
                effective treatments. Our investment in cutting-edge equipment ensures that our patients receive
                world-class healthcare.
              </p>
              <ul className="space-y-4">
                {[
                  "Digital X-Ray and Fluoroscopy Systems",
                  "1.5 Tesla MRI Scanner",
                  "64-Slice CT Scanner",
                  "High-Resolution Ultrasound Machines",
                  "Automated Laboratory Analyzers",
                  "Electronic Medical Records System",
                ].map((tech, index) => (
                  <li key={index} className="flex items-center text-muted-foreground">
                    <span className="w-2 h-2 rounded-full bg-primary mr-3" />
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/medical-technology-equipment-hospital.jpg"
                alt="Medical Technology"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
