export function Media() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block">
            <div className="h-0.5 bg-accent/60 w-16 mx-auto mb-4"></div>
            <h2 className="text-4xl font-bold text-primary">
              Видео / Медиа
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
            <p className="text-text-secondary">Видео 1</p>
          </div>
          <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
            <p className="text-text-secondary">Видео 2</p>
          </div>
        </div>
      </div>
    </section>
  );
}