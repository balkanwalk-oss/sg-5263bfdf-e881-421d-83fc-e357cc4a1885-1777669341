import Link from "next/link";

export default function EnContact() {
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
                <Link href="/en/about" className="text-sm font-medium text-text-secondary transition-colors hover:text-accent">
                  About
                </Link>
                <Link href="/en/projects" className="text-sm font-medium text-text-secondary transition-colors hover:text-accent">
                  Projects
                </Link>
                <Link href="/en/contact" className="text-sm font-medium text-primary transition-colors hover:text-accent">
                  Contact
                </Link>
              </div>

              <Link
                href="/contact"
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
          <div className="max-w-3xl mx-auto px-6 lg:px-8">
            <div className="mb-16">
              <div className="inline-block">
                <div className="h-0.5 bg-accent/60 w-16 mb-4"></div>
                <h1 className="text-5xl font-bold text-primary mb-8">Contact</h1>
              </div>
              <p className="text-xl text-secondary">
                You can reach me via email or Telegram.
              </p>
            </div>

            <div className="space-y-12">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wide">
                    Email
                  </h3>
                  <a
                    href="mailto:contact@example.com"
                    className="text-xl text-primary hover:text-accent transition-colors block"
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
                    className="text-xl text-primary hover:text-accent transition-colors block"
                  >
                    @username
                  </a>
                </div>
              </div>

              <div className="pt-12 border-t border-border">
                <h2 className="text-2xl font-semibold text-primary mb-8">
                  Send a Message
                </h2>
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
                      className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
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
                      className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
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
                      className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all resize-none"
                      placeholder="Your message"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full md:w-auto px-8 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-secondary transition-colors"
                  >
                    Send
                  </button>
                </form>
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