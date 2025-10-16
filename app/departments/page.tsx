import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Card, CardContent } from "@/components/ui/card"

const departments = [
  {
    id: "internal-medicine",
    title: "Internal Medicine",
    description:
      "Our Internal Medicine department provides comprehensive care for adult patients with a wide range of medical conditions. Our internists are skilled in managing complex, chronic illnesses and coordinating care across multiple specialties.",
    services: [
      "Diabetes Management",
      "Hypertension Care",
      "Respiratory Diseases",
      "Gastrointestinal Disorders",
      "Preventive Medicine",
    ],
  },
  {
    id: "surgery",
    title: "Surgery Department",
    description:
      "Our surgical team performs a wide range of procedures using the latest minimally invasive techniques. We specialize in general surgery, laparoscopic procedures, and emergency surgical interventions.",
    services: ["General Surgery", "Laparoscopic Surgery", "Emergency Surgery", "Hernia Repair", "Appendectomy"],
  },
  {
    id: "pediatrics",
    title: "Pediatrics",
    description:
      "The Pediatrics department is dedicated to the health and well-being of children from birth through adolescence. Our pediatricians provide comprehensive care in a child-friendly environment.",
    services: [
      "Well-Child Visits",
      "Immunizations",
      "Growth Monitoring",
      "Childhood Illness Treatment",
      "Developmental Assessments",
    ],
  },
  {
    id: "obstetrics-gynecology",
    title: "Obstetrics & Gynecology",
    description:
      "Our OB/GYN department provides comprehensive women's healthcare including prenatal care, delivery services, and gynecological treatments. We support women through all stages of life.",
    services: ["Prenatal Care", "Labor & Delivery", "Cesarean Sections", "Gynecological Exams", "Family Planning"],
  },
  {
    id: "cardiology",
    title: "Cardiology",
    description:
      "The Cardiology department offers advanced diagnosis and treatment of heart conditions. Our cardiologists use state-of-the-art technology to provide the best cardiac care.",
    services: [
      "ECG & Echocardiography",
      "Cardiac Stress Testing",
      "Heart Disease Management",
      "Hypertension Treatment",
      "Cardiac Rehabilitation",
    ],
  },
  {
    id: "orthopedics",
    title: "Orthopedics",
    description:
      "Our Orthopedic department specializes in the diagnosis and treatment of musculoskeletal conditions, including bones, joints, ligaments, tendons, and muscles.",
    services: ["Fracture Care", "Joint Replacement", "Sports Medicine", "Arthritis Treatment", "Physical Therapy"],
  },
  {
    id: "radiology",
    title: "Radiology & Imaging",
    description:
      "Our Radiology department is equipped with advanced imaging technology to provide accurate diagnostic services. Our radiologists work closely with other specialists to ensure precise diagnoses.",
    services: ["X-Ray", "CT Scan", "MRI", "Ultrasound", "Mammography"],
  },
  {
    id: "laboratory",
    title: "Laboratory Services",
    description:
      "Our state-of-the-art laboratory provides comprehensive diagnostic testing services. We maintain the highest standards of accuracy and quick turnaround times.",
    services: ["Blood Tests", "Urinalysis", "Microbiology", "Pathology", "Clinical Chemistry"],
  },
  {
    id: "pharmacy",
    title: "Pharmacy",
    description:
      "Our 24/7 pharmacy ensures patients have access to medications whenever needed. Our pharmacists provide medication counseling and work with physicians to optimize drug therapy.",
    services: [
      "Prescription Dispensing",
      "Medication Counseling",
      "Drug Information",
      "Pharmaceutical Care",
      "Emergency Medications",
    ],
  },
  {
    id: "emergency",
    title: "Emergency Department",
    description:
      "Our Emergency Department operates 24/7 to provide immediate care for urgent and life-threatening conditions. We have a dedicated team of emergency medicine specialists and support staff.",
    services: [
      "Trauma Care",
      "Cardiac Emergencies",
      "Stroke Management",
      "Acute Illness Treatment",
      "Ambulance Services",
    ],
  },
]

export default function DepartmentsPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />

      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden mt-16">
        <div className="absolute inset-0 bg-primary/80 z-10" />
        <img
          src="/hospital-departments-medical-wings.jpg"
          alt="Our Departments"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 text-center px-6">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Our Departments</h1>
          <p className="text-xl text-white/90">Specialized medical units for comprehensive healthcare</p>
        </div>
      </section>

      {/* Departments Overview */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Specialized Medical Departments</h2>
            <p className="text-lg text-muted-foreground">
              Each department is staffed with experienced specialists and equipped with modern facilities
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {departments.map((dept) => (
              <AccordionItem key={dept.id} value={dept.id} className="border rounded-lg px-6">
                <AccordionTrigger className="text-xl font-semibold hover:text-primary">{dept.title}</AccordionTrigger>
                <AccordionContent className="pt-4">
                  <p className="text-muted-foreground mb-4 leading-relaxed">{dept.description}</p>
                  <div>
                    <h4 className="font-semibold mb-2">Services Offered:</h4>
                    <ul className="grid md:grid-cols-2 gap-2">
                      {dept.services.map((service, index) => (
                        <li key={index} className="flex items-center text-sm text-muted-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mr-2" />
                          {service}
                        </li>
                      ))}
                    </ul>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Department Stats */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <Card>
              <CardContent className="p-6">
                <div className="text-4xl font-bold text-primary mb-2">10+</div>
                <div className="text-muted-foreground">Specialized Departments</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="text-4xl font-bold text-primary mb-2">50+</div>
                <div className="text-muted-foreground">Medical Specialists</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="text-4xl font-bold text-primary mb-2">24/7</div>
                <div className="text-muted-foreground">Emergency Services</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="text-4xl font-bold text-primary mb-2">100%</div>
                <div className="text-muted-foreground">Patient Satisfaction</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
