import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export default function EnProjects() {
  const projects = [
    {
      title: "Möbius Cat",
      description: "Media project about clear thinking, communication, and information perception.",
      audience: "broad intellectual audience",
      status: "launching",
    },
    {
      title: "Day Flow",
      description: "Tool for observing time and attention.",
      audience: "people with project-based work",
      status: "in development",
    },
    {
      title: "Discourse Lab",
      description: "Research platform for public discourse analysis.",
      audience: "researchers and analysts",
      status: "in development",
    },
    {
      title: "Flexible Learning",
      description: "Methodology project about designing adult learning.",
      audience: "teachers and methodologists",
      status: "concept",
    },
  ];

  return (
    <>
      <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link
              href="/en"
              className="font-display text-lg font-semibold text-primary hover:text-secondary transition-colors"
            >
              Evgenia Topolova
            </Link>

            <div className="flex items-center gap-8">
              <div className="hidden md:flex items-center gap-6">
                <Link href="/en" className="text-sm font-medium text-text-secondary transition-colors hover:text-accent">
                  Home
                </Link>
                <Link href="/en/about" className="text-sm font-medium text-text-secondary transition-colors hover:text-accent">
                  About
                </Link>
                <Link href="/en/projects" className="text-sm font-medium text-primary transition-colors hover:text-accent">
                  Projects
                </Link>
                <Link href="/en/contact" className="text-sm font-medium text-text-secondary transition-colors hover:text-accent">
                  Contact
                </Link>
              </div>

              <Link
                href="/projects"
                className="text-sm font-medium text-text-secondary hover:text-accent transition-colors border border-accent/40 px-3 py-1 rounded hover:border-accent"
              >
                RU
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="min-h-screen">
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="mb-16">
              <div className="inline-block">
                <div className="h-0.5 bg-accent/60 w-16 mb-4"></div>
                <h1 className="text-5xl font-bold text-primary mb-8">Projects</h1>
              </div>
              <p className="text-xl text-secondary max-w-3xl">
                My projects unite research on thinking, communication, and how people perceive information 
                in the digital environment.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
              {projects.map((project, index) => (
                <div key={index} className="group border border-border rounded-lg p-6 hover:border-accent transition-colors bg-card">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-xl font-semibold text-primary group-hover:text-secondary transition-colors">
                        {project.title}
                      </h3>
                      <Badge variant="secondary" className="shrink-0">
                        {project.status}
                      </Badge>
                    </div>

                    <p className="text-foreground leading-relaxed">{project.description}</p>

                    <p className="text-sm text-text-secondary">
                      <span className="font-medium">For:</span> {project.audience}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-background border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-sm text-text-secondary">
              © 2026 Evgenia Topolova. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="/en" className="text-sm text-text-secondary hover:text-accent transition-colors">
                Home
              </Link>
              <Link href="/en/about" className="text-sm text-text-secondary hover:text-accent transition-colors">
                About
              </Link>
              <Link href="/en/projects" className="text-sm text-text-secondary hover:text-accent transition-colors">
                Projects
              </Link>
              <Link href="/en/contact" className="text-sm text-text-secondary hover:text-accent transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}