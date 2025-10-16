import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Calendar, Clock, User, Search, ArrowRight } from "lucide-react"

const categories = [
  "All Articles",
  "Health Tips",
  "Medical News",
  "Disease Prevention",
  "Nutrition",
  "Mental Health",
  "Child Health",
  "Women's Health",
]

const featuredPost = {
  id: 1,
  title: "Understanding Hypertension: Prevention and Management in Ghana",
  excerpt:
    "High blood pressure affects millions of Ghanaians. Learn about the causes, symptoms, and effective management strategies to protect your heart health.",
  category: "Disease Prevention",
  author: "Dr. Emmanuel Vednan",
  date: "March 15, 2025",
  readTime: "8 min read",
  image: "/doctor-checking-blood-pressure.png",
}

const blogPosts = [
  {
    id: 2,
    title: "10 Essential Nutrients for a Healthy Pregnancy",
    excerpt: "Discover the vital nutrients every expectant mother needs for a healthy pregnancy and baby development.",
    category: "Women's Health",
    author: "Dr. Sarah Mensah",
    date: "March 12, 2025",
    readTime: "6 min read",
    image: "/pregnant-woman-healthy-food.jpg",
  },
  {
    id: 3,
    title: "Malaria Prevention: What Every Ghanaian Family Should Know",
    excerpt: "Practical tips and strategies to protect your family from malaria during the rainy season.",
    category: "Disease Prevention",
    author: "Dr. Kwame Osei",
    date: "March 10, 2025",
    readTime: "5 min read",
    image: "/mosquito-net-family-protection.jpg",
  },
  {
    id: 4,
    title: "Mental Health Matters: Breaking the Stigma in Ghana",
    excerpt: "Understanding mental health challenges and how to seek help without fear of judgment.",
    category: "Mental Health",
    author: "Dr. Ama Boateng",
    date: "March 8, 2025",
    readTime: "7 min read",
    image: "/mental-health-support-counseling.jpg",
  },
  {
    id: 5,
    title: "Diabetes Management: Diet and Lifestyle Changes That Work",
    excerpt: "Evidence-based strategies for managing diabetes through nutrition and daily habits.",
    category: "Health Tips",
    author: "Dr. Emmanuel Vednan",
    date: "March 5, 2025",
    readTime: "6 min read",
    image: "/healthy-diet-diabetes-management.jpg",
  },
  {
    id: 6,
    title: "Childhood Vaccinations: A Complete Guide for Parents",
    excerpt: "Everything you need to know about protecting your child through immunization.",
    category: "Child Health",
    author: "Dr. Sarah Mensah",
    date: "March 3, 2025",
    readTime: "8 min read",
    image: "/child-vaccination-doctor.jpg",
  },
  {
    id: 7,
    title: "Heart Health: Simple Exercises for a Stronger Heart",
    excerpt: "Easy-to-follow exercise routines that can significantly improve your cardiovascular health.",
    category: "Health Tips",
    author: "Dr. Kwame Osei",
    date: "March 1, 2025",
    readTime: "5 min read",
    image: "/exercise-heart-health-fitness.jpg",
  },
]

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-secondary/5 to-background pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Health Blog & News
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              Expert health advice, medical insights, and wellness tips from our team of healthcare professionals
            </p>

            {/* Search Bar */}
            <div className="mx-auto mt-8 max-w-xl">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input type="search" placeholder="Search health topics..." className="pl-10 h-12 bg-background" />
              </div>
            </div>

            {/* Categories */}
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              {categories.map((category) => (
                <Badge
                  key={category}
                  variant={category === "All Articles" ? "default" : "outline"}
                  className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  {category}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Badge className="mb-4">Featured Article</Badge>
            <h2 className="text-3xl font-bold text-foreground">Editor's Pick</h2>
          </div>

          <Card className="overflow-hidden border-2 border-primary/20 hover:border-primary/40 transition-colors">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative h-64 md:h-full">
                <img
                  src={featuredPost.image || "/placeholder.svg"}
                  alt={featuredPost.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="p-8 flex flex-col justify-center">
                <Badge className="w-fit mb-4">{featuredPost.category}</Badge>
                <CardTitle className="text-3xl mb-4">{featuredPost.title}</CardTitle>
                <CardDescription className="text-base mb-6">{featuredPost.excerpt}</CardDescription>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                  <div className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    <span>{featuredPost.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{featuredPost.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{featuredPost.readTime}</span>
                  </div>
                </div>
                <Button asChild>
                  <Link href={`/blog/${featuredPost.id}`}>
                    Read Full Article
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Recent Articles */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-2">Recent Articles</h2>
            <p className="text-muted-foreground">Stay informed with the latest health insights and medical news</p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
                <CardHeader>
                  <Badge className="w-fit mb-2">{post.category}</Badge>
                  <CardTitle className="text-xl line-clamp-2">{post.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="line-clamp-3">{post.excerpt}</CardDescription>
                  <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      <span>{post.date}</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="ghost" className="w-full" asChild>
                    <Link href={`/blog/${post.id}`}>
                      Read More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          {/* Load More */}
          <div className="mt-12 text-center">
            <Button size="lg" variant="outline">
              Load More Articles
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Subscribe to Our Health Newsletter</h2>
          <p className="text-lg mb-8 opacity-90">
            Get the latest health tips, medical news, and wellness advice delivered to your inbox
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input type="email" placeholder="Enter your email" className="bg-background text-foreground h-12" />
            <Button size="lg" variant="secondary" className="whitespace-nowrap">
              Subscribe Now
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
