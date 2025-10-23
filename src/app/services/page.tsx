import { Metadata } from 'next'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  Code, 
  Smartphone, 
  ShoppingCart, 
  TrendingUp, 
  Palette, 
  Cloud,
  Search,
  Headphones,
  ArrowRight,
  CheckCircle,
  Star,
  Users,
  Clock,
  Award
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Our Services - RayDesignTechnologies',
  description: 'Comprehensive digital services including web development, mobile apps, e-commerce solutions, digital marketing, and more. Transform your business with our expert team.',
  keywords: 'web development, mobile app development, e-commerce, digital marketing, UI/UX design, cloud solutions, SEO services',
}

const services = [
  {
    id: 'web-development',
    icon: Code,
    title: 'Web Development',
    description: 'Custom websites and web applications built with modern technologies for optimal performance and user experience.',
    features: [
      'Responsive Design',
      'Modern Frameworks (React, Next.js)',
      'Performance Optimization',
      'SEO-Friendly Architecture',
      'Content Management Systems',
      'E-commerce Integration'
    ],
    technologies: ['React', 'Next.js', 'Node.js', 'TypeScript', 'Tailwind CSS'],
    startingPrice: '£2,500',
    timeline: '2-8 weeks',
    link: '/services/web-development'
  },
  {
    id: 'mobile-applications',
    icon: Smartphone,
    title: 'Mobile Applications',
    description: 'Native and cross-platform mobile applications that deliver exceptional user experiences across all devices.',
    features: [
      'iOS & Android Development',
      'Cross-Platform Solutions',
      'App Store Optimization',
      'Push Notifications',
      'Offline Functionality',
      'API Integration'
    ],
    technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase'],
    startingPrice: '£5,000',
    timeline: '6-16 weeks',
    link: '/services/mobile-applications'
  },
  {
    id: 'ecommerce-solutions',
    icon: ShoppingCart,
    title: 'E-Commerce Solutions',
    description: 'Complete online stores with payment processing, inventory management, and customer analytics.',
    features: [
      'Custom E-commerce Platforms',
      'Payment Gateway Integration',
      'Inventory Management',
      'Customer Analytics',
      'Multi-vendor Support',
      'Mobile Commerce'
    ],
    technologies: ['Shopify', 'WooCommerce', 'Magento', 'Stripe', 'PayPal'],
    startingPrice: '£3,500',
    timeline: '4-12 weeks',
    link: '/services/ecommerce-solutions'
  },
  {
    id: 'social-media-marketing',
    icon: TrendingUp,
    title: 'Social Media Marketing',
    description: 'Strategic social media campaigns designed to help UK SMEs increase brand awareness and drive engagement.',
    features: [
      'Social Media Strategy',
      'Content Creation & Curation',
      'Community Management',
      'Paid Social Advertising',
      'Influencer Partnerships',
      'Analytics & Reporting'
    ],
    technologies: ['Facebook Ads', 'Instagram', 'LinkedIn', 'Twitter', 'TikTok'],
    startingPrice: '£1,200/month',
    timeline: 'Ongoing',
    link: '/services/social-media-marketing'
  },
  {
    id: 'seo-services',
    icon: Search,
    title: 'SEO Services',
    description: 'Improve your search engine rankings and organic traffic with our proven SEO strategies.',
    features: [
      'Technical SEO Audit',
      'Keyword Research',
      'On-Page Optimization',
      'Link Building',
      'Local SEO',
      'Performance Tracking'
    ],
    technologies: ['Google Search Console', 'SEMrush', 'Ahrefs', 'Screaming Frog', 'GTM'],
    startingPrice: '£800/month',
    timeline: '3-6 months',
    link: '/services/seo-services'
  },
  {
    id: 'ppc-advertising',
    icon: TrendingUp,
    title: 'PPC Advertising',
    description: 'Targeted pay-per-click campaigns that deliver immediate results and maximize your advertising ROI.',
    features: [
      'Google Ads Management',
      'Bing Ads Campaigns',
      'Social Media Advertising',
      'Landing Page Optimization',
      'Conversion Tracking',
      'Performance Reporting'
    ],
    technologies: ['Google Ads', 'Microsoft Ads', 'Facebook Ads', 'LinkedIn Ads'],
    startingPrice: '£1,000/month',
    timeline: 'Ongoing',
    link: '/services/ppc-advertising'
  },
  {
    id: 'ui-ux-design',
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Human-centered design solutions that create intuitive and meaningful digital experiences with empathy at the core.',
    features: [
      'User Research & Analysis',
      'Wireframing & Prototyping',
      'Visual Design',
      'Usability Testing',
      'Design Systems',
      'Brand Identity'
    ],
    technologies: ['Figma', 'Adobe Creative Suite', 'Sketch', 'InVision', 'Principle'],
    startingPrice: '£2,000',
    timeline: '3-6 weeks',
    link: '/services/ui-ux-design'
  },
  {
    id: 'branding-identity',
    icon: Palette,
    title: 'Branding & Identity',
    description: 'Comprehensive brand identity solutions that help your business stand out and connect with your target audience.',
    features: [
      'Brand Strategy Development',
      'Logo Design & Identity',
      'Brand Guidelines',
      'Marketing Collateral',
      'Brand Voice & Messaging',
      'Brand Implementation'
    ],
    technologies: ['Adobe Creative Suite', 'Figma', 'Brand Strategy Tools'],
    startingPrice: '£2,500',
    timeline: '4-8 weeks',
    link: '/services/branding-identity'
  },
  {
    id: 'ai-solutions',
    icon: Cloud,
    title: 'AI Solutions',
    description: 'Cutting-edge artificial intelligence solutions to automate processes, gain insights, and drive innovation.',
    features: [
      'Chatbots & Virtual Assistants',
      'Predictive Analytics',
      'Process Automation',
      'Natural Language Processing',
      'Computer Vision',
      'Machine Learning Models'
    ],
    technologies: ['TensorFlow', 'PyTorch', 'OpenAI', 'AWS AI', 'Google AI'],
    startingPrice: '£5,000',
    timeline: '6-12 weeks',
    link: '/services/ai-solutions'
  }
]

const processSteps = [
  {
    step: '01',
    title: 'Discovery & Planning',
    description: 'We start by understanding your business goals, target audience, and project requirements through detailed consultation.'
  },
  {
    step: '02',
    title: 'Strategy & Design',
    description: 'Our team creates a comprehensive strategy and designs that align with your brand and user expectations.'
  },
  {
    step: '03',
    title: 'Development & Testing',
    description: 'We build your solution using best practices and conduct thorough testing to ensure quality and performance.'
  },
  {
    step: '04',
    title: 'Launch & Support',
    description: 'We deploy your project and provide ongoing support to ensure continued success and growth.'
  }
]

const stats = [
  { icon: Users, value: '150+', label: 'Happy Clients' },
  { icon: Award, value: '200+', label: 'Projects Completed' },
  { icon: Clock, value: '5+', label: 'Years Experience' },
  { icon: Star, value: '4.9/5', label: 'Client Rating' }
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Our Services
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Comprehensive digital solutions designed to empower UK businesses and drive sustainable growth. 
            Specializing in SMEs and startups, we deliver innovative technology solutions tailored to your needs.
          </p>
          <Button size="lg" asChild>
            <Link href="/contact">
              Get Started Today
            </Link>
          </Button>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {services.map((service) => (
              <Card key={service.id} className="group hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-sm">
                    {service.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="flex-1 flex flex-col">
                  <div className="space-y-4 flex-1">
                    {/* Key Features */}
                    <div>
                      <h4 className="font-medium text-sm mb-2">Key Features:</h4>
                      <ul className="space-y-1">
                        {service.features.slice(0, 3).map((feature, index) => (
                          <li key={index} className="flex items-center text-xs text-muted-foreground">
                            <CheckCircle className="w-3 h-3 text-primary mr-2 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h4 className="font-medium text-sm mb-2">Technologies:</h4>
                      <div className="flex flex-wrap gap-1">
                        {service.technologies.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="text-xs bg-muted px-2 py-1 rounded text-muted-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Pricing & Timeline */}
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <p className="text-xs text-muted-foreground">Starting from</p>
                        <p className="font-bold text-primary">{service.startingPrice}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Timeline</p>
                        <p className="font-bold">{service.timeline}</p>
                      </div>
                    </div>
                  </div>

                  <Button variant="outline" className="w-full mt-4 group-hover:bg-primary group-hover:text-white transition-colors" asChild>
                    <Link href={service.link}>
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Process
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We follow a proven methodology to ensure every project is delivered on time, 
              within budget, and exceeds expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-white">{step.step}</span>
                  </div>
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-1/2 w-full h-0.5 bg-border transform translate-x-8"></div>
                  )}
                </div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose RayDesignTechnologies?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our track record speaks for itself. Here's what sets us apart from the competition.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-primary" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary to-secondary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Accelerate Your UK Business Growth?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join 150+ successful UK SMEs and startups who trust RayDesignTechnologies. 
            Get your free consultation today and discover how we can transform your digital presence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild className="text-lg px-8 py-3">
              <Link href="/contact">
                Get Free UK Consultation
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary text-lg px-8 py-3" asChild>
              <Link href="/portfolio">
                View UK Success Stories
              </Link>
            </Button>
          </div>
          <p className="mt-6 text-sm text-white/70">
            🇬🇧 Trusted by UK businesses • Free consultation • Quick response within 24 hours
          </p>
        </div>
      </section>
    </div>
  )
}