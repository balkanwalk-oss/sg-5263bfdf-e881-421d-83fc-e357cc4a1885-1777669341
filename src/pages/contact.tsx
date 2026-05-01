import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

export default function Contact() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen">
        <section className="py-24 bg-background">
          <div className="max-w-3xl mx-auto px-6 lg:px-8">
            <div className="mb-16">
              <div className="inline-block">
                <div className="h-0.5 bg-accent/60 w-16 mb-4"></div>
                <h1 className="text-5xl font-bold text-primary mb-8">Контакты</h1>
              </div>
              <p className="text-xl text-secondary">
                Связаться со мной можно по email или через Telegram.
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
                  Написать сообщение
                </h2>
                <form className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Имя
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                      placeholder="Ваше имя"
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
                      htmlFor="subject"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Тема
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                      placeholder="Тема обращения"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Сообщение
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all resize-none"
                      placeholder="Ваше сообщение"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full md:w-auto px-8 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-secondary transition-colors"
                  >
                    Отправить
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}