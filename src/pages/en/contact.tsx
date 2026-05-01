import Link from "next/link";

export default function EnContact() {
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
                <Link href="/en/about" className="text-sm font-medium text-white/70 transition-colors hover:text-accent relative group">
                  About
                  <span className="absolute -bottom-[17px] left-0 right-0 h-0.5 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
                </Link>
                <Link href="/en/projects" className="text-sm font-medium text-white/70 transition-colors hover:text-accent relative group">
                  Projects
                  <span className="absolute -bottom-[17px] left-0 right-0 h-0.5 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
                </Link>
                <Link href="/en/contact" className="text-sm font-medium text-white transition-colors hover:text-accent relative group">
                  Contact
                  <span className="absolute -bottom-[17px] left-0 right-0 h-0.5 bg-accent"></span>
                </Link>
              </div>

              <Link
                href="/contact"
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
            <div className="mb-16">
              <div className="inline-block">
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-0.5 bg-accent w-8"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-signature"></div>
                  <div className="h-0.5 bg-accent w-8"></div>
                </div>
                <h1 className="text-5xl font-bold text-primary mb-8">Contact</h1>
              </div>
              <p className="text-xl text-secondary leading-relaxed">
                You can reach me via email or Telegram.
              </p>
            </div>

            <div className="space-y-12">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white border-2 border-primary/20 rounded-lg overflow-hidden">
                  <div className="h-1 bg-primary"></div>
                  <div className="p-6">
                    <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wide mb-3">
                      Email
                    </h3>
                    <a
                      href="mailto:contact@example.com"
                      className="text-xl text-primary hover:text-accent transition-colors inline-flex items-center gap-2 group"
                    >
                      contact@example.com
                      <svg 
                        className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" 
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </a>
                  </div>
                </div>

                <div className="bg-white border-2 border-primary/20 rounded-lg overflow-hidden">
                  <div className="h-1 bg-primary"></div>
                  <div className="p-6">
                    <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wide mb-3">
                      Telegram
                    </h3>
                    <a
                      href="https://t.me/username"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xl text-primary hover:text-accent transition-colors inline-flex items-center gap-2 group"
                    >
                      @username
                      <svg 
                        className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" 
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-white border-2 border-primary/20 rounded-lg overflow-hidden">
                <div className="h-1 bg-primary"></div>
                <div className="p-8 lg:p-10">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-1 h-6 bg-accent rounded-full"></div>
                    <h2 className="text-2xl font-semibold text-primary">
                      Send a Message
                    </h2>
                  </div>
                  
                  <form className="space-y-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-foreground mb-2"
                      >
                        Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all"
                        placeholder="Your name"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-foreground mb-2"
                      >
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-foreground mb-2"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={6}
                        className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all resize-none"
                        placeholder="Your message"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full md:w-auto px-8 py-3.5 bg-primary text-white font-medium rounded-lg hover:bg-primary/90 transition-all shadow-sm hover:shadow-md"
                    >
                      Send
                    </button>
                  </form>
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