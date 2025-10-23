import React from 'react';
import ServiceHero from './ServiceHero';
import ServiceOverview from './ServiceOverview';
import ServiceProcess from './ServiceProcess';
import ServiceFeatures from './ServiceFeatures';
import WhyChooseUs from './WhyChooseUs';
import FeaturedProjects from './FeaturedProjects';
import ServiceCTA from './ServiceCTA';
import { getProjectsByService } from '@/data/portfolio';

export interface ServiceData {
  // Hero Section
  title: string;
  subtitle: string;
  heroDescription: string;
  
  // Overview Section
  overviewTitle: string;
  overviewDescription: string;
  importance: string;
  problems: string[];
  benefits: string[];
  
  // Process Section
  processTitle: string;
  processSubtitle: string;
  steps: {
    number: number;
    title: string;
    description: string;
    duration: string;
    deliverables: string[];
  }[];
  
  // Features Section
  featuresTitle: string;
  featuresSubtitle: string;
  features: {
    icon: string;
    title: string;
    description: string;
    included: boolean;
  }[];
  
  // Why Choose Us Section
  whyChooseTitle: string;
  whyChooseSubtitle: string;
  whyChooseDescription: string;
  valuePropositions: {
    icon: string;
    title: string;
    description: string;
  }[];
  stats: {
    label: string;
    value: string;
    description: string;
  }[];
  
  // Featured Projects Section
  projectsTitle: string;
  projectsSubtitle: string;
  projects: {
    id: string;
    title: string;
    client: string;
    description: string;
    image: string;
    tags: string[];
    results: {
      metric: string;
      value: string;
    }[];
    caseStudyUrl: string;
  }[];
  
  // CTA Section
  ctaTitle: string;
  ctaSubtitle: string;
  ctaDescription: string;
  primaryCTA: {
    text: string;
    href: string;
  };
  secondaryCTA: {
    text: string;
    href: string;
  };
  ctaBenefits: string[];
  urgency?: string;
}

interface ServicePageTemplateProps {
  data: ServiceData;
  serviceSlug: string;
}

export default function ServicePageTemplate({ data, serviceSlug }: ServicePageTemplateProps) {
  // Get relevant portfolio projects for this service
  const relevantProjects = getProjectsByService(serviceSlug, 3);

  return (
    <div className="min-h-screen bg-background">
      <ServiceHero data={data} />
      <ServiceOverview data={data} />
      <ServiceProcess data={data} />
      <ServiceFeatures data={data} />
      <WhyChooseUs data={data} />
      {relevantProjects.length > 0 && (
        <FeaturedProjects 
          title={data.projectsTitle}
          subtitle={data.projectsSubtitle}
          projects={relevantProjects.map(project => ({
            id: project.id,
            title: project.title,
            client: project.client,
            description: project.description,
            image: project.image,
            tags: project.technologies,
            results: project.results,
            caseStudyUrl: project.caseStudyUrl
          }))}
          serviceType={data.title}
        />
      )}
      <ServiceCTA 
        title={data.ctaTitle}
        subtitle={data.ctaSubtitle}
        description={data.ctaDescription}
        primaryCTA={data.primaryCTA}
        secondaryCTA={data.secondaryCTA}
        benefits={data.ctaBenefits}
        urgency={data.urgency}
      />
    </div>
  );
}