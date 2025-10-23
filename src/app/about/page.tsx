import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  Users, 
  Target, 
  Award, 
  Clock, 
  Mail, 
  Linkedin, 
  Twitter,
  CheckCircle,
  Lightbulb,
  Heart,
  Zap
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Us - RayDesignTechnologies',
  description: 'Learn about RayDesignTechnologies - our story, mission, values, and the expert team behind innovative digital solutions for businesses across the UK.',
  keywords: 'about us, company story, team, mission, values, digital agency UK, web development team',
}

// Team data - in a real app, this would come from a CMS or API
const teamMembers = [
  {
    id: 1,
    name: 'Ray Johnson',
    position: 'Founder & CEO',
    bio: 'With over 8 years of experience in digital strategy and business development, Ray leads our vision of transforming businesses through technology.',
    image: '/api/placeholder/300/300',
    linkedin: '#',
    twitter: '#',
    email: 'ray@raydesigntechnologies.com'
  },
  {
    id: 2,
    name: 'Sarah Mitchell',
    position: 'Lead Developer',
    bio: 'Full-stack developer with expertise in React, Node.js, and cloud architecture. Sarah ensures our technical solutions are robust and scalable.',
    image: '/api/placeholder/300/300',
    linkedin: '#',
    twitter: '#',
    email: 'sarah@raydesigntechnologies.com'
  },
  {
    id: 3,
    name: 'Marcus Chen',
    position: 'UX/UI Designer',
    bio: 'Creative designer focused on human-centered design principles. Marcus crafts beautiful, intuitive interfaces that create meaningful digital experiences with empathy at the core.',
    image: '/api/placeholder/300/300',
    linkedin: '#',
    twitter: '#',
    email: 'marcus@raydesigntechnologies.com'
  },
  {
    id: 4,
    name: 'Emma Thompson',
    position: 'Digital Marketing Specialist',
    bio: 'Data-driven marketing expert with a passion for helping businesses grow their online presence and reach their target audience.',
    image: '/api/placeholder/300/300',
    linkedin: '#',
    twitter: '#',
    email: 'emma@raydesigntechnologies.com'
  }
]

const values = [
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'We consistently push boundaries and explore emerging technologies to deliver cutting-edge solutions that transform businesses.'
  },
  {
    icon: Heart,
    title: 'Human-Centered Approach',
    description: 'We design with empathy, placing the user at the center of our creations to build meaningful digital experiences.'
  },
  {
    icon: CheckCircle,
    title: 'Excellence',
    description: 'We are committed to delivering the highest quality in everything we do, from design to development.'
  },
  {
    icon: Users,
    title: 'Collaboration',
    description: 'We work as true partners with our clients, combining our expertise with their industry knowledge for superior results.'
  },
  {
    icon: Award,
    title: 'Integrity',
    description: 'We operate with transparency, honesty, and accountability in all our interactions with clients and partners.'
  }
]

const milestones = [
  {
    year: '2019',
    title: 'Company Founded',
    description: 'RayDesignTechnologies was established with a vision to help businesses thrive in the digital age.'
  },
  {
    year: '2020',
    title: 'First Major Client',
    description: 'Secured our first enterprise client and delivered a comprehensive e-commerce solution.'
  },
  {
    year: '2021',
    title: 'Team Expansion',
    description: 'Grew our team to include specialists in mobile development and digital marketing.'
  },
  {
    year: '2022',
    title: '100+ Projects',
    description: 'Reached the milestone of 100 completed projects across various industries.'
  },
  {
    year: '2023',
    title: 'Award Recognition',
    description: 'Received the "Best Digital Agency" award from the UK Business Excellence Awards.'
  },
  {
    year: '2024',
    title: 'Continued Growth',
    description: 'Expanding our services and continuing to innovate for our growing client base.'
  }
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
                About RayDesignTechnologies
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                We're a passionate team of digital innovators dedicated to helping businesses 
                transform their online presence and achieve sustainable growth through 
                cutting-edge technology solutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <Link href="/contact">
                    Work With Us
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/portfolio">
                    View Our Work
                  </Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <Users className="w-24 h-24 text-primary mx-auto mb-4" />
                  <p className="text-lg text-muted-foreground">Our Amazing Team</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <Card className="p-8">
              <CardHeader className="text-center pb-6">
                <Target className="w-12 h-12 text-primary mx-auto mb-4" />
                <CardTitle className="text-2xl">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center">
                  To empower businesses through innovative digital solutions that solve complex challenges, 
                  enhance user experiences, and drive sustainable growth. We are committed to delivering 
                  excellence through a perfect blend of creativity, technology, and strategic thinking.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8">
              <CardHeader className="text-center pb-6">
                <Award className="w-12 h-12 text-primary mx-auto mb-4" />
                <CardTitle className="text-2xl">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center">
                  To be a global leader in digital innovation, recognized for transforming businesses 
                  through cutting-edge technology solutions.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These principles guide everything we do and shape how we work with our clients and each other.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <value.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                  <CardTitle className="text-xl">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Journey
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From a small startup to a trusted digital partner - here's how we've grown over the years.
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-border"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                  {/* Timeline dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background z-10"></div>
                  
                  <Card className={`w-full max-w-md ${index % 2 === 0 ? 'mr-auto pr-8' : 'ml-auto pl-8'}`}>
                    <CardHeader>
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="w-4 h-4 text-primary" />
                        <span className="text-sm font-medium text-primary">{milestone.year}</span>
                      </div>
                      <CardTitle className="text-lg">{milestone.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground text-sm">{milestone.description}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The talented individuals who make the magic happen. Each team member brings unique 
              expertise and passion to every project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <Card key={member.id} className="text-center overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-64 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <div className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center">
                    <Users className="w-16 h-16 text-primary" />
                  </div>
                </div>
                
                <CardHeader>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <CardDescription className="text-primary font-medium">
                    {member.position}
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4">{member.bio}</p>
                  
                  <div className="flex justify-center gap-2">
                    <Button size="sm" variant="outline" asChild>
                      <Link href={member.linkedin}>
                        <Linkedin className="w-4 h-4" />
                      </Link>
                    </Button>
                    <Button size="sm" variant="outline" asChild>
                      <Link href={member.twitter}>
                        <Twitter className="w-4 h-4" />
                      </Link>
                    </Button>
                    <Button size="sm" variant="outline" asChild>
                      <Link href={`mailto:${member.email}`}>
                        <Mail className="w-4 h-4" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary to-secondary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Work Together?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            We'd love to hear about your project and discuss how we can help you achieve your digital goals. 
            Let's start the conversation today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contact">
                Get In Touch
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary" asChild>
              <Link href="/services">
                Our Services
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}