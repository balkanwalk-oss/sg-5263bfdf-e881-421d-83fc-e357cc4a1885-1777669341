import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

export default function Media() {
  const videos = [
    { title: "Видео 1", description: "YouTube embed placeholder" },
    { title: "Видео 2", description: "YouTube embed placeholder" },
    { title: "Видео 3", description: "YouTube embed placeholder" },
    { title: "Видео 4", description: "YouTube embed placeholder" },
  ];

  return (
    <>
      <Navigation />
      <main className="min-h-screen">
        <section className="py-24 bg-gradient-to-b from-bg-subtle to-background">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="mb-16">
              <div className="inline-block">
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-0.5 bg-accent w-8"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-signature"></div>
                  <div className="h-0.5 bg-accent w-8"></div>
                </div>
                <h1 className="text-5xl font-bold text-primary mb-8">
                  Видео / Медиа
                </h1>
              </div>
              <p className="text-xl text-secondary max-w-3xl leading-relaxed">
                Выступления, интервью и образовательные материалы.
              </p>
            </div>

            <div className="space-y-16">
              {/* Video Section */}
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-1 h-6 bg-accent rounded-full"></div>
                  <h2 className="text-2xl font-semibold text-primary">
                    Видео
                  </h2>
                </div>
                <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
                  {videos.map((video, index) => (
                    <div 
                      key={index}
                      className="group bg-white border-2 border-primary/20 hover:border-primary/40 rounded-lg overflow-hidden transition-all hover:shadow-md"
                    >
                      <div className="h-1 bg-primary"></div>
                      {/* Video placeholder */}
                      <div className="aspect-video bg-gradient-to-br from-primary/5 to-secondary/5 flex items-center justify-center relative">
                        {/* Play icon */}
                        <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center group-hover:bg-primary/20 group-hover:border-primary/40 transition-all">
                          <svg
                            className="w-6 h-6 text-primary ml-1"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                        {/* Corner accent */}
                        <div className="absolute top-3 right-3 w-8 h-8">
                          <div className="w-full h-0.5 bg-accent/40"></div>
                          <div className="w-0.5 h-full bg-accent/40 ml-auto"></div>
                        </div>
                      </div>
                      
                      {/* Video info */}
                      <div className="p-4 bg-primary/5">
                        <p className="text-sm font-medium text-primary">{video.title}</p>
                        <p className="text-xs text-text-secondary mt-1">{video.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Publications Section */}
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-1 h-6 bg-accent rounded-full"></div>
                  <h2 className="text-2xl font-semibold text-primary">
                    Публикации
                  </h2>
                </div>
                <div className="space-y-4">
                  <div className="bg-white border-l-4 border-accent pl-6 py-6 pr-6 rounded-r-lg hover:bg-primary/[0.02] transition-colors">
                    <h3 className="text-lg font-semibold text-primary mb-2">
                      Статьи и материалы
                    </h3>
                    <p className="text-foreground leading-relaxed">
                      Публикации о коммуникации, мышлении и информационной среде.
                    </p>
                  </div>
                  <div className="bg-white border-l-4 border-accent pl-6 py-6 pr-6 rounded-r-lg hover:bg-primary/[0.02] transition-colors">
                    <h3 className="text-lg font-semibold text-primary mb-2">
                      Подкасты
                    </h3>
                    <p className="text-foreground leading-relaxed">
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