import { ServiceData } from '@/data/services';

interface ServiceHeroProps {
  data: ServiceData;
}

export default function ServiceHero({ data }: ServiceHeroProps) {
  return (
    <section className="relative py-32 bg-gradient-to-br from-background via-muted/20 to-background overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Service Badge */}
          <div className="inline-flex items-center bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-8 animate-fade-in">
            <span className="w-2 h-2 bg-primary rounded-full mr-2"></span>
            {data.category}
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-8 animate-fade-in animation-delay-200">
            {data.hero.title}
          </h1>

          {/* Subtitle */}
          <p className="text-xl sm:text-2xl text-muted-foreground mb-12 leading-relaxed animate-fade-in animation-delay-400">
            {data.hero.subtitle}
          </p>

          {/* Key Benefits */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {data.hero.keyBenefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-card/50 backdrop-blur-sm border border-border p-6 rounded-xl animate-fade-in"
                style={{ animationDelay: `${(index + 6) * 0.1}s` }}
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <div 
                    className="w-6 h-6 text-primary"
                    dangerouslySetInnerHTML={{ __html: benefit.icon }}
                  />
                </div>
                <h3 className="font-semibold text-card-foreground mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in animation-delay-800">
            <a
              href="#contact"
              className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold hover:bg-primary/90 transition-all duration-200 hover:-translate-y-1 shadow-lg hover:shadow-xl"
            >
              Get Started Today
            </a>
            <a
              href="#process"
              className="border border-border text-foreground px-8 py-4 rounded-lg font-semibold hover:bg-muted transition-all duration-200 hover:-translate-y-1"
            >
              Learn Our Process
            </a>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 pt-8 border-t border-border animate-fade-in animation-delay-1000">
            <p className="text-sm text-muted-foreground mb-6">Trusted by industry leaders</p>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
              {data.hero.trustIndicators.map((indicator, index) => (
                <div key={index} className="text-muted-foreground font-semibold">
                  {indicator}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex justify-center">
          <div className="w-1 h-3 bg-muted-foreground rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}