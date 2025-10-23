import { ServiceData } from '@/components/service-page/ServicePageTemplate';

export const servicesData: Record<string, ServiceData> = {
  'web-development': {
    title: 'Web Development',
    subtitle: 'Custom Web Solutions That Drive UK Business Growth',
    heroDescription: 'Transform your digital presence with cutting-edge web development services tailored for UK businesses. From responsive websites to complex web applications, we deliver solutions that convert visitors into customers.',
    
    overviewTitle: 'What Is Professional Web Development?',
    overviewDescription: 'Professional web development is the art and science of creating powerful, user-friendly websites and web applications that serve your business objectives. It combines technical expertise with strategic thinking to build digital solutions that engage users, drive conversions, and support your business growth.',
    importance: 'In today\'s digital-first world, your website is often the first interaction potential customers have with your brand. A professionally developed website builds trust, showcases your expertise, and provides a seamless user experience that converts visitors into loyal customers.',
    problems: [
      'Outdated website that doesn\'t reflect your brand quality',
      'Poor mobile experience losing potential customers',
      'Slow loading times affecting search rankings',
      'Lack of integration with business systems',
      'Security vulnerabilities putting data at risk'
    ],
    benefits: [
      'Modern, responsive design that works on all devices',
      'Fast loading speeds improving user experience and SEO',
      'Secure, scalable architecture built for growth',
      'Integration with CRM, analytics, and marketing tools',
      'Ongoing support and maintenance included'
    ],
    
    processTitle: 'Our Proven Web Development Process',
    processSubtitle: 'A systematic approach that ensures your project is delivered on time, on budget, and exceeds expectations.',
    steps: [
      {
        number: 1,
        title: 'Discovery & Strategy',
        description: 'We start by understanding your business goals, target audience, and technical requirements. This phase includes competitor analysis, user research, and technical planning.',
        duration: '1-2 weeks',
        deliverables: ['Project requirements document', 'Technical specification', 'Project timeline', 'Wireframes and user flows']
      },
      {
        number: 2,
        title: 'Design & Prototyping',
        description: 'Our design team creates stunning visual designs that align with your brand and provide exceptional user experience across all devices.',
        duration: '2-3 weeks',
        deliverables: ['Visual design mockups', 'Interactive prototypes', 'Design system', 'Mobile and desktop layouts']
      },
      {
        number: 3,
        title: 'Development & Integration',
        description: 'Our developers bring the designs to life using modern technologies, ensuring clean code, optimal performance, and seamless integrations.',
        duration: '4-8 weeks',
        deliverables: ['Fully functional website', 'Content management system', 'Third-party integrations', 'Performance optimization']
      },
      {
        number: 4,
        title: 'Testing & Launch',
        description: 'Comprehensive testing across devices and browsers, followed by a smooth launch with ongoing monitoring and support.',
        duration: '1-2 weeks',
        deliverables: ['Quality assurance testing', 'Performance testing', 'Live website launch', 'Training and documentation']
      }
    ],
    
    featuresTitle: 'What\'s Included in Our Web Development Service',
    featuresSubtitle: 'Comprehensive web development solutions with everything you need for online success.',
    features: [
      {
        icon: '📱',
        title: 'Responsive Design',
        description: 'Mobile-first approach ensuring perfect display on all devices and screen sizes.',
        included: true
      },
      {
        icon: '⚡',
        title: 'Performance Optimization',
        description: 'Fast loading speeds with optimized images, code, and caching strategies.',
        included: true
      },
      {
        icon: '🔒',
        title: 'Security Implementation',
        description: 'SSL certificates, secure hosting, and protection against common vulnerabilities.',
        included: true
      },
      {
        icon: '🎨',
        title: 'Custom Design',
        description: 'Unique, brand-aligned designs that stand out from template-based websites.',
        included: true
      },
      {
        icon: '📊',
        title: 'Analytics Integration',
        description: 'Google Analytics, conversion tracking, and performance monitoring setup.',
        included: true
      },
      {
        icon: '🔧',
        title: 'Content Management',
        description: 'Easy-to-use CMS allowing you to update content without technical knowledge.',
        included: true
      },
      {
        icon: '🌐',
        title: 'SEO Foundation',
        description: 'Technical SEO implementation for better search engine visibility.',
        included: true
      },
      {
        icon: '🔄',
        title: 'API Integrations',
        description: 'Connect with CRM, payment systems, and other business tools.',
        included: true
      },
      {
        icon: '📧',
        title: 'Email Marketing Setup',
        description: 'Newsletter signup forms and email automation integration.',
        included: false
      }
    ],
    
    whyChooseTitle: 'Why Choose RayDesign Technologies for Web Development?',
    whyChooseSubtitle: 'UK\'s Leading Web Development Experts',
    whyChooseDescription: 'With over 8 years of experience serving UK businesses, we combine technical excellence with deep understanding of the local market. Our team of certified developers uses cutting-edge technologies to create websites that not only look stunning but also drive real business results.',
    valuePropositions: [
      {
        icon: '🏆',
        title: 'Award-Winning Expertise',
        description: 'Our team includes certified developers with expertise in modern frameworks like React, Next.js, and Node.js, ensuring your website is built with the latest technologies.'
      },
      {
        icon: '🇬🇧',
        title: 'UK Market Focus',
        description: 'We understand UK business culture, compliance requirements (GDPR), and local market preferences, ensuring your website resonates with your target audience.'
      },
      {
        icon: '⚡',
        title: 'Rapid Development',
        description: 'Our streamlined process and experienced team allow us to deliver high-quality websites faster than traditional agencies, without compromising on quality.'
      },
      {
        icon: '🔄',
        title: 'Ongoing Partnership',
        description: 'We don\'t just build and disappear. Our ongoing support, maintenance, and optimization services ensure your website continues to perform at its best.'
      }
    ],
    stats: [
      {
        label: 'Websites Delivered',
        value: '500+',
        description: 'Successfully launched projects'
      },
      {
        label: 'Average Load Time',
        value: '<2s',
        description: 'Optimized for performance'
      },
      {
        label: 'Client Satisfaction',
        value: '98%',
        description: 'Happy clients who recommend us'
      }
    ],
    
    projectsTitle: 'Featured Web Development Projects',
    projectsSubtitle: 'See how we\'ve helped UK businesses transform their digital presence with custom web solutions.',
    projects: [
      {
        id: 'ecommerce-platform',
        title: 'E-Commerce Platform',
        client: 'RetailMax UK',
        description: 'Complete e-commerce solution with custom product configurator, inventory management, and multi-payment gateway integration.',
        image: '🛒',
        tags: ['E-Commerce', 'React', 'Node.js', 'Payment Integration'],
        results: [
          { metric: 'Sales Increase', value: '+150%' },
          { metric: 'Page Speed', value: '1.8s' }
        ],
        caseStudyUrl: '/portfolio/retailmax-ecommerce'
      },
      {
        id: 'corporate-website',
        title: 'Corporate Website',
        client: 'TechCorp Solutions',
        description: 'Modern corporate website with advanced CMS, team portal, and client dashboard functionality.',
        image: '🏢',
        tags: ['Corporate', 'CMS', 'Dashboard', 'Integration'],
        results: [
          { metric: 'Lead Generation', value: '+200%' },
          { metric: 'User Engagement', value: '+85%' }
        ],
        caseStudyUrl: '/portfolio/techcorp-website'
      },
      {
        id: 'booking-system',
        title: 'Online Booking System',
        client: 'HealthCare Plus',
        description: 'Comprehensive booking system with calendar integration, automated reminders, and payment processing.',
        image: '📅',
        tags: ['Booking System', 'Calendar', 'Automation', 'Healthcare'],
        results: [
          { metric: 'Booking Efficiency', value: '+300%' },
          { metric: 'Admin Time Saved', value: '20hrs/week' }
        ],
        caseStudyUrl: '/portfolio/healthcare-booking'
      }
    ],
    
    ctaTitle: 'Ready to Transform Your Web Presence?',
    ctaSubtitle: 'Get Your Free Web Development Consultation Today',
    ctaDescription: 'Join hundreds of UK businesses who have transformed their digital presence with our expert web development services. Let\'s discuss how we can help you achieve your online goals.',
    primaryCTA: {
      text: 'Get Free Consultation',
      href: '#contact'
    },
    secondaryCTA: {
      text: 'View Our Portfolio',
      href: '/portfolio'
    },
    ctaBenefits: [
      'Free technical consultation and project estimate',
      'Custom development proposal within 48 hours',
      '30-day money-back guarantee on all projects',
      'Ongoing support and maintenance included'
    ],
    urgency: 'Limited Time: Free hosting for the first year!'
  },

  'mobile-applications': {
    title: 'Mobile Applications',
    subtitle: 'Native & Cross-Platform Mobile Apps for UK Businesses',
    heroDescription: 'Reach your customers wherever they are with powerful mobile applications. We develop iOS, Android, and cross-platform apps that deliver exceptional user experiences and drive business growth.',
    
    overviewTitle: 'What Are Professional Mobile Applications?',
    overviewDescription: 'Professional mobile applications are custom-built software solutions designed specifically for smartphones and tablets. They provide users with convenient access to your services, enhance customer engagement, and open new revenue streams for your business.',
    importance: 'With over 85% of UK adults owning smartphones, mobile apps have become essential for businesses looking to stay competitive. A well-designed mobile app increases customer loyalty, improves user engagement, and provides valuable data insights to drive business decisions.',
    problems: [
      'Losing customers to competitors with mobile apps',
      'Limited customer engagement outside business hours',
      'Difficulty in building customer loyalty and retention',
      'Missing opportunities for push notifications and direct marketing',
      'Lack of offline functionality for users'
    ],
    benefits: [
      'Direct access to customers through push notifications',
      'Improved customer loyalty and retention rates',
      'Offline functionality for uninterrupted user experience',
      'Integration with device features (camera, GPS, contacts)',
      'Valuable user analytics and behavior insights'
    ],
    
    processTitle: 'Our Mobile App Development Process',
    processSubtitle: 'From concept to App Store launch, we guide you through every step of mobile app development.',
    steps: [
      {
        number: 1,
        title: 'Strategy & Planning',
        description: 'We analyze your business requirements, target audience, and platform preferences to create a comprehensive mobile strategy.',
        duration: '1-2 weeks',
        deliverables: ['Mobile strategy document', 'Platform recommendations', 'Feature specification', 'Technical architecture plan']
      },
      {
        number: 2,
        title: 'UI/UX Design',
        description: 'Our designers create intuitive, platform-specific interfaces that provide exceptional user experiences on both iOS and Android.',
        duration: '2-4 weeks',
        deliverables: ['User journey maps', 'Wireframes', 'Visual designs', 'Interactive prototypes']
      },
      {
        number: 3,
        title: 'Development & Testing',
        description: 'Our developers build your app using native or cross-platform technologies, with continuous testing throughout the development process.',
        duration: '6-12 weeks',
        deliverables: ['Fully functional mobile app', 'Backend API development', 'Quality assurance testing', 'Performance optimization']
      },
      {
        number: 4,
        title: 'Launch & Support',
        description: 'We handle the App Store submission process and provide ongoing support, updates, and maintenance for your mobile app.',
        duration: '1-2 weeks',
        deliverables: ['App Store submission', 'Launch marketing support', 'User training materials', 'Ongoing maintenance plan']
      }
    ],
    
    featuresTitle: 'Mobile App Development Features',
    featuresSubtitle: 'Comprehensive mobile solutions with cutting-edge features and functionality.',
    features: [
      {
        icon: '📱',
        title: 'Native iOS Development',
        description: 'Swift-based iOS apps optimized for iPhone and iPad with platform-specific features.',
        included: true
      },
      {
        icon: '🤖',
        title: 'Native Android Development',
        description: 'Kotlin/Java Android apps with Material Design and Google Play optimization.',
        included: true
      },
      {
        icon: '🔄',
        title: 'Cross-Platform Development',
        description: 'React Native or Flutter apps that work seamlessly on both iOS and Android.',
        included: true
      },
      {
        icon: '🔔',
        title: 'Push Notifications',
        description: 'Targeted messaging system to engage users and drive app usage.',
        included: true
      },
      {
        icon: '📊',
        title: 'Analytics Integration',
        description: 'Comprehensive user behavior tracking and app performance monitoring.',
        included: true
      },
      {
        icon: '🔐',
        title: 'User Authentication',
        description: 'Secure login systems with social media integration and biometric authentication.',
        included: true
      },
      {
        icon: '☁️',
        title: 'Cloud Integration',
        description: 'Seamless data synchronization with cloud services and real-time updates.',
        included: true
      },
      {
        icon: '💳',
        title: 'Payment Integration',
        description: 'Secure in-app purchases and payment processing with multiple gateways.',
        included: true
      },
      {
        icon: '🎮',
        title: 'Gamification Features',
        description: 'Loyalty programs, rewards systems, and engagement mechanics.',
        included: false
      }
    ],
    
    whyChooseTitle: 'Why Choose RayDesign Technologies for Mobile Apps?',
    whyChooseSubtitle: 'UK\'s Premier Mobile App Development Team',
    whyChooseDescription: 'Our mobile development team combines years of experience with the latest technologies to create apps that users love. We\'ve successfully launched over 200 mobile apps for UK businesses, from startups to enterprise clients.',
    valuePropositions: [
      {
        icon: '🏅',
        title: 'Platform Expertise',
        description: 'Our certified developers are experts in iOS, Android, React Native, and Flutter, ensuring your app is built with the best technology for your needs.'
      },
      {
        icon: '🚀',
        title: 'App Store Success',
        description: 'We know what it takes to get approved and featured in app stores. Our apps consistently achieve high ratings and downloads.'
      },
      {
        icon: '📈',
        title: 'Performance Focus',
        description: 'We optimize every aspect of your app for speed, battery life, and user experience, ensuring high user retention rates.'
      },
      {
        icon: '🔧',
        title: 'Ongoing Evolution',
        description: 'Mobile technology evolves rapidly. We provide regular updates and new feature development to keep your app competitive.'
      }
    ],
    stats: [
      {
        label: 'Apps Launched',
        value: '200+',
        description: 'Successfully published apps'
      },
      {
        label: 'Average Rating',
        value: '4.8★',
        description: 'App store ratings'
      },
      {
        label: 'User Retention',
        value: '75%',
        description: '30-day retention rate'
      }
    ],
    
    projectsTitle: 'Featured Mobile App Projects',
    projectsSubtitle: 'Discover how we\'ve helped UK businesses connect with their customers through innovative mobile applications.',
    projects: [
      {
        id: 'fitness-app',
        title: 'Fitness Tracking App',
        client: 'FitLife UK',
        description: 'Comprehensive fitness app with workout tracking, nutrition planning, and social features for the UK fitness community.',
        image: '💪',
        tags: ['Fitness', 'React Native', 'Social Features', 'Health Integration'],
        results: [
          { metric: 'Downloads', value: '50K+' },
          { metric: 'Daily Active Users', value: '15K' }
        ],
        caseStudyUrl: '/portfolio/fitlife-app'
      },
      {
        id: 'delivery-app',
        title: 'Food Delivery Platform',
        client: 'QuickEats London',
        description: 'Multi-vendor food delivery app with real-time tracking, payment integration, and restaurant management system.',
        image: '🍕',
        tags: ['Food Delivery', 'Real-time Tracking', 'Payment Gateway', 'Multi-vendor'],
        results: [
          { metric: 'Orders/Month', value: '25K+' },
          { metric: 'Restaurant Partners', value: '500+' }
        ],
        caseStudyUrl: '/portfolio/quickeats-app'
      },
      {
        id: 'banking-app',
        title: 'Digital Banking App',
        client: 'SecureBank UK',
        description: 'Secure mobile banking application with biometric authentication, transaction management, and investment tracking.',
        image: '🏦',
        tags: ['Banking', 'Security', 'Biometrics', 'Financial Services'],
        results: [
          { metric: 'Security Rating', value: '5/5' },
          { metric: 'User Satisfaction', value: '96%' }
        ],
        caseStudyUrl: '/portfolio/securebank-app'
      }
    ],
    
    ctaTitle: 'Ready to Launch Your Mobile App?',
    ctaSubtitle: 'Get Your Free Mobile App Strategy Session',
    ctaDescription: 'Transform your business with a custom mobile application that engages customers and drives growth. Our expert team is ready to bring your mobile app vision to life.',
    primaryCTA: {
      text: 'Start My App Project',
      href: '#contact'
    },
    secondaryCTA: {
      text: 'See App Portfolio',
      href: '/portfolio?category=mobile'
    },
    ctaBenefits: [
      'Free mobile strategy consultation and app audit',
      'Custom development proposal within 24 hours',
      'App Store submission and launch support included',
      '6 months of free updates and bug fixes'
    ],
    urgency: 'Early Bird Special: 20% off development costs this month!'
  },

  'ecommerce-solutions': {
    title: 'E-Commerce Solutions',
    subtitle: 'Complete Online Stores That Drive UK Sales Growth',
    heroDescription: 'Launch and scale your online business with our comprehensive e-commerce solutions. From custom online stores to marketplace integrations, we help UK businesses succeed in the digital marketplace.',
    
    overviewTitle: 'What Are Professional E-Commerce Solutions?',
    overviewDescription: 'Professional e-commerce solutions encompass everything needed to sell products or services online successfully. This includes custom online stores, payment processing, inventory management, order fulfillment, and marketing tools designed to maximize conversions and customer satisfaction.',
    importance: 'UK e-commerce sales reached £99 billion in 2023, representing a massive opportunity for businesses. A professional e-commerce platform not only captures this market but also provides 24/7 sales capability, global reach, and valuable customer data to drive business growth.',
    problems: [
      'Limited sales reach with physical stores only',
      'High overhead costs of traditional retail',
      'Difficulty tracking inventory and customer data',
      'Missing out on the growing online shopping trend',
      'Inability to compete with established online retailers'
    ],
    benefits: [
      '24/7 sales capability increasing revenue potential',
      'Global market reach beyond geographical limitations',
      'Lower operational costs compared to physical stores',
      'Detailed analytics and customer behavior insights',
      'Automated inventory and order management systems'
    ],
    
    processTitle: 'Our E-Commerce Development Process',
    processSubtitle: 'From concept to launch, we build e-commerce solutions that convert visitors into loyal customers.',
    steps: [
      {
        number: 1,
        title: 'Business Analysis',
        description: 'We analyze your products, target market, and competition to create a comprehensive e-commerce strategy tailored to your business goals.',
        duration: '1-2 weeks',
        deliverables: ['Market analysis report', 'E-commerce strategy', 'Platform recommendations', 'Feature requirements']
      },
      {
        number: 2,
        title: 'Design & User Experience',
        description: 'Our designers create conversion-optimized store designs that provide seamless shopping experiences across all devices.',
        duration: '2-3 weeks',
        deliverables: ['Store design mockups', 'User journey optimization', 'Mobile-responsive layouts', 'Checkout flow design']
      },
      {
        number: 3,
        title: 'Development & Integration',
        description: 'We build your e-commerce platform with secure payment processing, inventory management, and third-party integrations.',
        duration: '4-8 weeks',
        deliverables: ['Fully functional online store', 'Payment gateway integration', 'Inventory management system', 'Shipping and tax calculations']
      },
      {
        number: 4,
        title: 'Launch & Optimization',
        description: 'We launch your store with comprehensive testing, SEO optimization, and provide ongoing support for continuous improvement.',
        duration: '1-2 weeks',
        deliverables: ['Store launch', 'SEO optimization', 'Analytics setup', 'Staff training and documentation']
      }
    ],
    
    featuresTitle: 'E-Commerce Platform Features',
    featuresSubtitle: 'Everything you need to run a successful online business, all in one comprehensive solution.',
    features: [
      {
        icon: '🛒',
        title: 'Shopping Cart & Checkout',
        description: 'Optimized shopping cart with secure, streamlined checkout process to minimize abandonment.',
        included: true
      },
      {
        icon: '💳',
        title: 'Payment Processing',
        description: 'Multiple payment gateways including Stripe, PayPal, and UK-specific options like Worldpay.',
        included: true
      },
      {
        icon: '📦',
        title: 'Inventory Management',
        description: 'Real-time stock tracking, low stock alerts, and automated inventory updates.',
        included: true
      },
      {
        icon: '🚚',
        title: 'Shipping Integration',
        description: 'Integration with Royal Mail, DPD, and other UK shipping providers with real-time rates.',
        included: true
      },
      {
        icon: '📊',
        title: 'Sales Analytics',
        description: 'Comprehensive reporting on sales, customers, and product performance.',
        included: true
      },
      {
        icon: '👥',
        title: 'Customer Management',
        description: 'Customer accounts, order history, wishlist, and loyalty program features.',
        included: true
      },
      {
        icon: '📱',
        title: 'Mobile Optimization',
        description: 'Fully responsive design optimized for mobile shopping experiences.',
        included: true
      },
      {
        icon: '🔍',
        title: 'SEO Optimization',
        description: 'Built-in SEO features to improve search engine visibility and organic traffic.',
        included: true
      },
      {
        icon: '🎯',
        title: 'Marketing Automation',
        description: 'Email marketing, abandoned cart recovery, and promotional campaign tools.',
        included: false
      }
    ],
    
    whyChooseTitle: 'Why Choose RayDesign Technologies for E-Commerce?',
    whyChooseSubtitle: 'UK\'s Leading E-Commerce Development Specialists',
    whyChooseDescription: 'We\'ve helped over 300 UK businesses launch successful online stores, generating millions in revenue. Our e-commerce solutions are built for the UK market, with deep understanding of local payment preferences, shipping requirements, and consumer behavior.',
    valuePropositions: [
      {
        icon: '🏆',
        title: 'Proven Track Record',
        description: 'Our e-commerce stores consistently achieve higher conversion rates than industry averages, with many clients seeing 200%+ growth in online sales.'
      },
      {
        icon: '🇬🇧',
        title: 'UK Market Expertise',
        description: 'We understand UK e-commerce regulations, VAT requirements, and consumer preferences, ensuring your store is compliant and optimized for local success.'
      },
      {
        icon: '⚡',
        title: 'Performance Optimized',
        description: 'Our stores are built for speed and reliability, with 99.9% uptime and fast loading times that improve both user experience and search rankings.'
      },
      {
        icon: '🔧',
        title: 'Scalable Solutions',
        description: 'Whether you\'re selling 10 products or 10,000, our e-commerce platforms scale with your business growth without compromising performance.'
      }
    ],
    stats: [
      {
        label: 'Stores Launched',
        value: '300+',
        description: 'Successful e-commerce projects'
      },
      {
        label: 'Average Conversion',
        value: '3.2%',
        description: 'Above industry average'
      },
      {
        label: 'Revenue Generated',
        value: '£50M+',
        description: 'For our clients combined'
      }
    ],
    
    projectsTitle: 'Featured E-Commerce Projects',
    projectsSubtitle: 'See how we\'ve helped UK businesses build thriving online stores that drive significant revenue growth.',
    projects: [
      {
        id: 'fashion-store',
        title: 'Fashion E-Commerce Store',
        client: 'StyleHub UK',
        description: 'Complete fashion e-commerce platform with size guides, virtual try-on, and social shopping features.',
        image: '👗',
        tags: ['Fashion', 'Virtual Try-On', 'Social Commerce', 'Size Guide'],
        results: [
          { metric: 'Monthly Revenue', value: '£250K+' },
          { metric: 'Conversion Rate', value: '4.2%' }
        ],
        caseStudyUrl: '/portfolio/stylehub-ecommerce'
      },
      {
        id: 'electronics-store',
        title: 'Electronics Marketplace',
        client: 'TechMart UK',
        description: 'Multi-vendor electronics marketplace with advanced filtering, comparison tools, and warranty management.',
        image: '📱',
        tags: ['Electronics', 'Multi-vendor', 'Comparison Tools', 'Warranty System'],
        results: [
          { metric: 'Vendors', value: '150+' },
          { metric: 'Monthly Orders', value: '5K+' }
        ],
        caseStudyUrl: '/portfolio/techmart-marketplace'
      },
      {
        id: 'food-delivery',
        title: 'Gourmet Food Store',
        client: 'Artisan Foods UK',
        description: 'Specialty food e-commerce with subscription boxes, recipe integration, and temperature-controlled shipping.',
        image: '🍯',
        tags: ['Food & Beverage', 'Subscriptions', 'Recipe Integration', 'Specialized Shipping'],
        results: [
          { metric: 'Subscription Growth', value: '+300%' },
          { metric: 'Customer Retention', value: '85%' }
        ],
        caseStudyUrl: '/portfolio/artisan-foods'
      }
    ],
    
    ctaTitle: 'Ready to Launch Your Online Store?',
    ctaSubtitle: 'Get Your Free E-Commerce Strategy Consultation',
    ctaDescription: 'Join hundreds of successful UK businesses selling online. Our e-commerce experts will help you build a store that converts visitors into customers and drives sustainable growth.',
    primaryCTA: {
      text: 'Start My Online Store',
      href: '#contact'
    },
    secondaryCTA: {
      text: 'View E-Commerce Portfolio',
      href: '/portfolio?category=ecommerce'
    },
    ctaBenefits: [
      'Free e-commerce strategy consultation and competitor analysis',
      'Custom store proposal with ROI projections',
      'Free SSL certificate and security setup',
      '3 months of free hosting and maintenance'
    ],
    urgency: 'Black Friday Special: 30% off e-commerce development!'
  },

  'seo-services': {
    title: 'SEO Services',
    subtitle: 'Strategic SEO Services to Dominate Search Rankings in the UK',
    heroDescription: 'Boost your online visibility and drive organic traffic with our comprehensive SEO services. We help UK businesses rank higher on Google and attract more qualified leads through proven search engine optimization strategies.',
    
    overviewTitle: 'What Are Professional SEO Services?',
    overviewDescription: 'Professional SEO services involve optimizing your website and online presence to rank higher in search engine results. This includes technical optimization, content strategy, link building, and ongoing monitoring to ensure sustainable growth in organic search traffic.',
    importance: 'With 93% of online experiences beginning with a search engine, SEO is crucial for business success. Higher search rankings lead to increased visibility, more qualified traffic, and ultimately more customers for your business.',
    problems: [
      'Low visibility in search results losing potential customers',
      'Competitors outranking you for important keywords',
      'Technical issues preventing search engines from indexing your site',
      'Lack of local search presence for location-based businesses',
      'Declining organic traffic and lead generation'
    ],
    benefits: [
      'Higher search engine rankings for targeted keywords',
      'Increased organic traffic and qualified leads',
      'Better local search visibility for UK customers',
      'Improved website performance and user experience',
      'Long-term sustainable growth in online presence'
    ],
    
    processTitle: 'Our Proven SEO Process',
    processSubtitle: 'A data-driven approach that delivers measurable results and sustainable growth.',
    steps: [
      {
        number: 1,
        title: 'SEO Audit & Analysis',
        description: 'Comprehensive analysis of your current SEO performance, technical issues, and competitive landscape to identify opportunities.',
        duration: '1 week',
        deliverables: ['Technical SEO audit', 'Keyword research report', 'Competitor analysis', 'SEO strategy roadmap']
      },
      {
        number: 2,
        title: 'On-Page Optimization',
        description: 'Optimize your website content, meta tags, internal linking, and technical elements for better search engine visibility.',
        duration: '2-3 weeks',
        deliverables: ['Optimized page content', 'Meta tag optimization', 'Internal linking strategy', 'Technical fixes implementation']
      },
      {
        number: 3,
        title: 'Content & Link Building',
        description: 'Create high-quality content and build authoritative backlinks to improve your domain authority and search rankings.',
        duration: 'Ongoing',
        deliverables: ['Content calendar', 'High-quality backlinks', 'Local citations', 'Content optimization']
      },
      {
        number: 4,
        title: 'Monitoring & Reporting',
        description: 'Continuous monitoring of rankings, traffic, and performance with detailed monthly reports and strategy adjustments.',
        duration: 'Ongoing',
        deliverables: ['Monthly SEO reports', 'Ranking tracking', 'Traffic analysis', 'Strategy refinements']
      }
    ],
    
    featuresTitle: 'Comprehensive SEO Services',
    featuresSubtitle: 'Everything you need to dominate search results and drive organic growth.',
    features: [
      {
        icon: '🔍',
        title: 'Keyword Research',
        description: 'In-depth keyword analysis to target the most valuable search terms for your business.',
        included: true
      },
      {
        icon: '⚙️',
        title: 'Technical SEO',
        description: 'Website optimization for speed, mobile-friendliness, and search engine crawlability.',
        included: true
      },
      {
        icon: '📝',
        title: 'Content Optimization',
        description: 'SEO-optimized content creation and existing content improvement for better rankings.',
        included: true
      },
      {
        icon: '🔗',
        title: 'Link Building',
        description: 'High-quality backlink acquisition from authoritative UK websites and directories.',
        included: true
      },
      {
        icon: '📍',
        title: 'Local SEO',
        description: 'Google My Business optimization and local citation building for location-based searches.',
        included: true
      },
      {
        icon: '📊',
        title: 'Analytics & Reporting',
        description: 'Detailed monthly reports with rankings, traffic, and ROI analysis.',
        included: true
      },
      {
        icon: '🏆',
        title: 'Competitor Analysis',
        description: 'Ongoing monitoring of competitor strategies and identification of new opportunities.',
        included: true
      },
      {
        icon: '📱',
        title: 'Mobile SEO',
        description: 'Mobile-first optimization ensuring your site performs well on all devices.',
        included: true
      },
      {
        icon: '🎯',
        title: 'PPC Integration',
        description: 'Coordinated SEO and PPC strategies for maximum search visibility.',
        included: false
      }
    ],
    
    whyChooseTitle: 'Why Choose RayDesign Technologies for SEO?',
    whyChooseSubtitle: 'UK\'s Most Trusted SEO Specialists',
    whyChooseDescription: 'Our SEO team has helped over 400 UK businesses achieve first-page rankings and significant organic growth. We use white-hat techniques and stay updated with the latest Google algorithm changes to ensure sustainable results.',
    valuePropositions: [
      {
        icon: '📈',
        title: 'Proven Results',
        description: 'Our clients see an average of 150% increase in organic traffic within 6 months, with many achieving first-page rankings for competitive keywords.'
      },
      {
        icon: '🇬🇧',
        title: 'UK Market Focus',
        description: 'We understand UK search behavior, local SEO requirements, and have strong relationships with UK-based websites for quality link building.'
      },
      {
        icon: '🔬',
        title: 'Data-Driven Approach',
        description: 'Every SEO decision is backed by data analysis, ensuring we focus on strategies that deliver the highest ROI for your business.'
      },
      {
        icon: '🛡️',
        title: 'White-Hat Techniques',
        description: 'We use only ethical, Google-approved SEO techniques that provide sustainable long-term results without risk of penalties.'
      }
    ],
    stats: [
      {
        label: 'Clients Ranked #1',
        value: '250+',
        description: 'First-page achievements'
      },
      {
        label: 'Average Traffic Increase',
        value: '+150%',
        description: 'Within 6 months'
      },
      {
        label: 'Keywords Ranked',
        value: '10K+',
        description: 'Top 10 positions achieved'
      }
    ],
    
    projectsTitle: 'Featured SEO Success Stories',
    projectsSubtitle: 'See how our SEO strategies have transformed UK businesses\' online visibility and growth.',
    projects: [
      {
        id: 'law-firm-seo',
        title: 'Law Firm SEO Campaign',
        client: 'Legal Partners UK',
        description: 'Comprehensive SEO strategy for a Manchester law firm, achieving first-page rankings for competitive legal keywords.',
        image: '⚖️',
        tags: ['Legal SEO', 'Local SEO', 'Content Marketing', 'Link Building'],
        results: [
          { metric: 'Organic Traffic', value: '+300%' },
          { metric: 'Lead Generation', value: '+250%' }
        ],
        caseStudyUrl: '/portfolio/legal-partners-seo'
      },
      {
        id: 'ecommerce-seo',
        title: 'E-Commerce SEO Growth',
        client: 'HomeDecor UK',
        description: 'SEO optimization for an online home decor store, focusing on product pages and category optimization.',
        image: '🏠',
        tags: ['E-Commerce SEO', 'Product Optimization', 'Technical SEO', 'Content Strategy'],
        results: [
          { metric: 'Organic Revenue', value: '+400%' },
          { metric: 'Product Page Rankings', value: '500+ Top 10' }
        ],
        caseStudyUrl: '/portfolio/homedecor-seo'
      },
      {
        id: 'healthcare-seo',
        title: 'Healthcare Practice SEO',
        client: 'WellnessCare London',
        description: 'Local SEO campaign for a healthcare practice, dominating local search results across London.',
        image: '🏥',
        tags: ['Healthcare SEO', 'Local SEO', 'Google My Business', 'Reputation Management'],
        results: [
          { metric: 'Local Rankings', value: '#1 in 15 areas' },
          { metric: 'Appointment Bookings', value: '+180%' }
        ],
        caseStudyUrl: '/portfolio/wellnesscare-seo'
      }
    ],
    
    ctaTitle: 'Ready to Dominate Search Results?',
    ctaSubtitle: 'Get Your Free SEO Audit Today',
    ctaDescription: 'Discover exactly what\'s holding your website back from ranking higher. Our comprehensive SEO audit reveals opportunities to outrank your competitors and drive more organic traffic.',
    primaryCTA: {
      text: 'Get Free SEO Audit',
      href: '#contact'
    },
    secondaryCTA: {
      text: 'View SEO Case Studies',
      href: '/portfolio?category=seo'
    },
    ctaBenefits: [
      'Comprehensive 50-point SEO audit worth £500',
      'Competitor analysis and keyword opportunities',
      'Custom SEO strategy proposal within 48 hours',
      'No obligation consultation with SEO experts'
    ],
    urgency: 'Limited Time: Free 3-month SEO monitoring included!'
  },

  'ppc-advertising': {
    title: 'PPC Advertising',
    subtitle: 'High-Converting PPC Campaigns That Maximize UK ROI',
    heroDescription: 'Drive immediate results with expertly managed PPC campaigns. Our certified Google Ads specialists help UK businesses generate qualified leads and sales through strategic pay-per-click advertising.',
    
    overviewTitle: 'What Is Professional PPC Advertising?',
    overviewDescription: 'Professional PPC (Pay-Per-Click) advertising involves creating and managing targeted ad campaigns on platforms like Google Ads, Bing Ads, and social media. It provides immediate visibility for your business and allows precise targeting of potential customers based on their search intent and demographics.',
    importance: 'PPC advertising offers immediate results and complete control over your marketing budget. With proper management, businesses can achieve ROI of 200-800%, making it one of the most effective digital marketing channels for driving qualified traffic and conversions.',
    problems: [
      'Wasting budget on irrelevant clicks and poor targeting',
      'Low conversion rates from PPC traffic',
      'Competing against larger budgets without strategy',
      'Lack of expertise in campaign optimization',
      'Difficulty tracking ROI and campaign performance'
    ],
    benefits: [
      'Immediate visibility in search results and social feeds',
      'Precise targeting of ideal customers and demographics',
      'Complete control over budget and spending',
      'Detailed tracking and ROI measurement',
      'Quick testing and optimization of marketing messages'
    ],
    
    processTitle: 'Our PPC Campaign Management Process',
    processSubtitle: 'A systematic approach to PPC that maximizes ROI and minimizes wasted spend.',
    steps: [
      {
        number: 1,
        title: 'Strategy & Setup',
        description: 'We analyze your business goals, target audience, and competition to create a comprehensive PPC strategy and campaign structure.',
        duration: '1 week',
        deliverables: ['PPC strategy document', 'Keyword research', 'Campaign structure', 'Landing page recommendations']
      },
      {
        number: 2,
        title: 'Campaign Creation',
        description: 'Our certified specialists create optimized campaigns with compelling ad copy, precise targeting, and conversion tracking setup.',
        duration: '1-2 weeks',
        deliverables: ['Google Ads campaigns', 'Ad copy variations', 'Targeting setup', 'Conversion tracking implementation']
      },
      {
        number: 3,
        title: 'Launch & Optimization',
        description: 'We launch campaigns with careful monitoring and continuous optimization based on performance data and conversion metrics.',
        duration: 'Ongoing',
        deliverables: ['Campaign launch', 'Daily monitoring', 'Bid optimization', 'Ad copy testing']
      },
      {
        number: 4,
        title: 'Reporting & Scaling',
        description: 'Detailed performance reporting with insights and recommendations for scaling successful campaigns and improving ROI.',
        duration: 'Monthly',
        deliverables: ['Performance reports', 'ROI analysis', 'Scaling recommendations', 'Strategy refinements']
      }
    ],
    
    featuresTitle: 'Comprehensive PPC Management Services',
    featuresSubtitle: 'Full-service PPC management covering all major advertising platforms and campaign types.',
    features: [
      {
        icon: '🎯',
        title: 'Google Ads Management',
        description: 'Expert management of Search, Display, Shopping, and YouTube advertising campaigns.',
        included: true
      },
      {
        icon: '📊',
        title: 'Keyword Research',
        description: 'In-depth keyword analysis to identify high-converting, cost-effective search terms.',
        included: true
      },
      {
        icon: '✍️',
        title: 'Ad Copy Creation',
        description: 'Compelling ad copy that drives clicks and conversions, with continuous A/B testing.',
        included: true
      },
      {
        icon: '🎨',
        title: 'Landing Page Optimization',
        description: 'Landing page recommendations and optimization to improve conversion rates.',
        included: true
      },
      {
        icon: '📱',
        title: 'Mobile Campaign Optimization',
        description: 'Mobile-specific campaigns and optimizations for smartphone and tablet users.',
        included: true
      },
      {
        icon: '🛒',
        title: 'Shopping Campaigns',
        description: 'Google Shopping campaign setup and optimization for e-commerce businesses.',
        included: true
      },
      {
        icon: '📈',
        title: 'Conversion Tracking',
        description: 'Comprehensive tracking setup to measure ROI and campaign effectiveness.',
        included: true
      },
      {
        icon: '🔄',
        title: 'Remarketing Campaigns',
        description: 'Targeted campaigns to re-engage previous website visitors and increase conversions.',
        included: true
      },
      {
        icon: '📺',
        title: 'Video Advertising',
        description: 'YouTube and video advertising campaigns for brand awareness and engagement.',
        included: false
      }
    ],
    
    whyChooseTitle: 'Why Choose RayDesign Technologies for PPC?',
    whyChooseSubtitle: 'UK\'s Premier Google Ads Certified Agency',
    whyChooseDescription: 'Our PPC team holds advanced Google Ads certifications and has managed over £5 million in ad spend for UK businesses. We combine technical expertise with deep understanding of UK market dynamics to deliver exceptional ROI.',
    valuePropositions: [
      {
        icon: '🏅',
        title: 'Google Premier Partner',
        description: 'We\'re a certified Google Premier Partner with proven expertise in managing high-performance campaigns across all Google Ads platforms.'
      },
      {
        icon: '💰',
        title: 'Proven ROI Results',
        description: 'Our clients achieve an average ROI of 400% on their PPC campaigns, with many seeing returns of 600-800% within the first 6 months.'
      },
      {
        icon: '🔬',
        title: 'Data-Driven Optimization',
        description: 'We use advanced analytics and machine learning tools to continuously optimize campaigns for maximum performance and cost efficiency.'
      },
      {
        icon: '🇬🇧',
        title: 'UK Market Expertise',
        description: 'Deep understanding of UK consumer behavior, seasonal trends, and local competition ensures your campaigns resonate with your target audience.'
      }
    ],
    stats: [
      {
        label: 'Ad Spend Managed',
        value: '£5M+',
        description: 'Successfully managed budget'
      },
      {
        label: 'Average ROI',
        value: '400%',
        description: 'Return on ad spend'
      },
      {
        label: 'Campaigns Optimized',
        value: '1000+',
        description: 'High-performing campaigns'
      }
    ],
    
    projectsTitle: 'Featured PPC Success Stories',
    projectsSubtitle: 'Discover how our PPC expertise has driven exceptional results for UK businesses across various industries.',
    projects: [
      {
        id: 'saas-ppc',
        title: 'SaaS Lead Generation',
        client: 'CloudTech Solutions',
        description: 'B2B PPC campaign for a UK SaaS company, focusing on high-value lead generation and trial conversions.',
        image: '☁️',
        tags: ['B2B PPC', 'Lead Generation', 'SaaS Marketing', 'Conversion Optimization'],
        results: [
          { metric: 'Cost per Lead', value: '-60%' },
          { metric: 'Trial Conversions', value: '+350%' }
        ],
        caseStudyUrl: '/portfolio/cloudtech-ppc'
      },
      {
        id: 'retail-ppc',
        title: 'E-Commerce Shopping Campaigns',
        client: 'Fashion Forward UK',
        description: 'Google Shopping and Search campaigns for a fashion retailer, maximizing ROAS during peak seasons.',
        image: '👕',
        tags: ['Google Shopping', 'E-Commerce', 'Seasonal Campaigns', 'ROAS Optimization'],
        results: [
          { metric: 'ROAS', value: '650%' },
          { metric: 'Revenue Growth', value: '+280%' }
        ],
        caseStudyUrl: '/portfolio/fashion-forward-ppc'
      },
      {
        id: 'local-ppc',
        title: 'Local Service Business',
        client: 'Elite Plumbing London',
        description: 'Local PPC campaign for a London plumbing service, targeting emergency and scheduled services.',
        image: '🔧',
        tags: ['Local PPC', 'Service Business', 'Emergency Services', 'Geographic Targeting'],
        results: [
          { metric: 'Call Volume', value: '+200%' },
          { metric: 'Cost per Conversion', value: '-45%' }
        ],
        caseStudyUrl: '/portfolio/elite-plumbing-ppc'
      }
    ],
    
    ctaTitle: 'Ready to Maximize Your PPC ROI?',
    ctaSubtitle: 'Get Your Free PPC Account Audit',
    ctaDescription: 'Discover how much money you could be saving and earning with optimized PPC campaigns. Our free audit reveals opportunities to improve your ROI immediately.',
    primaryCTA: {
      text: 'Get Free PPC Audit',
      href: '#contact'
    },
    secondaryCTA: {
      text: 'View PPC Case Studies',
      href: '/portfolio?category=ppc'
    },
    ctaBenefits: [
      'Free Google Ads account audit worth £300',
      'ROI improvement recommendations',
      'Custom PPC strategy proposal',
      'No commitment consultation with PPC experts'
    ],
    urgency: 'New Client Special: First month management fee waived!'
  },

  'social-media-marketing': {
    title: 'Social Media Marketing',
    subtitle: 'Engaging Social Media Strategies That Build UK Brand Communities',
    heroDescription: 'Build meaningful connections with your audience through strategic social media marketing. We help UK businesses grow their brand presence, engage customers, and drive conversions across all major social platforms.',
    
    overviewTitle: 'What Is Professional Social Media Marketing?',
    overviewDescription: 'Professional social media marketing involves creating and executing strategic campaigns across social platforms to build brand awareness, engage with customers, and drive business growth. It includes content creation, community management, paid advertising, and performance analysis.',
    importance: 'With 45 million UK social media users spending an average of 2 hours daily on social platforms, social media marketing is essential for reaching and engaging your target audience where they spend their time.',
    problems: [
      'Low engagement and follower growth on social platforms',
      'Inconsistent brand messaging across different channels',
      'Difficulty creating content that resonates with audience',
      'Time-consuming management of multiple social accounts',
      'Inability to measure ROI from social media efforts'
    ],
    benefits: [
      'Increased brand awareness and recognition',
      'Higher customer engagement and loyalty',
      'Direct communication channel with customers',
      'Cost-effective advertising with precise targeting',
      'Valuable customer insights and feedback'
    ],
    
    processTitle: 'Our Social Media Marketing Process',
    processSubtitle: 'A strategic approach that builds authentic connections and drives measurable business results.',
    steps: [
      {
        number: 1,
        title: 'Strategy Development',
        description: 'We analyze your brand, audience, and competitors to create a comprehensive social media strategy aligned with your business goals.',
        duration: '1-2 weeks',
        deliverables: ['Social media strategy', 'Audience analysis', 'Content pillars', 'Platform recommendations']
      },
      {
        number: 2,
        title: 'Content Creation',
        description: 'Our creative team produces engaging, on-brand content including graphics, videos, and copy tailored for each platform.',
        duration: 'Ongoing',
        deliverables: ['Content calendar', 'Visual assets', 'Video content', 'Copywriting']
      },
      {
        number: 3,
        title: 'Community Management',
        description: 'Active management of your social accounts including posting, responding to comments, and engaging with your community.',
        duration: 'Daily',
        deliverables: ['Daily posting', 'Comment management', 'Community engagement', 'Customer service']
      },
      {
        number: 4,
        title: 'Analytics & Optimization',
        description: 'Continuous monitoring and analysis of performance metrics with monthly reports and strategy refinements.',
        duration: 'Monthly',
        deliverables: ['Performance reports', 'Audience insights', 'Strategy adjustments', 'Growth recommendations']
      }
    ],
    
    featuresTitle: 'Complete Social Media Management',
    featuresSubtitle: 'Full-service social media marketing covering strategy, content, and community management.',
    features: [
      {
        icon: '📱',
        title: 'Multi-Platform Management',
        description: 'Expert management of Facebook, Instagram, Twitter, LinkedIn, and TikTok accounts.',
        included: true
      },
      {
        icon: '🎨',
        title: 'Content Creation',
        description: 'Custom graphics, videos, and written content designed for each platform and audience.',
        included: true
      },
      {
        icon: '📅',
        title: 'Content Calendar',
        description: 'Strategic content planning and scheduling to maintain consistent brand presence.',
        included: true
      },
      {
        icon: '💬',
        title: 'Community Management',
        description: 'Active engagement with followers, responding to comments and messages promptly.',
        included: true
      },
      {
        icon: '🎯',
        title: 'Social Media Advertising',
        description: 'Targeted paid campaigns to reach new audiences and drive specific business objectives.',
        included: true
      },
      {
        icon: '📊',
        title: 'Analytics & Reporting',
        description: 'Detailed monthly reports with insights on reach, engagement, and ROI.',
        included: true
      },
      {
        icon: '🤝',
        title: 'Influencer Partnerships',
        description: 'Identification and management of influencer collaborations for expanded reach.',
        included: true
      },
      {
        icon: '🏆',
        title: 'Reputation Management',
        description: 'Monitoring and managing your brand\'s online reputation across social platforms.',
        included: true
      },
      {
        icon: '🎬',
        title: 'Video Production',
        description: 'Professional video content creation including reels, stories, and promotional videos.',
        included: false
      }
    ],
    
    whyChooseTitle: 'Why Choose RayDesign Technologies for Social Media?',
    whyChooseSubtitle: 'UK\'s Most Creative Social Media Marketing Agency',
    whyChooseDescription: 'Our social media team combines creative expertise with data-driven strategies to build engaged communities for UK brands. We\'ve helped over 200 businesses grow their social presence and drive real business results.',
    valuePropositions: [
      {
        icon: '🎨',
        title: 'Creative Excellence',
        description: 'Our award-winning creative team produces thumb-stopping content that stands out in crowded social feeds and drives engagement.'
      },
      {
        icon: '📈',
        title: 'Growth-Focused Strategy',
        description: 'We don\'t just post content - we create strategic campaigns that grow your following, increase engagement, and drive conversions.'
      },
      {
        icon: '🇬🇧',
        title: 'UK Culture Expertise',
        description: 'Deep understanding of UK social media trends, cultural nuances, and platform preferences ensures your content resonates with local audiences.'
      },
      {
        icon: '⚡',
        title: 'Rapid Response',
        description: 'Our team monitors your accounts throughout UK business hours, ensuring quick responses to customer inquiries and trending opportunities.'
      }
    ],
    stats: [
      {
        label: 'Brands Managed',
        value: '200+',
        description: 'Successful social campaigns'
      },
      {
        label: 'Average Engagement Growth',
        value: '+180%',
        description: 'Within 6 months'
      },
      {
        label: 'Content Pieces Created',
        value: '50K+',
        description: 'High-performing posts'
      }
    ],
    
    projectsTitle: 'Featured Social Media Success Stories',
    projectsSubtitle: 'See how our creative social media strategies have transformed UK brands\' online presence and community engagement.',
    projects: [
      {
        id: 'restaurant-social',
        title: 'Restaurant Chain Campaign',
        client: 'Taste of Britain',
        description: 'Social media campaign for a UK restaurant chain, focusing on food photography and local community engagement.',
        image: '🍽️',
        tags: ['Food & Beverage', 'Instagram Marketing', 'Local Engagement', 'User-Generated Content'],
        results: [
          { metric: 'Follower Growth', value: '+250%' },
          { metric: 'Restaurant Visits', value: '+40%' }
        ],
        caseStudyUrl: '/portfolio/taste-of-britain-social'
      },
      {
        id: 'fashion-social',
        title: 'Fashion Brand Growth',
        client: 'Urban Style UK',
        description: 'Instagram and TikTok campaign for a fashion brand, leveraging influencer partnerships and user-generated content.',
        image: '👗',
        tags: ['Fashion', 'Influencer Marketing', 'TikTok', 'User-Generated Content'],
        results: [
          { metric: 'Instagram Followers', value: '+400%' },
          { metric: 'Online Sales', value: '+120%' }
        ],
        caseStudyUrl: '/portfolio/urban-style-social'
      },
      {
        id: 'b2b-social',
        title: 'B2B LinkedIn Strategy',
        client: 'TechConsult UK',
        description: 'LinkedIn-focused campaign for a B2B consultancy, establishing thought leadership and generating qualified leads.',
        image: '💼',
        tags: ['B2B Marketing', 'LinkedIn', 'Thought Leadership', 'Lead Generation'],
        results: [
          { metric: 'LinkedIn Connections', value: '+300%' },
          { metric: 'Qualified Leads', value: '+150%' }
        ],
        caseStudyUrl: '/portfolio/techconsult-linkedin'
      }
    ],
    
    ctaTitle: 'Ready to Build Your Social Community?',
    ctaSubtitle: 'Get Your Free Social Media Strategy Session',
    ctaDescription: 'Transform your social media presence with strategies that engage your audience and drive business growth. Our social media experts will create a custom plan for your brand.',
    primaryCTA: {
      text: 'Start Social Strategy',
      href: '#contact'
    },
    secondaryCTA: {
      text: 'View Social Portfolio',
      href: '/portfolio?category=social'
    },
    ctaBenefits: [
      'Free social media audit and strategy session',
      'Custom content calendar for your first month',
      'Competitor analysis and opportunity identification',
      'No commitment consultation with social experts'
    ],
    urgency: 'Spring Launch Special: First month of content creation free!'
  },

  'ui-ux-design': {
    title: 'UI/UX Design',
    subtitle: 'User-Centered Design That Converts Visitors Into Customers',
    heroDescription: 'Create exceptional user experiences that delight customers and drive conversions. Our UI/UX design services help UK businesses build intuitive, beautiful interfaces that users love to interact with.',
    
    overviewTitle: 'What Is Professional UI/UX Design?',
    overviewDescription: 'Professional UI/UX design combines user interface (UI) design with user experience (UX) research to create digital products that are both visually appealing and highly functional. It involves understanding user behavior, creating intuitive navigation, and designing interfaces that guide users toward desired actions.',
    importance: 'Good UI/UX design can increase conversion rates by up to 200% and customer satisfaction by 16%. In today\'s competitive digital landscape, exceptional user experience is what differentiates successful businesses from their competitors.',
    problems: [
      'High bounce rates due to poor user experience',
      'Low conversion rates from website visitors',
      'Confusing navigation that frustrates users',
      'Mobile experience that doesn\'t match desktop quality',
      'Outdated design that doesn\'t reflect brand quality'
    ],
    benefits: [
      'Improved user satisfaction and engagement',
      'Higher conversion rates and sales',
      'Reduced customer support inquiries',
      'Better brand perception and trust',
      'Competitive advantage in the marketplace'
    ],
    
    processTitle: 'Our UI/UX Design Process',
    processSubtitle: 'A user-centered approach that creates designs based on real user needs and behaviors.',
    steps: [
      {
        number: 1,
        title: 'Research & Discovery',
        description: 'We conduct user research, analyze your current design, and understand your business goals to inform our design strategy.',
        duration: '1-2 weeks',
        deliverables: ['User research report', 'Competitive analysis', 'User personas', 'Design requirements']
      },
      {
        number: 2,
        title: 'Information Architecture',
        description: 'We create the structural foundation of your design, including user flows, sitemaps, and wireframes.',
        duration: '1-2 weeks',
        deliverables: ['User flow diagrams', 'Site architecture', 'Wireframes', 'Content strategy']
      },
      {
        number: 3,
        title: 'Visual Design',
        description: 'Our designers create beautiful, on-brand interfaces that provide exceptional user experiences across all devices.',
        duration: '2-4 weeks',
        deliverables: ['Visual design mockups', 'Design system', 'Interactive prototypes', 'Mobile designs']
      },
      {
        number: 4,
        title: 'Testing & Refinement',
        description: 'We test designs with real users and refine based on feedback to ensure optimal usability and conversion rates.',
        duration: '1-2 weeks',
        deliverables: ['Usability testing results', 'Design refinements', 'Final design files', 'Implementation guidelines']
      }
    ],
    
    featuresTitle: 'Comprehensive UI/UX Design Services',
    featuresSubtitle: 'Complete design solutions from research to implementation, focused on user needs and business goals.',
    features: [
      {
        icon: '🔍',
        title: 'User Research',
        description: 'In-depth research to understand your users\' needs, behaviors, and pain points.',
        included: true
      },
      {
        icon: '🗺️',
        title: 'User Journey Mapping',
        description: 'Detailed mapping of user interactions to identify optimization opportunities.',
        included: true
      },
      {
        icon: '📱',
        title: 'Responsive Design',
        description: 'Designs that work perfectly across all devices and screen sizes.',
        included: true
      },
      {
        icon: '🎨',
        title: 'Visual Design',
        description: 'Beautiful, on-brand interfaces that reflect your company\'s personality and values.',
        included: true
      },
      {
        icon: '🔄',
        title: 'Interactive Prototypes',
        description: 'Clickable prototypes that demonstrate functionality before development begins.',
        included: true
      },
      {
        icon: '📊',
        title: 'Usability Testing',
        description: 'Testing with real users to validate design decisions and identify improvements.',
        included: true
      },
      {
        icon: '🎯',
        title: 'Conversion Optimization',
        description: 'Design elements specifically optimized to increase conversion rates.',
        included: true
      },
      {
        icon: '📚',
        title: 'Design System',
        description: 'Comprehensive design system ensuring consistency across all touchpoints.',
        included: true
      },
      {
        icon: '♿',
        title: 'Accessibility Design',
        description: 'WCAG-compliant designs ensuring accessibility for all users.',
        included: false
      }
    ],
    
    whyChooseTitle: 'Why Choose RayDesign Technologies for UI/UX?',
    whyChooseSubtitle: 'UK\'s Leading User Experience Design Experts',
    whyChooseDescription: 'Our UI/UX team combines creative excellence with data-driven insights to create designs that not only look stunning but also drive real business results. We\'ve designed award-winning interfaces for over 300 UK businesses.',
    valuePropositions: [
      {
        icon: '🏆',
        title: 'Award-Winning Design',
        description: 'Our designs have won multiple industry awards and consistently achieve higher conversion rates than industry averages.'
      },
      {
        icon: '🔬',
        title: 'Research-Driven Approach',
        description: 'Every design decision is backed by user research and data analysis, ensuring designs that truly meet user needs.'
      },
      {
        icon: '🇬🇧',
        title: 'UK User Expertise',
        description: 'Deep understanding of UK user preferences, accessibility requirements, and cultural nuances in digital design.'
      },
      {
        icon: '⚡',
        title: 'Rapid Iteration',
        description: 'Our agile design process allows for quick iterations and refinements based on feedback and testing results.'
      }
    ],
    stats: [
      {
        label: 'Designs Created',
        value: '300+',
        description: 'Successful UI/UX projects'
      },
      {
        label: 'Average Conversion Increase',
        value: '+150%',
        description: 'After redesign'
      },
      {
        label: 'User Satisfaction',
        value: '94%',
        description: 'Average usability score'
      }
    ],
    
    projectsTitle: 'Featured UI/UX Design Projects',
    projectsSubtitle: 'See how our user-centered design approach has transformed digital experiences for UK businesses.',
    projects: [
      {
        id: 'fintech-app',
        title: 'FinTech Mobile App',
        client: 'MoneyWise UK',
        description: 'Complete UI/UX redesign of a financial management app, focusing on simplicity and trust-building.',
        image: '💰',
        tags: ['FinTech', 'Mobile App', 'Financial Services', 'Trust Design'],
        results: [
          { metric: 'User Engagement', value: '+200%' },
          { metric: 'App Store Rating', value: '4.8/5' }
        ],
        caseStudyUrl: '/portfolio/moneywise-app'
      },
      {
        id: 'healthcare-portal',
        title: 'Healthcare Patient Portal',
        client: 'HealthConnect UK',
        description: 'Patient portal redesign focusing on accessibility, ease of use, and appointment management.',
        image: '🏥',
        tags: ['Healthcare', 'Patient Portal', 'Accessibility', 'User Research'],
        results: [
          { metric: 'Task Completion Rate', value: '+85%' },
          { metric: 'Support Tickets', value: '-60%' }
        ],
        caseStudyUrl: '/portfolio/healthconnect-portal'
      },
      {
        id: 'ecommerce-redesign',
        title: 'E-Commerce Platform Redesign',
        client: 'ShopSmart UK',
        description: 'Complete e-commerce platform redesign with focus on mobile experience and conversion optimization.',
        image: '🛍️',
        tags: ['E-Commerce', 'Mobile First', 'Conversion Optimization', 'User Testing'],
        results: [
          { metric: 'Mobile Conversions', value: '+180%' },
          { metric: 'Cart Abandonment', value: '-40%' }
        ],
        caseStudyUrl: '/portfolio/shopsmart-redesign'
      }
    ],
    
    ctaTitle: 'Ready to Transform Your User Experience?',
    ctaSubtitle: 'Get Your Free UX Audit Today',
    ctaDescription: 'Discover exactly how your current design is performing and get actionable recommendations to improve user experience and conversion rates.',
    primaryCTA: {
      text: 'Get Free UX Audit',
      href: '#contact'
    },
    secondaryCTA: {
      text: 'View Design Portfolio',
      href: '/portfolio?category=design'
    },
    ctaBenefits: [
      'Comprehensive UX audit worth £400',
      'User journey analysis and recommendations',
      'Conversion optimization opportunities',
      'No obligation consultation with UX experts'
    ],
    urgency: 'Design Week Special: Free usability testing session included!'
  },

  'branding-identity': {
    title: 'Branding & Identity',
    subtitle: 'Distinctive Brand Identities That Resonate With UK Audiences',
    heroDescription: 'Build a powerful brand that stands out in the competitive UK market. Our branding experts create memorable identities that connect with your audience and drive business growth.',
    
    overviewTitle: 'What Is Professional Branding & Identity?',
    overviewDescription: 'Professional branding and identity design involves creating a cohesive visual and verbal identity that represents your business values, personality, and unique value proposition. It includes logo design, color palettes, typography, messaging, and brand guidelines that ensure consistency across all touchpoints.',
    importance: 'Strong branding increases revenue by up to 23% and makes customers 3.5 times more likely to recommend your business. In the competitive UK market, distinctive branding is essential for building trust, recognition, and customer loyalty.',
    problems: [
      'Generic or outdated brand identity that doesn\'t stand out',
      'Inconsistent branding across different marketing materials',
      'Lack of clear brand messaging and value proposition',
      'Difficulty attracting and retaining ideal customers',
      'Brand perception that doesn\'t match business quality'
    ],
    benefits: [
      'Distinctive brand identity that stands out from competitors',
      'Consistent brand experience across all touchpoints',
      'Clear brand messaging that resonates with target audience',
      'Increased brand recognition and customer loyalty',
      'Premium positioning that supports higher pricing'
    ],
    
    processTitle: 'Our Brand Development Process',
    processSubtitle: 'A strategic approach that creates authentic brands based on your unique value and audience needs.',
    steps: [
      {
        number: 1,
        title: 'Brand Discovery',
        description: 'We dive deep into your business, values, target audience, and competitive landscape to understand your unique positioning.',
        duration: '1-2 weeks',
        deliverables: ['Brand audit', 'Competitor analysis', 'Target audience research', 'Brand positioning strategy']
      },
      {
        number: 2,
        title: 'Brand Strategy',
        description: 'We develop your brand personality, messaging framework, and visual direction based on discovery insights.',
        duration: '1-2 weeks',
        deliverables: ['Brand strategy document', 'Brand personality', 'Messaging framework', 'Visual direction']
      },
      {
        number: 3,
        title: 'Visual Identity Design',
        description: 'Our designers create your logo, color palette, typography, and visual elements that bring your brand to life.',
        duration: '2-4 weeks',
        deliverables: ['Logo design', 'Color palette', 'Typography system', 'Visual identity elements']
      },
      {
        number: 4,
        title: 'Brand Guidelines',
        description: 'We create comprehensive brand guidelines and apply your new identity across key marketing materials.',
        duration: '1-2 weeks',
        deliverables: ['Brand guidelines document', 'Business card design', 'Letterhead template', 'Digital assets']
      }
    ],
    
    featuresTitle: 'Complete Branding & Identity Services',
    featuresSubtitle: 'Everything you need to build a strong, consistent brand that resonates with your audience.',
    features: [
      {
        icon: '🎨',
        title: 'Logo Design',
        description: 'Custom logo design that captures your brand essence and works across all applications.',
        included: true
      },
      {
        icon: '🎨',
        title: 'Visual Identity System',
        description: 'Complete visual system including colors, typography, and graphic elements.',
        included: true
      },
      {
        icon: '📝',
        title: 'Brand Messaging',
        description: 'Clear, compelling messaging that communicates your value proposition effectively.',
        included: true
      },
      {
        icon: '📚',
        title: 'Brand Guidelines',
        description: 'Comprehensive guidelines ensuring consistent brand application across all materials.',
        included: true
      },
      {
        icon: '💼',
        title: 'Business Stationery',
        description: 'Professional business cards, letterheads, and other essential stationery items.',
        included: true
      },
      {
        icon: '🌐',
        title: 'Digital Brand Assets',
        description: 'Social media templates, email signatures, and other digital brand materials.',
        included: true
      },
      {
        icon: '📦',
        title: 'Packaging Design',
        description: 'Product packaging design that reinforces your brand and attracts customers.',
        included: true
      },
      {
        icon: '🏢',
        title: 'Brand Application',
        description: 'Application of your brand across various touchpoints and marketing materials.',
        included: true
      },
      {
        icon: '📺',
        title: 'Brand Video Production',
        description: 'Professional brand videos that tell your story and engage your audience.',
        included: false
      }
    ],
    
    whyChooseTitle: 'Why Choose RayDesign Technologies for Branding?',
    whyChooseSubtitle: 'UK\'s Most Creative Brand Identity Specialists',
    whyChooseDescription: 'Our branding team has created distinctive identities for over 400 UK businesses, from startups to established enterprises. We combine strategic thinking with creative excellence to build brands that drive real business results.',
    valuePropositions: [
      {
        icon: '🏆',
        title: 'Award-Winning Creativity',
        description: 'Our brand designs have won multiple industry awards and consistently help businesses stand out in competitive markets.'
      },
      {
        icon: '🎯',
        title: 'Strategic Approach',
        description: 'We don\'t just create pretty designs - we develop strategic brand identities that support your business goals and resonate with your target audience.'
      },
      {
        icon: '🇬🇧',
        title: 'UK Market Understanding',
        description: 'Deep knowledge of UK business culture, consumer preferences, and market dynamics ensures your brand connects with local audiences.'
      },
      {
        icon: '🔄',
        title: 'Complete Brand Ecosystem',
        description: 'We create cohesive brand experiences across all touchpoints, from digital to print, ensuring consistent brand recognition.'
      }
    ],
    stats: [
      {
        label: 'Brands Created',
        value: '400+',
        description: 'Successful brand identities'
      },
      {
        label: 'Brand Recognition Increase',
        value: '+180%',
        description: 'Average improvement'
      },
      {
        label: 'Client Satisfaction',
        value: '96%',
        description: 'Happy with final brand'
      }
    ],
    
    projectsTitle: 'Featured Branding Projects',
    projectsSubtitle: 'Discover how our strategic branding approach has transformed businesses and created memorable brand experiences.',
    projects: [
      {
        id: 'tech-startup-brand',
        title: 'Tech Startup Branding',
        client: 'InnovateTech UK',
        description: 'Complete brand identity for a London tech startup, positioning them as innovative leaders in their industry.',
        image: '🚀',
        tags: ['Tech Startup', 'Logo Design', 'Brand Strategy', 'Digital Identity'],
        results: [
          { metric: 'Brand Recognition', value: '+250%' },
          { metric: 'Investment Interest', value: '+150%' }
        ],
        caseStudyUrl: '/portfolio/innovatetech-branding'
      },
      {
        id: 'restaurant-rebrand',
        title: 'Restaurant Chain Rebrand',
        client: 'Artisan Kitchen',
        description: 'Complete rebranding of a UK restaurant chain, focusing on premium positioning and local heritage.',
        image: '🍽️',
        tags: ['Restaurant', 'Rebranding', 'Premium Positioning', 'Heritage Brand'],
        results: [
          { metric: 'Customer Perception', value: '+200%' },
          { metric: 'Average Spend', value: '+35%' }
        ],
        caseStudyUrl: '/portfolio/artisan-kitchen-rebrand'
      },
      {
        id: 'professional-services',
        title: 'Professional Services Brand',
        client: 'Elite Consultancy',
        description: 'Sophisticated brand identity for a management consultancy, emphasizing expertise and trustworthiness.',
        image: '💼',
        tags: ['Professional Services', 'B2B Branding', 'Trust Building', 'Sophisticated Design'],
        results: [
          { metric: 'Client Acquisition', value: '+120%' },
          { metric: 'Premium Pricing', value: '+40%' }
        ],
        caseStudyUrl: '/portfolio/elite-consultancy-brand'
      }
    ],
    
    ctaTitle: 'Ready to Build Your Distinctive Brand?',
    ctaSubtitle: 'Get Your Free Brand Strategy Session',
    ctaDescription: 'Transform your business with a powerful brand identity that connects with your audience and drives growth. Our branding experts will help you stand out in the competitive UK market.',
    primaryCTA: {
      text: 'Start Brand Project',
      href: '#contact'
    },
    secondaryCTA: {
      text: 'View Brand Portfolio',
      href: '/portfolio?category=branding'
    },
    ctaBenefits: [
      'Free brand audit and strategy consultation',
      'Custom brand proposal within 48 hours',
      'Complete brand guidelines included',
      'Unlimited revisions until you\'re satisfied'
    ],
    urgency: 'Brand Launch Special: Free business stationery package included!'
  },

  'ai-solutions': {
    title: 'AI Solutions',
    subtitle: 'Intelligent AI Solutions That Transform UK Business Operations',
    heroDescription: 'Harness the power of artificial intelligence to automate processes, gain insights, and drive innovation. Our AI solutions help UK businesses stay competitive in the digital age with custom machine learning and automation tools.',
    
    overviewTitle: 'What Are Professional AI Solutions?',
    overviewDescription: 'Professional AI solutions involve implementing artificial intelligence and machine learning technologies to solve specific business challenges. This includes chatbots, predictive analytics, process automation, data analysis, and custom AI applications tailored to your industry and business needs.',
    importance: 'AI adoption can increase business productivity by up to 40% and reduce operational costs by 30%. As AI becomes mainstream, businesses that don\'t adopt these technologies risk being left behind by more efficient, data-driven competitors.',
    problems: [
      'Manual processes that consume valuable time and resources',
      'Difficulty extracting insights from large amounts of data',
      'Inconsistent customer service experiences',
      'Inability to predict trends and make data-driven decisions',
      'Repetitive tasks that could be automated for efficiency'
    ],
    benefits: [
      'Automated processes that save time and reduce errors',
      'Data-driven insights for better business decisions',
      '24/7 customer service through intelligent chatbots',
      'Predictive analytics for trend forecasting',
      'Competitive advantage through innovative technology'
    ],
    
    processTitle: 'Our AI Implementation Process',
    processSubtitle: 'A systematic approach that ensures successful AI adoption aligned with your business objectives.',
    steps: [
      {
        number: 1,
        title: 'AI Readiness Assessment',
        description: 'We evaluate your current systems, data quality, and business processes to identify the best AI opportunities for your organization.',
        duration: '1-2 weeks',
        deliverables: ['AI readiness report', 'Opportunity analysis', 'ROI projections', 'Implementation roadmap']
      },
      {
        number: 2,
        title: 'Solution Design',
        description: 'Our AI experts design custom solutions tailored to your specific needs, whether it\'s automation, analytics, or customer service.',
        duration: '2-3 weeks',
        deliverables: ['Technical specifications', 'AI model design', 'Integration plan', 'Success metrics definition']
      },
      {
        number: 3,
        title: 'Development & Training',
        description: 'We develop and train AI models using your data, ensuring they meet your specific requirements and performance standards.',
        duration: '4-8 weeks',
        deliverables: ['Custom AI models', 'Integration with existing systems', 'Performance testing', 'Quality assurance']
      },
      {
        number: 4,
        title: 'Deployment & Optimization',
        description: 'We deploy your AI solution with comprehensive monitoring and continuous optimization to ensure peak performance.',
        duration: '1-2 weeks',
        deliverables: ['Live AI deployment', 'Performance monitoring', 'Staff training', 'Ongoing optimization']
      }
    ],
    
    featuresTitle: 'Comprehensive AI Solutions',
    featuresSubtitle: 'Cutting-edge AI technologies tailored to solve your specific business challenges and drive growth.',
    features: [
      {
        icon: '🤖',
        title: 'Intelligent Chatbots',
        description: 'AI-powered chatbots that provide 24/7 customer service and lead qualification.',
        included: true
      },
      {
        icon: '📊',
        title: 'Predictive Analytics',
        description: 'Machine learning models that forecast trends and support data-driven decisions.',
        included: true
      },
      {
        icon: '🔄',
        title: 'Process Automation',
        description: 'Intelligent automation of repetitive tasks and business processes.',
        included: true
      },
      {
        icon: '🧠',
        title: 'Natural Language Processing',
        description: 'AI that understands and processes human language for content analysis and generation.',
        included: true
      },
      {
        icon: '👁️',
        title: 'Computer Vision',
        description: 'Image and video analysis for quality control, security, and content moderation.',
        included: true
      },
      {
        icon: '🎯',
        title: 'Recommendation Engines',
        description: 'Personalized recommendation systems that increase sales and engagement.',
        included: true
      },
      {
        icon: '📈',
        title: 'Business Intelligence',
        description: 'AI-powered dashboards and reporting for actionable business insights.',
        included: true
      },
      {
        icon: '🔐',
        title: 'Fraud Detection',
        description: 'Machine learning models that identify and prevent fraudulent activities.',
        included: true
      },
      {
        icon: '🎙️',
        title: 'Voice AI Solutions',
        description: 'Voice recognition and synthesis for hands-free interactions and accessibility.',
        included: false
      }
    ],
    
    whyChooseTitle: 'Why Choose RayDesign Technologies for AI?',
    whyChooseSubtitle: 'UK\'s Leading AI Implementation Specialists',
    whyChooseDescription: 'Our AI team combines deep technical expertise with practical business understanding to deliver AI solutions that provide real ROI. We\'ve successfully implemented AI systems for over 100 UK businesses across various industries.',
    valuePropositions: [
      {
        icon: '🎓',
        title: 'Expert AI Team',
        description: 'Our team includes certified AI engineers, data scientists, and machine learning specialists with advanced degrees and industry experience.'
      },
      {
        icon: '🏭',
        title: 'Industry-Specific Solutions',
        description: 'We understand the unique challenges of different industries and create AI solutions tailored to your specific sector and use cases.'
      },
      {
        icon: '🔒',
        title: 'Secure & Compliant',
        description: 'All our AI solutions are built with security and UK data protection regulations in mind, ensuring GDPR compliance and data safety.'
      },
      {
        icon: '📈',
        title: 'Proven ROI',
        description: 'Our AI implementations consistently deliver measurable results, with clients seeing average productivity increases of 35% within 6 months.'
      }
    ],
    stats: [
      {
        label: 'AI Projects Delivered',
        value: '100+',
        description: 'Successful implementations'
      },
      {
        label: 'Average Productivity Gain',
        value: '+35%',
        description: 'Within 6 months'
      },
      {
        label: 'Cost Reduction',
        value: '25%',
        description: 'Average operational savings'
      }
    ],
    
    projectsTitle: 'Featured AI Implementation Projects',
    projectsSubtitle: 'See how our AI solutions have transformed business operations and delivered measurable results for UK companies.',
    projects: [
      {
        id: 'retail-ai',
        title: 'Retail Inventory AI',
        client: 'SmartRetail UK',
        description: 'AI-powered inventory management system with demand forecasting and automated reordering for a UK retail chain.',
        image: '🏪',
        tags: ['Retail AI', 'Inventory Management', 'Demand Forecasting', 'Process Automation'],
        results: [
          { metric: 'Inventory Efficiency', value: '+45%' },
          { metric: 'Cost Reduction', value: '30%' }
        ],
        caseStudyUrl: '/portfolio/smartretail-ai'
      },
      {
        id: 'healthcare-ai',
        title: 'Healthcare Diagnostic AI',
        client: 'MedTech Solutions',
        description: 'Machine learning system for medical image analysis and diagnostic support in UK healthcare facilities.',
        image: '🏥',
        tags: ['Healthcare AI', 'Medical Imaging', 'Diagnostic Support', 'Machine Learning'],
        results: [
          { metric: 'Diagnostic Accuracy', value: '+25%' },
          { metric: 'Processing Time', value: '-60%' }
        ],
        caseStudyUrl: '/portfolio/medtech-ai'
      },
      {
        id: 'finance-ai',
        title: 'Financial Fraud Detection',
        client: 'SecureBank UK',
        description: 'AI-powered fraud detection system that analyzes transaction patterns and identifies suspicious activities in real-time.',
        image: '🏦',
        tags: ['Financial AI', 'Fraud Detection', 'Real-time Analysis', 'Risk Management'],
        results: [
          { metric: 'Fraud Detection Rate', value: '+80%' },
          { metric: 'False Positives', value: '-50%' }
        ],
        caseStudyUrl: '/portfolio/securebank-fraud-ai'
      }
    ],
    
    ctaTitle: 'Ready to Transform Your Business with AI?',
    ctaSubtitle: 'Get Your Free AI Readiness Assessment',
    ctaDescription: 'Discover how AI can revolutionize your business operations and drive growth. Our AI experts will assess your current systems and identify the best opportunities for AI implementation.',
    primaryCTA: {
      text: 'Start AI Assessment',
      href: '#contact'
    },
    secondaryCTA: {
      text: 'View AI Portfolio',
      href: '/portfolio?category=ai'
    },
    ctaBenefits: [
      'Free AI readiness assessment worth £500',
      'Custom AI implementation roadmap',
      'ROI projections and business case development',
      'No commitment consultation with AI experts'
    ],
    urgency: 'AI Innovation Grant: 25% off first AI project this quarter!'
  }
};