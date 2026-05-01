import Link from "next/link";

export default function EnHome() {
  return (
    <>
      <nav className="bg-primary shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link
              href="/en"
              className="font-display text-lg font-bold text-white hover:text-accent transition-colors"
            >
              Evgenia Topolova
            </Link>

            <div className="flex items-center gap-8">
              <div className="hidden md:flex items-center gap-6">
                <Link href="/en" className="text-sm font-medium text-white transition-colors hover:text-accent relative group">
                  Home
                  <span className="absolute -bottom-[17px] left-0 right-0 h-0.5 bg-accent"></span>
                </Link>
                <Link href="/en/about" className="text-sm font-medium text-white/70 transition-colors hover:text-accent relative group">
                  About
                  <span className="absolute -bottom-[17px] left-0 right-0 h-0.5 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
                </Link>
                <Link href="/en/projects" className="text-sm font-medium text-white/70 transition-colors hover:text-accent relative group">
                  Projects
                  <span className="absolute -bottom-[17px] left-0 right-0 h-0.5 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
                </Link>
                <Link href="/en/contact" className="text-sm font-medium text-white/70 transition-colors hover:text-accent relative group">
                  Contact
                  <span className="absolute -bottom-[17px] left-0 right-0 h-0.5 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
                </Link>
              </div>

              <Link
                href="/"
                className="text-sm font-medium text-white/70 hover:text-accent transition-colors border-2 border-accent/40 hover:border-accent px-3 py-1.5 rounded-md"
              >
                RU
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="min-h-screen">
        <section className="relative overflow-hidden bg-primary">
          <div className="absolute inset-0 opacity-[0.08]">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="mobius-en" x="0" y="0" width="400" height="400" patternUnits="userSpaceOnUse">
                  <path d="M 200 100 Q 280 140 280 200 T 200 300 Q 120 260 120 200 T 200 100" fill="none" stroke="currentColor" strokeWidth="1" className="text-white"/>
                  <path d="M 150 150 Q 230 190 230 250 T 150 350" fill="none" stroke="currentColor" strokeWidth="0.8" className="text-white/60"/>
                  <circle cx="200" cy="200" r="100" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-accent/40"/>
                  <circle cx="200" cy="200" r="140" fill="none" stroke="currentColor" strokeWidth="0.3" className="text-accent/30"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#mobius-en)"/>
            </svg>
          </div>

          <div className="relative max-w-5xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
            <div className="text-center space-y-8">
              <div className="inline-block">
                <h1 className="text-5xl lg:text-6xl font-bold text-white tracking-tight mb-4">
                  Evgenia Topolova
                </h1>
                <div className="flex items-center justify-center gap-2">
                  <div className="h-0.5 bg-accent w-8"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-signature"></div>
                  <div className="h-0.5 bg-accent w-8"></div>
                </div>
              </div>

              <p className="text-2xl lg:text-3xl font-display font-semibold text-white/95 max-w-3xl mx-auto leading-snug">
                Psychology of Communications, Management, and Information Environment
              </p>

              <div className="max-w-2xl mx-auto text-lg text-white/85 leading-relaxed">
                <p>
                  I work at the intersection of communication psychology, people and team management, 
                  adult learning, and information environment analysis.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
                <Link
                  href="/en/projects"
                  className="inline-flex items-center justify-center px-8 py-3.5 text-base font-medium text-primary bg-white hover:bg-accent hover:text-white rounded-lg transition-all shadow-md hover:shadow-lg min-w-[180px]"
                >
                  Projects
                </Link>
                <Link
                  href="/en/contact"
                  className="inline-flex items-center justify-center px-8 py-3.5 text-base font-medium text-white bg-transparent border-2 border-white/40 hover:border-accent hover:bg-accent/10 rounded-lg transition-all min-w-[180px]"
                >
                  Contact
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-background border-t-4 border-primary">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="inline-block">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <div className="h-0.5 bg-accent w-8"></div>
                  <div className="w-1 h-1 rounded-full bg-accent"></div>
                  <div className="h-0.5 bg-accent w-8"></div>
                </div>
                <h2 className="text-4xl font-bold text-primary">Areas of Expertise</h2>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
              <div className="group bg-white border-2 border-primary/10 hover:border-primary/30 rounded-lg overflow-hidden transition-all hover:shadow-md">
                <div className="h-1 bg-primary"></div>
                <div className="p-8 space-y-4">
                  <div className="inline-block">
                    <h3 className="text-xl font-semibold text-primary mb-2">
                      Communications & Management
                    </h3>
                    <div className="h-0.5 bg-accent/40 w-12 group-hover:w-16 transition-all"></div>
                  </div>
                  <p className="text-secondary leading-relaxed">
                    Management interaction, negotiations, difficult conversations, team leadership.
                  </p>
                </div>
              </div>

              <div className="group bg-white border-2 border-primary/10 hover:border-primary/30 rounded-lg overflow-hidden transition-all hover:shadow-md">
                <div className="h-1 bg-primary"></div>
                <div className="p-8 space-y-4">
                  <div className="inline-block">
                    <h3 className="text-xl font-semibold text-primary mb-2">
                      Critical Thinking
                    </h3>
                    <div className="h-0.5 bg-accent/40 w-12 group-hover:w-16 transition-all"></div>
                  </div>
                  <p className="text-secondary leading-relaxed">
                    Cognitive biases, decision-making, critical thinking, working with uncertainty.
                  </p>
                </div>
              </div>

              <div className="group bg-white border-2 border-primary/10 hover:border-primary/30 rounded-lg overflow-hidden transition-all hover:shadow-md">
                <div className="h-1 bg-primary"></div>
                <div className="p-8 space-y-4">
                  <div className="inline-block">
                    <h3 className="text-xl font-semibold text-primary mb-2">
                      Adult Learning
                    </h3>
                    <div className="h-0.5 bg-accent/40 w-12 group-hover:w-16 transition-all"></div>
                  </div>
                  <p className="text-secondary leading-relaxed">
                    Educational program development, corporate training, thinking and communication skills.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t-4 border-primary bg-primary/5 mt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-1 h-1 rounded-full bg-accent"></div>
              <div className="text-sm text-primary">
                © 2026 Evgenia Topolova
              </div>
            </div>
            <div className="flex items-center gap-6">
              <Link href="/en" className="text-sm text-primary hover:text-accent transition-colors">
                Home
              </Link>
              <span className="text-primary/30">•</span>
              <Link href="/en/about" className="text-sm text-primary hover:text-accent transition-colors">
                About
              </Link>
              <span className="text-primary/30">•</span>
              <Link href="/en/projects" className="text-sm text-primary hover:text-accent transition-colors">
                Projects
              </Link>
              <span className="text-primary/30">•</span>
              <Link href="/en/contact" className="text-sm text-primary hover:text-accent transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}