import Link from "next/link";

export default function EnHome() {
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
              <Link href="/en/projects" className="text-sm text-foreground hover:text-primary transition-colors">
                Projects
              </Link>
              <Link href="/en/contact" className="text-sm text-foreground hover:text-primary transition-colors">
                Contact
              </Link>
              <Link href="/" className="text-sm text-accent hover:opacity-80 transition-opacity">
                RU
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main>
        <section className="relative py-32 bg-background overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl">
              <h1 className="text-6xl font-bold text-primary mb-6">
                Evgenia Topolova
              </h1>
              <p className="text-2xl text-secondary mb-6">
                Psychology of Communications, Management, and Information Environment
              </p>
              <p className="text-lg text-foreground leading-relaxed mb-12 max-w-3xl">
                I work at the intersection of communication psychology, people and team management, 
                adult education, and information environment analysis.
              </p>
              <div className="flex gap-4">
                <Link
                  href="/en/projects"
                  className="px-8 py-3 bg-accent text-dark font-medium rounded-lg hover:opacity-90 transition-opacity"
                >
                  Projects
                </Link>
                <Link
                  href="/en/contact"
                  className="px-8 py-3 border border-border text-primary font-medium rounded-lg hover:bg-muted/30 transition-colors"
                >
                  Contact
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-muted/30">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-primary mb-12">Areas of Expertise</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-primary">Communications & Management</h3>
                <p className="text-foreground leading-relaxed">
                  Leadership development, negotiations, difficult conversations, team dynamics.
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-primary">Critical Thinking</h3>
                <p className="text-foreground leading-relaxed">
                  Cognitive biases, decision-making, working with uncertainty.
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-primary">Adult Learning</h3>
                <p className="text-foreground leading-relaxed">
                  Educational program design, corporate training, skills development.
                </p>
              </div>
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