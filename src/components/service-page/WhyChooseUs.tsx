import { ServiceData } from '@/data/services';

interface WhyChooseUsProps {
  data: ServiceData;
}

export default function WhyChooseUs({ data }: WhyChooseUsProps) {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
              Why Choose RayDesign?
            </h2>
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              We combine technical expertise with creative vision to deliver exceptional results. 
              Our proven track record and client-first approach make us the trusted choice for 
              businesses across the UK.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {data.stats.map((stat, index) => (
              <div key={index} className="text-center animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-xl font-semibold text-foreground mb-2">{stat.label}</div>
                <div className="text-muted-foreground">{stat.description}</div>
              </div>
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left Column - Key Benefits */}
            <div className="animate-slide-in-left">
              <h3 className="text-3xl font-bold text-foreground mb-8">
                What Sets Us Apart
              </h3>
              
              <div className="space-y-8">
                {data.valuePropositions.map((benefit, index) => (
                  <div key={index} className="bg-card border border-border p-6 rounded-xl card-hover">
                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                        <span className="text-primary-foreground text-xl">{benefit.icon}</span>
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-card-foreground mb-3">
                          {benefit.title}
                        </h4>
                        <p className="text-muted-foreground leading-relaxed">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column - Testimonial & Trust Signals */}
            <div className="animate-slide-in-right">
              {/* Testimonial */}
              <div className="bg-card border border-border p-8 rounded-xl mb-8">
                <div className="flex text-warning mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="text-muted-foreground italic mb-4">
                  "Working with RayDesign Technologies has been exceptional. Their expertise and attention to detail exceeded our expectations."
                </blockquote>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-muted rounded-full mr-4"></div>
                  <div>
                    <div className="font-semibold text-card-foreground">Sarah Johnson</div>
                    <div className="text-muted-foreground text-sm">CEO, TechStart UK</div>
                  </div>
                </div>
              </div>

              {/* Trust Signals */}
              <div className="bg-card border border-border p-6 rounded-xl">
                <h4 className="text-lg font-bold text-card-foreground mb-6">
                  Trusted & Certified
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center justify-center p-4 bg-muted rounded-lg">
                    <span className="text-muted-foreground font-medium">ISO 27001</span>
                  </div>
                  <div className="flex items-center justify-center p-4 bg-muted rounded-lg">
                    <span className="text-muted-foreground font-medium">GDPR Compliant</span>
                  </div>
                  <div className="flex items-center justify-center p-4 bg-muted rounded-lg">
                    <span className="text-muted-foreground font-medium">UK Based</span>
                  </div>
                  <div className="flex items-center justify-center p-4 bg-muted rounded-lg">
                    <span className="text-muted-foreground font-medium">24/7 Support</span>
                  </div>
                </div>
              </div>

              {/* Guarantee */}
              <div className="bg-success/10 border-2 border-success/20 p-8 rounded-xl mt-8">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-success rounded-full flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-success-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-success">
                      100% Satisfaction Guarantee
                    </h4>
                  </div>
                </div>
                <p className="text-success/90">
                  We're so confident in our work that we offer a complete satisfaction guarantee. 
                  If you're not happy with the results, we'll work with you until you are.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}