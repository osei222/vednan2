import { Card, CardContent } from "@/components/ui/card"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Target, Eye, Award, Users, Heart, TrendingUp, Mail, Linkedin } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />

      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden mt-16">
        <div className="absolute inset-0 bg-primary/80 z-10" />
        <img
          src="/hospital-building-modern-architecture.jpg"
          alt="About Vednan Medical"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 text-center px-6">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">About Vednan Medical Hospital</h1>
          <p className="text-xl text-white/90">Excellence in Healthcare Since 2010</p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center">Our Story</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Vednan Medical Hospital was founded in 2010 with a vision to provide world-class healthcare services to
              the people of Ghana. What started as a small clinic with a handful of dedicated healthcare professionals
              has grown into one of the region's most trusted and comprehensive medical facilities.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Over the years, we have continuously invested in state-of-the-art medical equipment, expanded our
              facilities, and recruited top medical talent from around the world. Our commitment to excellence has
              earned us numerous accreditations and the trust of over 100,000 patients who have walked through our
              doors.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Today, Vednan Medical Hospital stands as a beacon of hope and healing, offering comprehensive medical
              services across multiple specialties, all delivered with compassion, integrity, and the highest standards
              of medical care.
            </p>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-8">
                <div className="flex justify-center mb-4">
                  <Target className="h-16 w-16 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To provide accessible, high-quality healthcare services that improve the health and well-being of our
                  community through compassionate care, medical excellence, and continuous innovation.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-8">
                <div className="flex justify-center mb-4">
                  <Eye className="h-16 w-16 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To be the leading healthcare provider in West Africa, recognized for our commitment to patient care,
                  medical innovation, and our contribution to building healthier communities.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-8">
                <div className="flex justify-center mb-4">
                  <Heart className="h-16 w-16 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Our Values</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Compassion, Excellence, Integrity, Innovation, and Teamwork guide everything we do. We treat every
                  patient with dignity and respect, ensuring the highest quality of care.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Leadership Team</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experienced healthcare leaders dedicated to excellence and innovation in patient care
            </p>
          </div>

          <div className="mb-16">
            <Card className="overflow-hidden">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="aspect-[4/5] relative">
                  <img
                    src="/.jpg?height=600&width=480&query=professional african male ceo in suit hospital executive"
                    alt="Dr. Emmanuel Boateng"
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-8 flex flex-col justify-center">
                  <div className="mb-4">
                    <h3 className="text-3xl font-bold mb-2">Dr. Emmanuel Boateng</h3>
                    <p className="text-xl text-primary font-semibold mb-4">
                      Chief Executive Officer & Medical Director
                    </p>
                  </div>
                  <div className="space-y-4 text-muted-foreground">
                    <p className="leading-relaxed">
                      Dr. Boateng brings over 25 years of healthcare leadership experience to Vednan Medical Hospital.
                      He holds an MD from the University of Ghana Medical School and an MBA in Healthcare Management
                      from Harvard Business School.
                    </p>
                    <p className="leading-relaxed">
                      Under his visionary leadership since 2015, the hospital has expanded its services, achieved
                      international accreditation, and become a leading healthcare institution in West Africa. His
                      commitment to patient-centered care and medical innovation has transformed countless lives.
                    </p>
                    <div className="pt-4">
                      <h4 className="font-semibold text-foreground mb-2">Qualifications:</h4>
                      <ul className="list-disc list-inside space-y-1 text-sm">
                        <li>MD, University of Ghana Medical School</li>
                        <li>MBA Healthcare Management, Harvard Business School</li>
                        <li>Fellow, West African College of Surgeons</li>
                        <li>Board Certified in Internal Medicine</li>
                      </ul>
                    </div>
                    <div className="flex gap-3 pt-4">
                      <Button variant="outline" size="sm" asChild>
                        <Link href="mailto:ceo@vednanmedical.com">
                          <Mail className="mr-2 h-4 w-4" />
                          Contact
                        </Link>
                      </Button>
                      <Button variant="outline" size="sm" asChild>
                        <Link href="#" target="_blank">
                          <Linkedin className="mr-2 h-4 w-4" />
                          LinkedIn
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </div>
            </Card>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Dr. Grace Owusu",
                role: "Chief Medical Officer",
                image: "professional african female doctor executive in white coat",
                bio: "Leading our clinical operations with 20+ years of medical excellence. Specialist in internal medicine and healthcare quality management.",
                qualifications: [
                  "MD, Johns Hopkins University",
                  "FACP, American College of Physicians",
                  "MSc Public Health",
                ],
                email: "g.owusu@vednanmedical.com",
              },
              {
                name: "Mr. Samuel Adjei",
                role: "Chief Operating Officer",
                image: "professional african male hospital administrator in suit",
                bio: "Overseeing hospital operations and strategic initiatives. Expert in healthcare administration and operational efficiency.",
                qualifications: ["MBA, INSEAD", "BSc Healthcare Administration", "Certified Healthcare Executive"],
                email: "s.adjei@vednanmedical.com",
              },
              {
                name: "Mrs. Abena Mensah",
                role: "Director of Nursing Services",
                image: "senior african female nurse in uniform professional",
                bio: "Leading our nursing team with compassion and expertise. Champion of patient safety and nursing excellence.",
                qualifications: ["MSN, Nursing Leadership", "BSN, University of Ghana", "Certified Nurse Executive"],
                email: "a.mensah@vednanmedical.com",
              },
              {
                name: "Dr. Yaw Ofosu",
                role: "Chief of Surgery",
                image: "african male surgeon in scrubs professional",
                bio: "Heading our surgical department with advanced minimally invasive techniques. Pioneer in robotic surgery in Ghana.",
                qualifications: ["MD, Surgery", "FWACS, West African College", "Fellowship, Laparoscopic Surgery"],
                email: "y.ofosu@vednanmedical.com",
              },
              {
                name: "Mrs. Efua Asante",
                role: "Chief Financial Officer",
                image: "professional african female executive in business attire",
                bio: "Managing financial strategy and sustainability. Ensuring accessible healthcare through innovative financial models.",
                qualifications: ["CPA, Chartered Accountant", "MBA Finance", "BSc Accounting"],
                email: "e.asante@vednanmedical.com",
              },
              {
                name: "Dr. Kwabena Darko",
                role: "Director of Research & Innovation",
                image: "african male doctor researcher in lab coat",
                bio: "Driving medical research and technological innovation. Leading clinical trials and evidence-based medicine initiatives.",
                qualifications: ["PhD Medical Research", "MD, Internal Medicine", "MSc Clinical Trials"],
                email: "k.darko@vednanmedical.com",
              },
            ].map((leader, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className="aspect-[3/4] relative">
                  <img
                    src={`/.jpg?height=400&width=300&query=${leader.image}`}
                    alt={leader.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-1">{leader.name}</h3>
                  <p className="text-primary font-semibold mb-3 text-sm">{leader.role}</p>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{leader.bio}</p>
                  <div className="mb-4">
                    <h4 className="text-xs font-semibold mb-2 text-foreground">Qualifications:</h4>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      {leader.qualifications.map((qual, i) => (
                        <li key={i}>• {qual}</li>
                      ))}
                    </ul>
                  </div>
                  <Button variant="outline" size="sm" className="w-full bg-transparent" asChild>
                    <Link href={`mailto:${leader.email}`}>
                      <Mail className="mr-2 h-3 w-3" />
                      Contact
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Achievements</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Recognition of our commitment to healthcare excellence
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { year: "2023", title: "Best Hospital in Ghana Award", org: "Ghana Health Service" },
              { year: "2022", title: "Excellence in Patient Care", org: "West African Medical Association" },
              { year: "2021", title: "ISO 9001:2015 Certification", org: "International Standards Organization" },
              { year: "2020", title: "Innovation in Healthcare", org: "African Healthcare Excellence Awards" },
              { year: "2019", title: "Best Emergency Services", org: "National Healthcare Awards" },
              { year: "2018", title: "Community Health Champion", org: "Ministry of Health" },
            ].map((achievement, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Award className="h-10 w-10 text-primary flex-shrink-0" />
                    <div>
                      <div className="text-sm font-semibold text-primary mb-1">{achievement.year}</div>
                      <h3 className="font-semibold mb-1">{achievement.title}</h3>
                      <p className="text-sm text-muted-foreground">{achievement.org}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Why Choose Vednan Medical Hospital</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Users, title: "Expert Medical Team", description: "50+ highly qualified specialists" },
              { icon: Award, title: "Accredited Facility", description: "International quality standards" },
              { icon: Heart, title: "Patient-Centered Care", description: "Compassionate and personalized" },
              { icon: TrendingUp, title: "Advanced Technology", description: "State-of-the-art equipment" },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <item.icon className="h-12 w-12 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
