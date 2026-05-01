export function Contact() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-primary text-center mb-16">
          Контакты
        </h2>

        <div className="space-y-8">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wide">
                Email
              </h3>
              <a
                href="mailto:contact@example.com"
                className="text-lg text-primary hover:text-secondary transition-colors"
              >
                contact@example.com
              </a>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wide">
                Telegram
              </h3>
              <a
                href="https://t.me/username"
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg text-primary hover:text-secondary transition-colors"
              >
                @username
              </a>
            </div>
          </div>

          <div className="pt-8 border-t border-border">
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
                  className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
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
                  className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  placeholder="your@email.com"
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
                  rows={5}
                  className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                  placeholder="Ваше сообщение"
                />
              </div>

              <button
                type="submit"
                className="w-full md:w-auto px-8 py-3 bg-accent text-dark font-medium rounded-lg hover:opacity-90 transition-opacity"
              >
                Отправить
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}