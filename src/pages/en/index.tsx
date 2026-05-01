import Link from "next/link";

export default function EnHome() {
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
                <Link href="/en" className="text-sm font-medium text-primary transition-colors hover:text-accent">
                  Home
                </Link>
                <Link href="/en/about" className="text-sm font-medium text-text-secondary transition-colors hover:text-accent">
                  About
                </Link>
                <Link href="/en/projects" className="text-sm font-medium text-text-secondary transition-colors hover:text-accent">
                  Projects
                </Link>
                <Link href="/en/contact" className="text-sm font-medium text-text-secondary transition-colors hover:text-accent">
                  Contact
                </Link>
              </div>

              <Link
                href="/"
                className="text-sm font-medium text-text-secondary hover:text-accent transition-colors border border-accent/40 px-3 py-1 rounded hover:border-accent"
              >
                RU
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="min-h-screen">
        <section className="relative overflow-hidden bg-background">
          <div className="absolute inset-0 opacity-[0.03]">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="mobius-en" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
                  <path d="M 100 50 Q 150 75 150 100 T 100 150 Q 50 125 50 100 T 100 50" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary"/>
                  <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" strokeWidth="0.3" className="text-accent/30"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#mobius-en)"/>
            </svg>
          </div>

          <div className="relative max-w-5xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
            <div className="text-center space-y-8">
              <div className="inline-block">
                <h1 className="text-5xl lg:text-6xl font-bold text-primary tracking-tight">
                  Evgenia Topolova
                </h1>
                <div className="h-0.5 bg-accent/40 mt-4 mx-auto w-24"></div>
              </div>

              <p className="text-2xl lg:text-3xl font-display font-semibold text-secondary max-w-3xl mx-auto">
                Psychology of Communications, Management, and Information Environment
              </p>

              <div className="max-w-2xl mx-auto text-lg text-foreground leading-relaxed">
                <p>
                  I work at the intersection of communication psychology, people and team management, 
                  adult learning, and information environment analysis.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
                <Link
                  href="/en/projects"
                  className="inline-flex items-center justify-center px-8 py-3 text-base font-medium text-primary-foreground bg-primary hover:bg-secondary rounded-md transition-colors min-w-[160px]"
                >
                  Projects
                </Link>
                <Link
                  href="/en/contact"
                  className="inline-flex items-center justify-center px-8 py-3 text-base font-medium text-primary bg-background border border-accent/60 hover:border-accent hover:bg-muted/30 rounded-md transition-colors min-w-[160px]"
                >
                  Contact
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-bg-subtle">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="inline-block">
                <div className="h-0.5 bg-accent/60 w-16 mx-auto mb-4"></div>
                <h2 className="text-4xl font-bold text-primary">Areas of Expertise</h2>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-primary">
                  Communications & Management
                </h3>
                <p className="text-secondary leading-relaxed">
                  Management interaction, negotiations, difficult conversations, team leadership.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-primary">
                  Critical Thinking
                </h3>
                <p className="text-secondary leading-relaxed">
                  Cognitive biases, decision-making, critical thinking, working with uncertainty.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-primary">
                  Adult Learning
                </h3>
                <p className="text-secondary leading-relaxed">
                  Educational program development, corporate training, thinking and communication skills.
                </p>
              </div>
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