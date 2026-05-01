export function Media() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-primary text-center mb-16">
          Видео / Медиа
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Placeholder for YouTube embeds */}
          <div className="aspect-video bg-card border border-border rounded-lg flex items-center justify-center">
            <p className="text-text-secondary">Видео 1</p>
          </div>
          <div className="aspect-video bg-card border border-border rounded-lg flex items-center justify-center">
            <p className="text-text-secondary">Видео 2</p>
          </div>
        </div>
      </div>
    </section>
  );
}