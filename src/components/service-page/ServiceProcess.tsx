import { ServiceData } from '@/data/services';

interface ServiceProcessProps {
  data: ServiceData;
}

export default function ServiceProcess({ data }: ServiceProcessProps) {
  return (
    <section id="process" className="py-24 bg-muted/20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
              Our Proven Process
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We follow a structured approach to ensure your project is delivered on time, 
              within budget, and exceeds your expectations.
            </p>
          </div>

          {/* Process Steps */}
          <div className="relative">
            {/* Vertical Line */}
            <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-border"></div>
            
            <div className="space-y-16">
              {data.steps.map((step, index) => (
                <div key={index} className={`flex flex-col lg:flex-row items-center ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } animate-fade-in`} style={{ animationDelay: `${index * 0.2}s` }}>
                  
                  {index % 2 === 0 ? (
                    <>
                      {/* Left Content (odd steps) */}
                      <div className="lg:w-1/2 lg:pr-12">
                        <div className="bg-card border border-border p-8 rounded-xl card-hover">
                          <div className="flex items-center mb-4">
                            <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg mr-4 lg:hidden">
                              {step.number}
                            </div>
                            <div>
                              <div className="text-sm text-primary font-semibold mb-1">
                                Step {step.number}
                              </div>
                              <h3 className="text-2xl font-bold text-card-foreground">{step.title}</h3>
                            </div>
                          </div>
                          
                          <p className="text-muted-foreground mb-6 leading-relaxed">
                            {step.description}
                          </p>
                          
                          <div>
                            <h4 className="font-semibold text-card-foreground mb-3">Key Deliverables:</h4>
                            <ul className="space-y-2">
                              {step.deliverables.map((deliverable, idx) => (
                                <li key={idx} className="flex items-center text-muted-foreground">
                                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                                  {deliverable}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                      
                      {/* Center Circle */}
                      <div className="hidden lg:block relative z-10">
                        <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center shadow-lg">
                          <span className="text-primary-foreground font-bold text-xl">{step.number}</span>
                        </div>
                      </div>
                      
                      {/* Right Spacer */}
                      <div className="lg:w-1/2"></div>
                    </>
                  ) : (
                    <>
                      {/* Left Spacer */}
                      <div className="lg:w-1/2"></div>
                      
                      {/* Center Circle */}
                      <div className="hidden lg:block relative z-10">
                        <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center shadow-lg">
                          <span className="text-primary-foreground font-bold text-xl">{step.number}</span>
                        </div>
                      </div>
                      
                      {/* Right Content (even steps) */}
                      <div className="lg:w-1/2 lg:pl-12">
                        <div className="bg-card border border-border p-8 rounded-xl card-hover">
                          <div className="flex items-center mb-4">
                            <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg mr-4 lg:hidden">
                              {step.number}
                            </div>
                            <div>
                              <div className="text-sm text-primary font-semibold mb-1">
                                Step {step.number}
                              </div>
                              <h3 className="text-2xl font-bold text-card-foreground">{step.title}</h3>
                            </div>
                          </div>
                          
                          <p className="text-muted-foreground mb-6 leading-relaxed">
                            {step.description}
                          </p>
                          
                          <div>
                            <h4 className="font-semibold text-card-foreground mb-3">Key Deliverables:</h4>
                            <ul className="space-y-2">
                              {step.deliverables.map((deliverable, idx) => (
                                <li key={idx} className="flex items-center text-muted-foreground">
                                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                                  {deliverable}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <p className="text-lg text-muted-foreground mb-6">
              Ready to get started? Let's discuss your project and create a timeline that works for you.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold hover:bg-primary/90 transition-all duration-200 hover:-translate-y-1 shadow-lg hover:shadow-xl"
            >
              Start Your Project Today
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}