import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

export default function Media() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen">
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="mb-16">
              <div className="inline-block">
                <div className="h-0.5 bg-accent/60 w-16 mb-4"></div>
                <h1 className="text-5xl font-bold text-primary mb-8">
                  Видео / Медиа
                </h1>
              </div>
              <p className="text-xl text-secondary max-w-3xl">
                Выступления, интервью и образовательные материалы.
              </p>
            </div>

            <div className="space-y-16">
              <div>
                <h2 className="text-2xl font-semibold text-primary mb-8">
                  Видео
                </h2>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="aspect-video bg-card border border-border rounded-lg flex items-center justify-center">
                    <p className="text-text-secondary">Видео 1</p>
                  </div>
                  <div className="aspect-video bg-card border border-border rounded-lg flex items-center justify-center">
                    <p className="text-text-secondary">Видео 2</p>
                  </div>
                  <div className="aspect-video bg-card border border-border rounded-lg flex items-center justify-center">
                    <p className="text-text-secondary">Видео 3</p>
                  </div>
                  <div className="aspect-video bg-card border border-border rounded-lg flex items-center justify-center">
                    <p className="text-text-secondary">Видео 4</p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-primary mb-8">
                  Публикации
                </h2>
                <div className="space-y-6">
                  <div className="border-l-4 border-accent pl-6 py-2">
                    <h3 className="text-lg font-semibold text-primary mb-2">
                      Статьи и материалы
                    </h3>
                    <p className="text-foreground">
                      Публикации о коммуникации, мышлении и информационной среде.
                    </p>
                  </div>
                  <div className="border-l-4 border-accent pl-6 py-2">
                    <h3 className="text-lg font-semibold text-primary mb-2">
                      Подкасты
                    </h3>
                    <p className="text-foreground">
                      Беседы об управлении, критическом мышлении и обучении.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}