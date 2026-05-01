export function Media() {
  const videos = [
    { title: "Видео 1", description: "YouTube embed placeholder" },
    { title: "Видео 2", description: "YouTube embed placeholder" },
    { title: "Видео 3", description: "YouTube embed placeholder" },
    { title: "Видео 4", description: "YouTube embed placeholder" },
  ];

  return (
    <section className="py-24 bg-bg-subtle border-t-4 border-primary">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="h-0.5 bg-accent w-8"></div>
              <div className="w-1 h-1 rounded-full bg-accent"></div>
              <div className="h-0.5 bg-accent w-8"></div>
            </div>
            <h2 className="text-4xl font-bold text-primary">
              Видео / Медиа
            </h2>
          </div>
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
    </section>
  );
}