export function Expertise() {
  const points = [
    "Более 20 лет в обучении, консалтинге и разработке образовательных программ для бизнеса.",
    "Работа с руководителями, командами и организационным развитием.",
    "Проведение тренингов, фасилитаций и стратегических сессий.",
    "Преподавание на программах MBA и Executive MBA.",
  ];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block">
            <div className="h-0.5 bg-accent/60 w-16 mx-auto mb-4"></div>
            <h2 className="text-4xl font-bold text-primary">
              Экспертность
            </h2>
          </div>
        </div>

        <div className="space-y-6">
          {points.map((point, index) => (
            <p key={index} className="text-lg text-foreground leading-relaxed">
              {point}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}