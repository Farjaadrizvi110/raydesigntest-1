import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import ServicePageTemplate from '@/components/service-page/ServicePageTemplate';
import { servicesData } from '@/data/services';

// Generate static params for all service pages
export async function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({
    slug,
  }));
}

// Generate metadata for each service page
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData[slug as keyof typeof servicesData];
  
  if (!service) {
    return {
      title: 'Service Not Found - RayDesignTechnologies',
    };
  }

  return {
    title: `${service.title} - RayDesignTechnologies`,
    description: service.heroDescription,
    keywords: `${service.title.toLowerCase()}, UK ${service.title.toLowerCase()}, professional ${service.title.toLowerCase()}, RayDesignTechnologies`,
    openGraph: {
      title: `${service.title} - RayDesignTechnologies`,
      description: service.heroDescription,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${service.title} - RayDesignTechnologies`,
      description: service.heroDescription,
    },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = servicesData[slug as keyof typeof servicesData];

  if (!service) {
    notFound();
  }

  return <ServicePageTemplate data={service} serviceSlug={slug} />;
}