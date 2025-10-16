import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Kwame Agyeman",
    condition: "Cardiac Surgery Patient",
    image: "elderly african man smiling",
    rating: 5,
    text: "The cardiac team at Vednan Medical saved my life. The doctors were highly skilled, and the nursing staff provided exceptional care throughout my recovery. I am forever grateful.",
  },
  {
    name: "Akosua Mensah",
    condition: "Maternity Patient",
    image: "young african woman with baby",
    rating: 5,
    text: "I had a wonderful experience delivering my baby at Vednan Medical. The maternity ward was comfortable, and the staff made me feel safe and cared for during the entire process.",
  },
  {
    name: "Yaw Boateng",
    condition: "Orthopedic Patient",
    image: "middle aged african man",
    rating: 5,
    text: "After my knee replacement surgery, the rehabilitation team helped me get back on my feet. The facilities are modern, and the doctors truly care about their patients.",
  },
  {
    name: "Ama Owusu",
    condition: "Pediatric Patient Parent",
    image: "african mother smiling",
    rating: 5,
    text: "The pediatric department is amazing! The doctors are patient and gentle with children. My son received excellent care, and the child-friendly environment made all the difference.",
  },
  {
    name: "Kofi Asante",
    condition: "Emergency Patient",
    image: "young african man",
    rating: 5,
    text: "When I had a medical emergency, the response time was incredible. The emergency team was professional and efficient. They stabilized me quickly and provided top-notch care.",
  },
  {
    name: "Efua Adjei",
    condition: "General Checkup",
    image: "senior african woman",
    rating: 5,
    text: "I come here for my regular health checkups. The staff is always friendly, the facility is clean, and the doctors take time to explain everything. Highly recommended!",
  },
]

export default function TestimonialsPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />

      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden mt-16">
        <div className="absolute inset-0 bg-primary/80 z-10" />
        <img
          src="/happy-patients-hospital.jpg"
          alt="Patient Testimonials"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 text-center px-6">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Patient Testimonials</h1>
          <p className="text-xl text-white/90">Real stories from our valued patients</p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">98%</div>
              <div className="text-muted-foreground">Patient Satisfaction</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">4.9/5</div>
              <div className="text-muted-foreground">Average Rating</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">5000+</div>
              <div className="text-muted-foreground">Positive Reviews</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">95%</div>
              <div className="text-muted-foreground">Would Recommend</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">What Our Patients Say</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Read testimonials from patients who have experienced our quality healthcare services
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <Quote className="h-10 w-10 text-primary/20 mb-4" />
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6 leading-relaxed italic">"{testimonial.text}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                      <img
                        src={`/.jpg?height=48&width=48&query=${testimonial.image}`}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.condition}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonial Section */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Video Testimonials</h2>
            <p className="text-lg text-muted-foreground">Hear directly from our patients about their experiences</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[1, 2].map((item) => (
              <div key={item} className="relative rounded-xl overflow-hidden shadow-lg bg-muted">
                <div className="aspect-video relative">
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20">
                    <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center cursor-pointer hover:bg-white transition-colors">
                      <div className="w-0 h-0 border-t-10 border-t-transparent border-l-16 border-l-primary border-b-10 border-b-transparent ml-1" />
                    </div>
                  </div>
                  <img
                    src={`/patient-testimonial-video-.jpg?height=400&width=600&query=patient testimonial video ${item}`}
                    alt={`Video Testimonial ${item}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-primary to-secondary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Experience Quality Healthcare</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of satisfied patients who trust Vednan Medical Hospital for their healthcare needs
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center rounded-md bg-white text-primary px-8 py-3 text-lg font-semibold hover:bg-white/90 transition-colors"
          >
            Book Your Appointment
          </a>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
