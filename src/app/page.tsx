import Link from "next/link";
import { ArrowRight, CheckCircle, Code, Smartphone, Palette, TrendingUp, Star, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import AnimatedBackground from "@/components/ui/animated-background";
import EnhancedAnimatedBackground from "@/components/ui/enhanced-animated-background";

const services = [
  {
    icon: Code,
    title: "Web Development",
    description: "Custom websites and web applications built with modern technologies for optimal performance and user experience.",
  },
  {
    icon: Smartphone,
    title: "Mobile Applications",
    description: "Native and cross-platform mobile apps that engage users and drive business growth across all devices.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Human-centered design solutions that create intuitive interfaces and meaningful digital experiences with empathy at the core.",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description: "Strategic digital marketing campaigns that increase visibility, drive traffic, and convert leads into customers.",
  },
];

const features = [
  {
    icon: TrendingUp,
    name: "Innovation",
    description: "Pushing boundaries with cutting-edge technology solutions"
  },
  {
    icon: CheckCircle,
    name: "Human-Centered Approach",
    description: "Designing with empathy for meaningful experiences"
  },
  {
    icon: Star,
    name: "Excellence",
    description: "Delivering the highest quality from design to development"
  },
  {
    icon: CheckCircle,
    name: "Integrity",
    description: "Operating with transparency, honesty, and accountability"
  },
  {
    icon: Code,
    name: "Collaboration",
    description: "Working as true partners with our UK clients"
  },
];

const testimonials = [
  {
    name: "Sarah Johnson",
    company: "TechStart UK",
    role: "Founder & CEO",
    content: "RayDesignTechnologies transformed our startup's digital presence completely. Their human-centered approach and attention to detail exceeded our expectations. The team truly understands UK SMEs.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    company: "GrowthCorp Ltd",
    role: "Marketing Director",
    content: "Working with RayDesign was a game-changer for our business. They delivered innovative solutions that drove real results. Their collaboration approach made us feel like true partners.",
    rating: 5,
  },
  {
    name: "Emma Thompson",
    company: "Digital Ventures",
    role: "Operations Manager",
    content: "The quality and integrity they bring to every project is outstanding. From strategy to execution, they maintained excellence throughout. Highly recommend for any UK business looking to grow.",
    rating: 5,
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5 py-32 sm:py-40">
        <EnhancedAnimatedBackground variant="tech-circuit" opacity={0.12} speed={1.2} color="#3b82f6" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mx-auto max-w-3xl text-center animate-fade-in">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-7xl gradient-text">
              Empowering Businesses Through{" "}
              <span className="text-primary">Innovative Digital Solutions</span>
            </h1>
            <p className="mt-6 sm:mt-8 text-lg sm:text-xl leading-7 sm:leading-8 text-muted-foreground max-w-2xl mx-auto">
              We empower businesses through innovative digital solutions that solve complex challenges, 
              enhance user experiences, and drive sustainable growth. Experience the perfect blend of 
              creativity, technology, and strategic thinking.
            </p>
            <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-x-8">
              <Button asChild size="lg" className="px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg w-full sm:w-auto">
                <Link href="/contact">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="btn-outline px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg w-full sm:w-auto" asChild>
                <Link href="/portfolio">View Our Work</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-background relative">
        <EnhancedAnimatedBackground variant="network-nodes" opacity={0.05} speed={0.7} color="#8b5cf6" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Why Choose <span className="text-primary">RayDesign</span>?
            </h2>
            <p className="mt-4 sm:mt-6 text-lg sm:text-xl leading-7 sm:leading-8 text-muted-foreground">
              We combine cutting-edge technology with creative excellence to deliver solutions that exceed expectations.
            </p>
          </div>

          <div className="mx-auto mt-16 sm:mt-20 max-w-2xl sm:max-w-none">
            <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-3 lg:gap-8 items-start">
              {features.map((feature, index) => (
                <div key={index} className="relative group">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <feature.icon className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
                      </div>
                    </div>
                    <div className="ml-4 sm:ml-6">
                      <h3 className="text-lg sm:text-xl font-semibold text-foreground">
                        {feature.name}
                      </h3>
                      <p className="mt-2 text-base sm:text-lg leading-6 sm:leading-7 text-muted-foreground">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="relative bg-muted/30 py-32 sm:py-40">
        <EnhancedAnimatedBackground variant="floating-shapes" opacity={0.08} speed={0.8} color="#6366f1" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
          <div className="mx-auto max-w-3xl text-center animate-fade-in">
            <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Our Services</h2>
            <p className="mt-8 text-xl leading-8 text-muted-foreground">
              Comprehensive digital solutions designed to transform your business and accelerate growth.
            </p>
          </div>
          <div className="mx-auto mt-20 grid max-w-2xl grid-cols-1 gap-6 sm:mt-24 sm:gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-2 xl:grid-cols-4 xl:gap-8">
            {services.map((service, index) => (
              <Card key={service.title} className="card-enhanced border-0 bg-background/80 backdrop-blur-sm h-full flex flex-col" style={{animationDelay: `${index * 0.1}s`}}>
                <CardHeader className="pb-4 flex-shrink-0">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription className="text-base leading-relaxed">{service.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-20 text-center">
            <Button asChild size="lg" className="px-8 py-4 text-lg">
              <Link href="/services">
                Explore All Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="relative py-24 sm:py-32 bg-muted/30">
        <EnhancedAnimatedBackground variant="testimonial-bubbles" opacity={0.06} speed={0.6} color="#10b981" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              What Our UK Clients Say
            </h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Trusted by SMEs and startups across the United Kingdom for delivering exceptional digital solutions.
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-6 sm:gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-3 lg:gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="testimonial-card h-full flex flex-col">
                <CardHeader className="flex-shrink-0">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <Quote className="h-8 w-8 text-primary mb-4" />
                </CardHeader>
                <CardContent className="flex-grow flex flex-col">
                  <p className="text-muted-foreground mb-6 italic flex-grow">"{testimonial.content}"</p>
                  <div className="border-t pt-4 mt-auto">
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    <p className="text-sm text-primary font-medium">{testimonial.company}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
              Ready to Transform Your UK Business?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-primary-foreground/90">
              Join hundreds of successful UK SMEs and startups who trust RayDesignTechnologies. 
              Get a free consultation and discover how we can accelerate your digital growth.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-x-6">
              <Button asChild size="lg" variant="secondary" className="btn-secondary text-lg px-8 py-3 w-full sm:w-auto">
                <Link href="/contact">Get Started Today</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="btn-outline text-lg px-8 py-3 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground hover:text-primary w-full sm:w-auto">
                <Link href="/portfolio">View Our UK Success Stories</Link>
              </Button>
            </div>
            <p className="mt-6 text-sm text-primary-foreground/70">
              🇬🇧 Proudly serving UK businesses • Free consultation • No obligation
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
