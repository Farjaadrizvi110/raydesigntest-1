export interface PortfolioProject {
  id: string;
  title: string;
  client: string;
  description: string;
  category: string;
  serviceTypes: string[]; // Services this project relates to
  technologies: string[];
  image: string;
  liveUrl?: string;
  caseStudyUrl: string;
  completedDate: string;
  results: {
    metric: string;
    value: string;
  }[];
  featured?: boolean; // Whether to feature on homepage
}

export const portfolioProjects: PortfolioProject[] = [
  {
    id: 'techcorp-website',
    title: 'TechCorp Enterprise Website',
    client: 'TechCorp Solutions',
    description: 'Complete website redesign and development for a leading UK technology consultancy, featuring modern design, performance optimization, and lead generation.',
    category: 'Web Development',
    serviceTypes: ['web-development', 'ui-ux-design', 'seo-services'],
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Prisma', 'PostgreSQL'],
    image: '🏢',
    liveUrl: 'https://techcorp-demo.com',
    caseStudyUrl: '/portfolio/techcorp-website',
    completedDate: '2024-01-15',
    results: [
      { metric: 'Page Load Speed', value: '+85%' },
      { metric: 'Lead Generation', value: '+200%' },
      { metric: 'SEO Rankings', value: 'Top 3' }
    ],
    featured: true
  },
  {
    id: 'healthcare-booking',
    title: 'Online Booking System',
    client: 'HealthCare Plus',
    description: 'Comprehensive booking system with calendar integration, automated reminders, and payment processing for a UK healthcare provider.',
    category: 'Web Development',
    serviceTypes: ['web-development', 'ecommerce-solutions'],
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Twilio'],
    image: '📅',
    caseStudyUrl: '/portfolio/healthcare-booking',
    completedDate: '2023-11-20',
    results: [
      { metric: 'Booking Efficiency', value: '+300%' },
      { metric: 'Admin Time Saved', value: '20hrs/week' },
      { metric: 'Patient Satisfaction', value: '96%' }
    ],
    featured: true
  },
  {
    id: 'fintech-mobile-app',
    title: 'FinTech Mobile Banking App',
    client: 'SecureBank UK',
    description: 'Secure mobile banking application with biometric authentication, real-time transactions, and comprehensive financial management tools.',
    category: 'Mobile Development',
    serviceTypes: ['mobile-applications', 'ui-ux-design', 'ai-solutions'],
    technologies: ['React Native', 'Node.js', 'PostgreSQL', 'AWS', 'Biometric SDK'],
    image: '🏦',
    caseStudyUrl: '/portfolio/securebank-app',
    completedDate: '2023-09-10',
    results: [
      { metric: 'User Adoption', value: '+250%' },
      { metric: 'Transaction Speed', value: '+60%' },
      { metric: 'User Satisfaction', value: '96%' }
    ],
    featured: true
  },
  {
    id: 'ecommerce-fashion-store',
    title: 'Fashion E-Commerce Platform',
    client: 'StyleHub UK',
    description: 'Complete e-commerce solution with advanced product filtering, AR try-on features, and integrated inventory management for a UK fashion retailer.',
    category: 'E-commerce',
    serviceTypes: ['ecommerce-solutions', 'web-development', 'ui-ux-design'],
    technologies: ['Shopify Plus', 'React', 'Node.js', 'AR.js', 'Klaviyo'],
    image: '👗',
    liveUrl: 'https://stylehub-demo.com',
    caseStudyUrl: '/portfolio/stylehub-ecommerce',
    completedDate: '2024-02-28',
    results: [
      { metric: 'Online Sales', value: '+400%' },
      { metric: 'Cart Abandonment', value: '-45%' },
      { metric: 'Customer Retention', value: '+180%' }
    ],
    featured: true
  },
  {
    id: 'restaurant-digital-marketing',
    title: 'Restaurant Chain Digital Marketing',
    client: 'Bella Vista Restaurants',
    description: 'Comprehensive digital marketing campaign including SEO, PPC, and social media management for a UK restaurant chain with 15 locations.',
    category: 'Digital Marketing',
    serviceTypes: ['seo-services', 'ppc-advertising', 'social-media-marketing'],
    technologies: ['Google Ads', 'Facebook Ads', 'SEMrush', 'Hootsuite', 'Google Analytics'],
    image: '🍽️',
    caseStudyUrl: '/portfolio/bella-vista-marketing',
    completedDate: '2023-12-05',
    results: [
      { metric: 'Online Reservations', value: '+350%' },
      { metric: 'Social Media Engagement', value: '+280%' },
      { metric: 'Local Search Rankings', value: 'Top 3' }
    ],
    featured: true
  },
  {
    id: 'saas-lead-generation',
    title: 'SaaS Lead Generation Campaign',
    client: 'CloudTech Solutions',
    description: 'B2B PPC and content marketing campaign for a UK SaaS company, focusing on high-value lead generation and trial conversions.',
    category: 'Digital Marketing',
    serviceTypes: ['ppc-advertising', 'seo-services', 'social-media-marketing'],
    technologies: ['Google Ads', 'LinkedIn Ads', 'HubSpot', 'Salesforce', 'Unbounce'],
    image: '☁️',
    caseStudyUrl: '/portfolio/cloudtech-ppc',
    completedDate: '2024-01-20',
    results: [
      { metric: 'Cost per Lead', value: '-60%' },
      { metric: 'Trial Conversions', value: '+350%' },
      { metric: 'Sales Qualified Leads', value: '+280%' }
    ]
  },
  {
    id: 'healthcare-patient-portal',
    title: 'Healthcare Patient Portal',
    client: 'HealthConnect UK',
    description: 'Patient portal redesign focusing on accessibility, ease of use, and appointment management for a UK healthcare network.',
    category: 'Web Development',
    serviceTypes: ['web-development', 'ui-ux-design'],
    technologies: ['Vue.js', 'Laravel', 'MySQL', 'Redis', 'WCAG 2.1'],
    image: '🏥',
    caseStudyUrl: '/portfolio/healthconnect-portal',
    completedDate: '2023-08-15',
    results: [
      { metric: 'Task Completion Rate', value: '+85%' },
      { metric: 'Support Tickets', value: '-60%' },
      { metric: 'Patient Satisfaction', value: '94%' }
    ]
  },
  {
    id: 'luxury-brand-identity',
    title: 'Luxury Brand Identity Design',
    client: 'Elite Consultancy',
    description: 'Complete brand identity redesign for a luxury business consultancy, including logo, visual identity, and brand guidelines.',
    category: 'Branding',
    serviceTypes: ['branding-identity', 'ui-ux-design'],
    technologies: ['Adobe Creative Suite', 'Figma', 'Brand Guidelines'],
    image: '💎',
    caseStudyUrl: '/portfolio/elite-consultancy-brand',
    completedDate: '2023-10-30',
    results: [
      { metric: 'Brand Recognition', value: '+200%' },
      { metric: 'Client Inquiries', value: '+150%' },
      { metric: 'Premium Pricing', value: '+40%' }
    ]
  },
  {
    id: 'retail-inventory-ai',
    title: 'Retail Inventory AI System',
    client: 'SmartRetail UK',
    description: 'AI-powered inventory management system with demand forecasting and automated reordering for a UK retail chain.',
    category: 'AI Solutions',
    serviceTypes: ['ai-solutions', 'web-development'],
    technologies: ['Python', 'TensorFlow', 'React', 'PostgreSQL', 'AWS'],
    image: '🏪',
    caseStudyUrl: '/portfolio/smartretail-ai',
    completedDate: '2024-03-10',
    results: [
      { metric: 'Inventory Efficiency', value: '+45%' },
      { metric: 'Cost Reduction', value: '30%' },
      { metric: 'Stock Accuracy', value: '98%' }
    ]
  },
  {
    id: 'fintech-app-design',
    title: 'FinTech Mobile App Design',
    client: 'MoneyWise UK',
    description: 'Complete UI/UX redesign of a financial management app, focusing on simplicity, trust-building, and user engagement.',
    category: 'UI/UX Design',
    serviceTypes: ['ui-ux-design', 'mobile-applications'],
    technologies: ['Figma', 'Principle', 'InVision', 'User Research'],
    image: '💰',
    caseStudyUrl: '/portfolio/moneywise-app',
    completedDate: '2023-07-25',
    results: [
      { metric: 'User Engagement', value: '+200%' },
      { metric: 'App Store Rating', value: '4.8/5' },
      { metric: 'User Retention', value: '+150%' }
    ]
  },
  {
    id: 'social-media-campaign',
    title: 'Social Media Growth Campaign',
    client: 'FitLife Gyms',
    description: 'Comprehensive social media marketing campaign for a UK gym chain, focusing on member acquisition and community building.',
    category: 'Digital Marketing',
    serviceTypes: ['social-media-marketing', 'branding-identity'],
    technologies: ['Instagram', 'Facebook', 'TikTok', 'Canva', 'Later'],
    image: '💪',
    caseStudyUrl: '/portfolio/fitlife-social',
    completedDate: '2023-12-20',
    results: [
      { metric: 'Social Media Followers', value: '+500%' },
      { metric: 'Membership Sign-ups', value: '+180%' },
      { metric: 'Engagement Rate', value: '8.5%' }
    ]
  },
  {
    id: 'medical-ai-diagnostic',
    title: 'Healthcare Diagnostic AI',
    client: 'MedTech Solutions',
    description: 'Machine learning system for medical image analysis and diagnostic support in UK healthcare facilities.',
    category: 'AI Solutions',
    serviceTypes: ['ai-solutions'],
    technologies: ['Python', 'PyTorch', 'OpenCV', 'Flask', 'Docker'],
    image: '🔬',
    caseStudyUrl: '/portfolio/medtech-ai',
    completedDate: '2024-02-15',
    results: [
      { metric: 'Diagnostic Accuracy', value: '+25%' },
      { metric: 'Processing Time', value: '-60%' },
      { metric: 'Healthcare Efficiency', value: '+40%' }
    ]
  }
];

// Helper functions
export const getProjectsByService = (serviceSlug: string, limit?: number): PortfolioProject[] => {
  const filtered = portfolioProjects.filter(project => 
    project.serviceTypes.includes(serviceSlug)
  );
  return limit ? filtered.slice(0, limit) : filtered;
};

export const getFeaturedProjects = (limit?: number): PortfolioProject[] => {
  const featured = portfolioProjects.filter(project => project.featured);
  return limit ? featured.slice(0, limit) : featured;
};

export const getProjectsByCategory = (category: string): PortfolioProject[] => {
  return portfolioProjects.filter(project => 
    project.category.toLowerCase() === category.toLowerCase()
  );
};

export const getProjectById = (id: string): PortfolioProject | undefined => {
  return portfolioProjects.find(project => project.id === id);
};