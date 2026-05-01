import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export default function EnProjects() {
  const projects = [
    {
      title: "Кот Мёбиуса",
      description: "Media project on clear thinking, communication, and information perception.",
      audience: "general intellectual audience",
      status: "launch",
    },
    {
      title: "Поток дня",
      description: "Tool for observing time and attention management.",
      audience: "project-based professionals",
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
      description: "Methodological project on adult learning design.",
      audience: "educators and instructional designers",
      status: "concept",
    },
  ];

  return (
    <>
      <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/en" className="text-xl font-bold text-primary">
              Evgenia Topolova
            </Link>
            <div className="flex items-center gap-8">
              <Link href="/en/about" className="text-sm text-foreground hover:text-primary transition-colors">
                About
              </Link>
              <Link href="/en/projects" className="text-sm text-primary transition-colors">
                Projects
              </Link>
              <Link href="/en/contact" className="text-sm text-foreground hover:text-primary transition-colors">
                Contact
              </Link>
              <Link href="/projects" className="text-sm text-accent hover:opacity-80 transition-opacity">
                RU
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="min-h-screen">
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h1 className="text-5xl font-bold text-primary mb-8">Projects</h1>
            <p className="text-xl text-foreground max-w-3xl mb-16">
              My projects combine research on thinking, communication, and how people 
              perceive information in digital environments.
            </p>

            <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
              {projects.map((project, index) => (
                <div
                  key={index}
                  className="group bg-card border border-border rounded-lg p-8 hover:border-primary/30 transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-2xl font-semibold text-primary group-hover:text-secondary transition-colors">
                      {project.title}
                    </h3>
                    <Badge variant="outline" className="shrink-0">
                      {project.status}
                    </Badge>
                  </div>
                  <p className="text-foreground leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <p className="text-sm text-text-secondary">
                    For: {project.audience}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-muted/30 mt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-sm text-text-secondary">
              © 2026 Evgenia Topolova
            </div>
            <div className="flex items-center gap-6">
              <Link href="/en/about" className="text-sm text-text-secondary hover:text-primary transition-colors">
                About
              </Link>
              <Link href="/en/projects" className="text-sm text-text-secondary hover:text-primary transition-colors">
                Projects
              </Link>
              <Link href="/en/contact" className="text-sm text-text-secondary hover:text-primary transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}