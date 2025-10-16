import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Calendar, Clock, User, Share2, Facebook, Twitter, Linkedin, ArrowLeft } from "lucide-react"

export default function BlogPostPage({ params }: { params: { id: string } }) {
  // In a real app, you'd fetch the blog post data based on the ID
  const post = {
    id: params.id,
    title: "Understanding Hypertension: Prevention and Management in Ghana",
    category: "Disease Prevention",
    author: "Dr. Emmanuel Vednan",
    authorTitle: "CEO & Medical Director",
    date: "March 15, 2025",
    readTime: "8 min read",
    image: "/doctor-checking-blood-pressure.png",
    content: `
      <h2>What is Hypertension?</h2>
      <p>Hypertension, commonly known as high blood pressure, is a condition where the force of blood against artery walls is consistently too high. In Ghana, hypertension affects approximately 28% of adults, making it one of the most common chronic conditions in the country.</p>

      <h2>Understanding Blood Pressure Readings</h2>
      <p>Blood pressure is measured in millimeters of mercury (mmHg) and recorded as two numbers:</p>
      <ul>
        <li><strong>Systolic pressure</strong> (top number): Pressure when your heart beats</li>
        <li><strong>Diastolic pressure</strong> (bottom number): Pressure when your heart rests between beats</li>
      </ul>
      <p>Normal blood pressure is below 120/80 mmHg. Hypertension is diagnosed when readings consistently exceed 140/90 mmHg.</p>

      <h2>Risk Factors Common in Ghana</h2>
      <p>Several factors contribute to the high prevalence of hypertension in Ghana:</p>
      <ul>
        <li>High salt intake in traditional diets</li>
        <li>Increasing obesity rates</li>
        <li>Sedentary lifestyles</li>
        <li>Stress and mental health challenges</li>
        <li>Family history and genetics</li>
        <li>Excessive alcohol consumption</li>
      </ul>

      <h2>Prevention Strategies</h2>
      <p>Preventing hypertension requires lifestyle modifications:</p>
      <ol>
        <li><strong>Reduce Salt Intake:</strong> Limit processed foods and reduce salt in cooking</li>
        <li><strong>Maintain Healthy Weight:</strong> Aim for a BMI between 18.5 and 24.9</li>
        <li><strong>Exercise Regularly:</strong> At least 30 minutes of moderate activity daily</li>
        <li><strong>Eat More Fruits and Vegetables:</strong> Include local produce like garden eggs, okra, and kontomire</li>
        <li><strong>Limit Alcohol:</strong> No more than 2 drinks per day for men, 1 for women</li>
        <li><strong>Manage Stress:</strong> Practice relaxation techniques and adequate sleep</li>
      </ol>

      <h2>Management and Treatment</h2>
      <p>If diagnosed with hypertension, proper management is crucial:</p>
      <ul>
        <li>Take prescribed medications consistently</li>
        <li>Monitor blood pressure regularly at home</li>
        <li>Attend all follow-up appointments</li>
        <li>Continue lifestyle modifications</li>
        <li>Report any side effects to your doctor</li>
      </ul>

      <h2>When to Seek Emergency Care</h2>
      <p>Seek immediate medical attention if you experience:</p>
      <ul>
        <li>Severe headache</li>
        <li>Chest pain</li>
        <li>Difficulty breathing</li>
        <li>Vision problems</li>
        <li>Blood pressure reading above 180/120 mmHg</li>
      </ul>

      <h2>Conclusion</h2>
      <p>Hypertension is a manageable condition with proper care and lifestyle changes. At Vednan Medical Hospital, we offer comprehensive hypertension screening, management, and patient education. Don't wait until symptoms appear – get your blood pressure checked today.</p>
    `,
  }

  const relatedPosts = [
    {
      id: 4,
      title: "Diabetes Management: Diet and Lifestyle Changes That Work",
      category: "Health Tips",
      image: "/healthy-diet-diabetes.jpg",
    },
    {
      id: 6,
      title: "Heart Health: Simple Exercises for a Stronger Heart",
      category: "Health Tips",
      image: "/exercise-heart-health.jpg",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Back Button */}
      <div className="bg-muted/30 py-4">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Button variant="ghost" asChild>
            <Link href="/blog">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Blog
            </Link>
          </Button>
        </div>
      </div>

      {/* Article Header */}
      <article className="py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Badge className="mb-4">{post.category}</Badge>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-6">{post.title}</h1>

          {/* Author Info */}
          <div className="flex items-center gap-6 mb-8">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="font-medium text-foreground">{post.author}</p>
                <p className="text-sm text-muted-foreground">{post.authorTitle}</p>
              </div>
            </div>
            <Separator orientation="vertical" className="h-12" />
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{post.readTime}</span>
              </div>
            </div>
          </div>

          {/* Featured Image */}
          <div className="relative h-96 rounded-lg overflow-hidden mb-8">
            <img
              src={post.image || "/placeholder.svg"}
              alt={post.title}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          {/* Share Buttons */}
          <div className="flex items-center gap-4 mb-8 pb-8 border-b">
            <span className="text-sm font-medium text-muted-foreground">Share this article:</span>
            <Button size="sm" variant="outline">
              <Facebook className="h-4 w-4 mr-2" />
              Facebook
            </Button>
            <Button size="sm" variant="outline">
              <Twitter className="h-4 w-4 mr-2" />
              Twitter
            </Button>
            <Button size="sm" variant="outline">
              <Linkedin className="h-4 w-4 mr-2" />
              LinkedIn
            </Button>
            <Button size="sm" variant="outline">
              <Share2 className="h-4 w-4" />
            </Button>
          </div>

          {/* Article Content */}
          <div
            className="prose prose-lg max-w-none prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-foreground prose-ul:text-muted-foreground prose-ol:text-muted-foreground"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Call to Action */}
          <Card className="mt-12 bg-primary/5 border-primary/20">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Need a Blood Pressure Check?</h3>
              <p className="text-muted-foreground mb-6">
                Visit Vednan Medical Hospital for comprehensive hypertension screening and management
              </p>
              <Button size="lg" asChild>
                <Link href="/contact">Book an Appointment</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </article>

      {/* Related Articles */}
      <section className="py-16 bg-muted/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8">Related Articles</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {relatedPosts.map((relatedPost) => (
              <Card key={relatedPost.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48">
                  <img
                    src={relatedPost.image || "/placeholder.svg"}
                    alt={relatedPost.title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <Badge className="mb-2">{relatedPost.category}</Badge>
                  <h3 className="text-xl font-semibold mb-4">{relatedPost.title}</h3>
                  <Button variant="ghost" asChild>
                    <Link href={`/blog/${relatedPost.id}`}>
                      Read Article
                      <ArrowLeft className="ml-2 h-4 w-4 rotate-180" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
