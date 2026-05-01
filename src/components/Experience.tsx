export function Experience() {
  return (
    <section className="py-24 bg-bg-subtle border-t-4 border-primary">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="h-0.5 bg-accent w-8"></div>
              <div className="w-1 h-1 rounded-full bg-accent"></div>
              <div className="h-0.5 bg-accent w-8"></div>
            </div>
            <h2 className="text-4xl font-bold text-primary">
              Опыт работы с организациями
            </h2>
          </div>
        </div>

        <div className="bg-white border-2 border-primary/20 rounded-lg overflow-hidden">
          <div className="h-1 bg-primary"></div>
          <div className="p-8 lg:p-12">
            <p className="text-lg text-foreground leading-relaxed text-center max-w-3xl mx-auto">
              Опыт работы с организациями из различных отраслей: банки,
              промышленность, IT, телеком, фарма, ритейл, образование,
              государственные структуры.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}