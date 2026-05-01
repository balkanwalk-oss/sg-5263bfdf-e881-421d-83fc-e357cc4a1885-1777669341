import Link from "next/link";

export default function EnAbout() {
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
                <Link href="/en/about" className="text-sm font-medium text-primary transition-colors hover:text-accent">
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
                href="/about"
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
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-block">
                <div className="h-0.5 bg-accent/60 w-16 mx-auto mb-4"></div>
                <h1 className="text-5xl font-bold text-primary">About</h1>
              </div>
            </div>

            <div className="prose prose-lg max-w-none space-y-8">
              <div>
                <h2 className="text-2xl font-semibold text-primary mb-4">Background</h2>
                <p className="text-foreground leading-relaxed">
                  For over 20 years, I have worked in communication psychology, management, and adult learning. 
                  My expertise is built at the intersection of management interaction, critical thinking, 
                  information environment analysis, and educational program development.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-primary mb-4">Areas of Work</h2>
                <ul className="space-y-3">
                  <li className="text-foreground leading-relaxed flex items-start gap-3">
                    <span className="text-accent mt-1 shrink-0">•</span>
                    <span>Communications & Management: negotiations, difficult conversations, management interaction, leadership development</span>
                  </li>
                  <li className="text-foreground leading-relaxed flex items-start gap-3">
                    <span className="text-accent mt-1 shrink-0">•</span>
                    <span>Critical Thinking: cognitive biases, decision-making, working with uncertainty</span>
                  </li>
                  <li className="text-foreground leading-relaxed flex items-start gap-3">
                    <span className="text-accent mt-1 shrink-0">•</span>
                    <span>Adult Learning: educational program design, thinking and communication skills development</span>
                  </li>
                  <li className="text-foreground leading-relaxed flex items-start gap-3">
                    <span className="text-accent mt-1 shrink-0">•</span>
                    <span>Information Environment Analysis: perception of information, discourse analysis, media literacy</span>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-primary mb-4">Experience</h2>
                <p className="text-foreground leading-relaxed">
                  Work with organizations across various industries: banking, industry, IT, telecom, 
                  pharmaceuticals, retail, education, government.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-primary mb-4">Approach</h2>
                <p className="text-foreground leading-relaxed">
                  My approach is based on deep understanding of psychological mechanisms of communication and thinking, 
                  research, critical analysis, and practical application.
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