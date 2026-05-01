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

  const getStatusConfig = (status: string) => {
    const normalized = status.toLowerCase();
    if (normalized.includes("launching")) {
      return { className: "bg-primary/10 text-primary border-primary/20 font-medium" };
    }
    if (normalized.includes("development")) {
      return { className: "bg-secondary/10 text-secondary border-secondary/20 font-medium" };
    }
    if (normalized.includes("concept")) {
      return { className: "bg-accent/5 text-accent border-accent/30 font-medium" };
    }
    return { className: "bg-secondary/10 text-secondary border-secondary/20 font-medium" };
  };

  return (
    <>
      <nav className="border-b border-border/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link
              href="/en"
              className="font-display text-lg font-bold text-primary hover:text-primary/80 transition-colors"
            >
              Evgenia Topolova
            </Link>

            <div className="flex items-center gap-8">
              <div className="hidden md:flex items-center gap-6">
                <Link href="/en" className="text-sm font-medium text-text-secondary transition-colors hover:text-accent relative group">
                  Home
                  <span className="absolute -bottom-[17px] left-0 right-0 h-0.5 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
                </Link>
                <Link href="/en/about" className="text-sm font-medium text-text-secondary transition-colors hover:text-accent relative group">
                  About
                  <span className="absolute -bottom-[17px] left-0 right-0 h-0.5 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
                </Link>
                <Link href="/en/projects" className="text-sm font-medium text-primary transition-colors hover:text-accent relative group">
                  Projects
                  <span className="absolute -bottom-[17px] left-0 right-0 h-0.5 bg-accent"></span>
                </Link>
                <Link href="/en/contact" className="text-sm font-medium text-text-secondary transition-colors hover:text-accent relative group">
                  Contact
                  <span className="absolute -bottom-[17px] left-0 right-0 h-0.5 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
                </Link>
              </div>

              <Link
                href="/projects"
                className="text-sm font-medium text-text-secondary hover:text-accent transition-colors border-2 border-accent/30 hover:border-accent px-3 py-1.5 rounded-md"
              >
                RU
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="min-h-screen">
        <section className="py-24 bg-gradient-to-b from-bg-subtle to-background">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="mb-16">
              <div className="inline-block">
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-0.5 bg-accent w-8"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-signature"></div>
                  <div className="h-0.5 bg-accent w-8"></div>
                </div>
                <h1 className="text-5xl font-bold text-primary mb-8">Projects</h1>
              </div>
              <p className="text-xl text-secondary max-w-3xl leading-relaxed">
                My projects unite research on thinking, communication, and how people perceive information 
                in the digital environment.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
              {projects.map((project, index) => {
                const statusConfig = getStatusConfig(project.status);
                return (
                  <div key={index} className="group bg-background border-2 border-border hover:border-accent/40 rounded-lg overflow-hidden transition-all hover:shadow-md h-full flex flex-col">
                    <div className="h-1 bg-gradient-to-r from-transparent via-accent/30 to-transparent group-hover:via-accent/50 transition-all"></div>
                    
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex-1 space-y-4">
                        <div className="flex items-start justify-between gap-4">
                          <h3 className="text-xl font-semibold text-primary group-hover:text-primary/80 transition-colors leading-tight">
                            {project.title}
                          </h3>
                          <Badge className={statusConfig.className}>
                            {project.status}
                          </Badge>
                        </div>

                        <p className="text-foreground leading-relaxed">{project.description}</p>

                        <div className="flex items-start gap-2 pt-2">
                          <span className="text-accent text-sm mt-0.5">•</span>
                          <p className="text-sm text-text-secondary">
                            <span className="font-medium text-primary">For:</span> {project.audience}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/60 bg-primary/[0.02] mt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-1 h-1 rounded-full bg-accent"></div>
              <div className="text-sm text-text-secondary">
                © 2026 Evgenia Topolova
              </div>
            </div>
            <div className="flex items-center gap-6">
              <Link href="/en" className="text-sm text-text-secondary hover:text-accent transition-colors">
                Home
              </Link>
              <span className="text-text-secondary/30">•</span>
              <Link href="/en/about" className="text-sm text-text-secondary hover:text-accent transition-colors">
                About
              </Link>
              <span className="text-text-secondary/30">•</span>
              <Link href="/en/projects" className="text-sm text-text-secondary hover:text-accent transition-colors">
                Projects
              </Link>
              <span className="text-text-secondary/30">•</span>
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