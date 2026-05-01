export function Expertise() {
  const points = [
    "Более 20 лет в обучении, консалтинге и разработке образовательных программ для бизнеса.",
    "Работа с руководителями, командами и организационным развитием.",
    "Проведение тренингов, фасилитаций и стратегических сессий.",
    "Преподавание на программах MBA и Executive MBA.",
  ];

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
              Экспертность
            </h2>
          </div>
        </div>

        <div className="bg-white border-2 border-primary/20 rounded-lg overflow-hidden">
          <div className="h-1 bg-primary"></div>
          <div className="p-8 lg:p-12">
            <div className="space-y-6">
              {points.map((point, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                  </div>
                  <p className="text-lg text-foreground leading-relaxed">
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}