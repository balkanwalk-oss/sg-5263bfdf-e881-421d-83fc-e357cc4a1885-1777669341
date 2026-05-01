import Link from "next/link";

export default function EnAbout() {
  return (
    <>
      <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/en" className="text-xl font-bold text-primary">
              Evgenia Topolova
            </Link>
            <div className="flex items-center gap-8">
              <Link href="/en/about" className="text-sm text-primary transition-colors">
                About
              </Link>
              <Link href="/en/projects" className="text-sm text-foreground hover:text-primary transition-colors">
                Projects
              </Link>
              <Link href="/en/contact" className="text-sm text-foreground hover:text-primary transition-colors">
                Contact
              </Link>
              <Link href="/about" className="text-sm text-accent hover:opacity-80 transition-opacity">
                RU
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="min-h-screen">
        <section className="py-24 bg-background">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h1 className="text-5xl font-bold text-primary mb-12">About</h1>

            <div className="prose prose-lg max-w-none space-y-8">
              <p className="text-foreground leading-relaxed text-xl">
                For over 20 years, I have worked in communication psychology, management, and adult education. 
                My expertise lies at the intersection of leadership communication, critical thinking, 
                information environment analysis, and educational program development.
              </p>

              <div>
                <h2 className="text-2xl font-semibold text-primary mb-4">Background</h2>
                <p className="text-foreground leading-relaxed">
                  MSU Faculty of Psychology (honors degree), PhD in Social Psychology. 
                  Additional training in coaching, change management, CBT, and corporate learning design.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-primary mb-4">Approach</h2>
                <p className="text-foreground leading-relaxed">
                  I work with deep understanding of psychological mechanisms in communication and thinking. 
                  My approach is based on research, critical analysis, and practical application. 
                  I help individuals and organizations develop clear thinking, effective communication, 
                  and conscious information perception.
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