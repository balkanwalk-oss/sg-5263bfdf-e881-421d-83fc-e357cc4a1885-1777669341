export function Contact() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block">
            <div className="h-0.5 bg-accent/60 w-16 mx-auto mb-4"></div>
            <h2 className="text-4xl font-bold text-primary">
              Контакты
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-primary mb-2">
                Email
              </h3>
              <a
                href="mailto:contact@example.com"
                className="text-secondary hover:text-accent transition-colors"
              >
                contact@example.com
              </a>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-primary mb-2">
                Telegram
              </h3>
              <a
                href="https://t.me/username"
                className="text-secondary hover:text-accent transition-colors"
              >
                @username
              </a>
            </div>
          </div>

          <div>
            <form className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-primary mb-2"
                >
                  Имя
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="w-full px-4 py-3 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-primary mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full px-4 py-3 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-primary mb-2"
                >
                  Сообщение
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  className="w-full px-4 py-3 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full px-8 py-3 text-base font-medium text-primary-foreground bg-primary hover:bg-secondary rounded-md transition-colors"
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