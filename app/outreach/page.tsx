import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, Users, Stethoscope, GraduationCap, HandHeart, Calendar, ArrowRight } from "lucide-react"

const programs = [
  {
    icon: Heart,
    title: "Free Health Screening Camps",
    description:
      "Regular community health camps offering free blood pressure, diabetes, and general health screenings to underserved communities.",
    frequency: "Monthly",
    impact: "5,000+ people screened annually",
  },
  {
    icon: GraduationCap,
    title: "Health Education Seminars",
    description:
      "Educational programs on disease prevention, nutrition, maternal health, and healthy lifestyle choices for schools and communities.",
    frequency: "Bi-weekly",
    impact: "50+ seminars conducted yearly",
  },
  {
    icon: Stethoscope,
    title: "Mobile Medical Clinics",
    description:
      "Bringing healthcare to remote areas with our mobile clinics, providing consultations, medications, and basic treatments.",
    frequency: "Weekly",
    impact: "3,000+ patients treated annually",
  },
  {
    icon: Users,
    title: "School Health Programs",
    description:
      "Partnering with schools to provide health education, vaccinations, and regular health checkups for students.",
    frequency: "Ongoing",
    impact: "20+ schools, 10,000+ students",
  },
  {
    icon: HandHeart,
    title: "Maternal & Child Health Initiative",
    description:
      "Free antenatal care, delivery services, and postnatal support for expectant mothers from low-income families.",
    frequency: "Continuous",
    impact: "500+ mothers supported yearly",
  },
  {
    icon: Calendar,
    title: "World Health Day Events",
    description:
      "Special awareness campaigns and free medical services during World Health Day, World Diabetes Day, and other health observances.",
    frequency: "Annual",
    impact: "10,000+ community members reached",
  },
]

const upcomingEvents = [
  {
    date: "March 15, 2025",
    title: "Free Diabetes Screening Camp",
    location: "Accra Community Center",
    description: "Free blood sugar testing, HbA1c screening, and diabetes counseling",
  },
  {
    date: "March 22, 2025",
    title: "Women's Health Awareness Seminar",
    location: "Vednan Medical Hospital Auditorium",
    description: "Educational session on breast cancer awareness and reproductive health",
  },
  {
    date: "April 5, 2025",
    title: "Mobile Clinic - Rural Outreach",
    location: "Koforidua District",
    description: "General health consultations and free medications for rural communities",
  },
]

export default function OutreachPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />

      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden mt-16">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-secondary/80 z-10" />
        <img
          src="/community-health-outreach-medical-camp.jpg"
          alt="Community Outreach"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 text-center px-6 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">Community Outreach</h1>
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
            Committed to improving community health through education, prevention, and accessible healthcare services
          </p>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Our Commitment to the Community</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            At Vednan Medical Hospital, we believe healthcare is a fundamental right. Our community outreach programs
            are designed to bridge the gap between quality healthcare and underserved populations. Through education,
            prevention, and direct medical services, we're making a lasting impact on community health.
          </p>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">15,000+</div>
              <div className="text-muted-foreground">People Reached Annually</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">Community Events</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">25+</div>
              <div className="text-muted-foreground">Partner Organizations</div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Outreach Programs</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive community health initiatives making healthcare accessible to all
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <program.icon className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">{program.title}</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">{program.description}</p>
                  <div className="space-y-2 pt-4 border-t">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Frequency:</span>
                      <span className="font-medium">{program.frequency}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Impact:</span>
                      <span className="font-medium text-primary">{program.impact}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Upcoming Events</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join us at our upcoming community health events and programs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {upcomingEvents.map((event, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium mb-4">
                    {event.date}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{event.title}</h3>
                  <div className="flex items-start gap-2 text-sm text-muted-foreground mb-3">
                    <Calendar className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    <span>{event.location}</span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{event.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" asChild>
              <Link href="/contact">
                Register for Events
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">See Our Impact</h2>
            <p className="text-lg text-muted-foreground">
              Watch highlights from our recent community outreach programs
            </p>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-muted">
            <div className="aspect-video relative">
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20 z-10">
                <div className="text-center">
                  <div className="w-20 h-20 rounded-full bg-white/90 flex items-center justify-center mx-auto mb-4 cursor-pointer hover:bg-white transition-colors">
                    <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-primary border-b-8 border-b-transparent ml-1" />
                  </div>
                  <p className="text-foreground font-medium">Watch Our Community Impact Video</p>
                </div>
              </div>
              <img
                src="/community-outreach-video-thumbnail.jpg"
                alt="Outreach Video"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Get Involved CTA */}
      <section className="py-20 px-6 bg-gradient-to-br from-primary to-secondary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Get Involved</h2>
          <p className="text-xl mb-8 opacity-90 leading-relaxed">
            Join us in making a difference in our community. Whether you want to volunteer, partner with us, or
            participate in our programs, we'd love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contact">
                Contact Us
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 border-white hover:bg-white hover:text-primary"
              asChild
            >
              <Link href="/about">Learn More About Us</Link>
            </Button>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
