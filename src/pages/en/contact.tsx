import Link from "next/link";

export default function EnContact() {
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
              <Link href="/en/contact" className="text-sm text-primary transition-colors">
                Contact
              </Link>
              <Link href="/contact" className="text-sm text-accent hover:opacity-80 transition-opacity">
                RU
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="min-h-screen">
        <section className="py-24 bg-background">
          <div className="max-w-3xl mx-auto px-6 lg:px-8">
            <h1 className="text-5xl font-bold text-primary mb-8">Contact</h1>
            <p className="text-xl text-foreground mb-16">
              You can reach me via email or Telegram.
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wide">
                  Email
                </h3>
                <a
                  href="mailto:contact@example.com"
                  className="text-xl text-primary hover:text-secondary transition-colors block"
                >
                  contact@example.com
                </a>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wide">
                  Telegram
                </h3>
                <a
                  href="https://t.me/username"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xl text-primary hover:text-secondary transition-colors block"
                >
                  @username
                </a>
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