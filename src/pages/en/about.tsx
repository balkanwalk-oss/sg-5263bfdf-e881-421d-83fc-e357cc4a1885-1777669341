import Link from "next/link";

export default function EnAbout() {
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
                <Link href="/en" className="text-sm font-medium text-white/70 transition-colors hover:text-accent relative group">
                  Home
                  <span className="absolute -bottom-[17px] left-0 right-0 h-0.5 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
                </Link>
                <Link href="/en/about" className="text-sm font-medium text-white transition-colors hover:text-accent relative group">
                  About
                  <span className="absolute -bottom-[17px] left-0 right-0 h-0.5 bg-accent"></span>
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
                href="/about"
                className="text-sm font-medium text-white/70 hover:text-accent transition-colors border-2 border-accent/40 hover:border-accent px-3 py-1.5 rounded-md"
              >
                RU
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="min-h-screen">
        <section className="py-24 bg-gradient-to-b from-bg-subtle to-background">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="inline-block">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <div className="h-0.5 bg-accent w-8"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-signature"></div>
                  <div className="h-0.5 bg-accent w-8"></div>
                </div>
                <h1 className="text-5xl font-bold text-primary">About</h1>
              </div>
            </div>

            <div className="space-y-12">
              <div className="bg-white border-2 border-primary/20 rounded-lg overflow-hidden">
                <div className="h-1 bg-primary"></div>
                <div className="p-8 lg:p-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-1 h-6 bg-accent rounded-full"></div>
                    <h2 className="text-2xl font-semibold text-primary">Background</h2>
                  </div>
                  <p className="text-foreground leading-relaxed text-lg">
                    For over 20 years, I have worked in communication psychology, management, and adult learning. 
                    My expertise is built at the intersection of management interaction, critical thinking, 
                    information environment analysis, and educational program development.
                  </p>
                </div>
              </div>

              <div className="bg-white border-2 border-primary/20 rounded-lg overflow-hidden">
                <div className="h-1 bg-primary"></div>
                <div className="p-8 lg:p-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-1 h-6 bg-accent rounded-full"></div>
                    <h2 className="text-2xl font-semibold text-primary">Areas of Work</h2>
                  </div>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-4">
                      <div className="flex-shrink-0 mt-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                      </div>
                      <span className="text-foreground leading-relaxed text-lg">Communications & Management: negotiations, difficult conversations, management interaction, leadership development</span>
                    </li>
                    <li className="flex items-start gap-4">
                      <div className="flex-shrink-0 mt-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                      </div>
                      <span className="text-foreground leading-relaxed text-lg">Critical Thinking: cognitive biases, decision-making, working with uncertainty</span>
                    </li>
                    <li className="flex items-start gap-4">
                      <div className="flex-shrink-0 mt-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                      </div>
                      <span className="text-foreground leading-relaxed text-lg">Adult Learning: educational program design, thinking and communication skills development</span>
                    </li>
                    <li className="flex items-start gap-4">
                      <div className="flex-shrink-0 mt-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                      </div>
                      <span className="text-foreground leading-relaxed text-lg">Information Environment Analysis: perception of information, discourse analysis, media literacy</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-white border-2 border-primary/20 rounded-lg overflow-hidden">
                <div className="h-1 bg-primary"></div>
                <div className="p-8 lg:p-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-1 h-6 bg-accent rounded-full"></div>
                    <h2 className="text-2xl font-semibold text-primary">Experience</h2>
                  </div>
                  <p className="text-foreground leading-relaxed text-lg">
                    Work with organizations across various industries: banking, industry, IT, telecom, 
                    pharmaceuticals, retail, education, government.
                  </p>
                </div>
              </div>

              <div className="bg-white border-2 border-primary/20 rounded-lg overflow-hidden">
                <div className="h-1 bg-primary"></div>
                <div className="p-8 lg:p-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-1 h-6 bg-accent rounded-full"></div>
                    <h2 className="text-2xl font-semibold text-primary">Approach</h2>
                  </div>
                  <p className="text-foreground leading-relaxed text-lg">
                    My approach is based on deep understanding of psychological mechanisms of communication and thinking, 
                    research, critical analysis, and practical application.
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