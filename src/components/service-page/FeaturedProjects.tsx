import { ServiceData } from '@/components/service-page/ServicePageTemplate';
import Image from 'next/image';

interface FeaturedProjectsProps {
  data: ServiceData;
  projects?: any[]; // Projects passed from the template
}

export default function FeaturedProjects({ data, projects = [] }: FeaturedProjectsProps) {
  // Use projects from data if available, otherwise use passed projects
  const projectsToShow = data.projects || projects;

  return (
    <section id="projects" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
              {data.projectsTitle || 'Featured Projects'}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {data.projectsSubtitle || 'Explore some of our recent work and see how we\'ve helped businesses like yours achieve their goals through exceptional design and development.'}
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projectsToShow.map((project, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-xl overflow-hidden card-hover group animate-fade-in"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Project Image */}
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Project Type Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                      {project.category || 'Project'}
                    </span>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-card-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Results */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {project.results.map((result, idx) => (
                      <div key={idx} className="text-center p-3 bg-muted/50 rounded-lg">
                        <div className="text-lg font-bold text-primary">
                          {result.value}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {result.metric}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium text-center hover:bg-primary/90 transition-colors duration-200"
                    >
                      View Live Site
                    </a>
                    <a
                      href={project.caseStudyUrl}
                      className="flex-1 border border-border text-foreground px-4 py-2 rounded-lg font-medium text-center hover:bg-muted transition-colors duration-200"
                    >
                      Case Study
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* View All Projects CTA */}
          <div className="text-center mt-16">
            <p className="text-lg text-muted-foreground mb-6">
              Want to see more of our work? Check out our complete portfolio.
            </p>
            <a
              href="/portfolio"
              className="inline-flex items-center bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold hover:bg-primary/90 transition-all duration-200 hover:-translate-y-1 shadow-lg hover:shadow-xl"
            >
              View All Projects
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