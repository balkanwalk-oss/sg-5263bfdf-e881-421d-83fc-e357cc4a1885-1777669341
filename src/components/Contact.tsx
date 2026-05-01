export function Contact() {
  return (
    <section className="py-24 bg-background border-t-4 border-primary">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="h-0.5 bg-accent w-8"></div>
              <div className="w-1 h-1 rounded-full bg-accent"></div>
              <div className="h-0.5 bg-accent w-8"></div>
            </div>
            <h2 className="text-4xl font-bold text-primary">
              Контакты
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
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

          {/* Contact Form */}
          <div className="bg-white border-2 border-primary/20 rounded-lg overflow-hidden">
            <div className="h-1 bg-primary"></div>
            <div className="p-8">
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
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all"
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
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all"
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
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-3.5 text-base font-medium text-white bg-primary hover:bg-primary/90 rounded-lg transition-all shadow-sm hover:shadow-md"
                >
                  Отправить
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}