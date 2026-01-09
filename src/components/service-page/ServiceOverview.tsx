import { ServiceData } from '@/components/service-page/ServicePageTemplate';

interface ServiceOverviewProps {
  data: ServiceData;
}

export default function ServiceOverview({ data }: ServiceOverviewProps) {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Main Overview */}
          <div className="mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-8">
              {data.overviewTitle}
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              {data.overviewDescription}
            </p>
            
            <div className="bg-card border border-border p-8 rounded-xl">
              <h3 className="text-2xl font-semibold text-card-foreground mb-4">
                Why This Matters
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {data.importance}
              </p>
            </div>
          </div>

          {/* Problems vs Solutions */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            <div className="bg-destructive/5 border-l-4 border-destructive p-6 rounded-r-lg">
              <h4 className="text-lg font-semibold text-destructive mb-3">
                Common Problems We Solve
              </h4>
              <ul className="space-y-3">
                {data.problems.map((problem, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-destructive mr-2 mt-1">✗</span>
                    <span className="text-destructive/80">{problem}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-success/5 border-l-4 border-success p-8 rounded-r-lg">
              <h3 className="text-2xl font-semibold text-success mb-6">
                Our Solution Benefits
              </h3>
              <ul className="space-y-4">
                {data.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start">
                    <div className="flex-shrink-0 w-6 h-6 bg-success rounded-full flex items-center justify-center mr-3 mt-0.5">
                      <span className="text-success-foreground text-sm font-bold">✓</span>
                    </div>
                    <span className="text-success/90 font-medium">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-8">
            <div className="text-center p-6 bg-muted rounded-lg">
              <div className="text-4xl font-bold text-primary mb-2">98%</div>
              <div className="text-sm text-muted-foreground">Client Satisfaction</div>
            </div>
            <div className="text-center p-6 bg-muted rounded-lg">
              <div className="text-4xl font-bold text-primary mb-2">&lt;24h</div>
              <div className="text-sm text-muted-foreground">Response Time</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}