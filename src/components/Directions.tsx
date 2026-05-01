export function Directions() {
  const directions = [
    {
      title: "Коммуникации и управление",
      description:
        "Управленческое взаимодействие, переговоры, сложные разговоры, работа с командами, обучение руководителей.",
    },
    {
      title: "Ясное мышление и восприятие информации",
      description:
        "Когнитивные искажения, принятие решений, критическое мышление, работа с неопределённостью.",
    },
    {
      title: "Обучение и развитие взрослых",
      description:
        "Разработка образовательных программ, корпоративное обучение, развитие навыков мышления и коммуникации.",
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-primary text-center mb-16">
          Направления
        </h2>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {directions.map((direction, index) => (
            <div key={index} className="space-y-4">
              <h3 className="text-xl font-semibold text-primary">
                {direction.title}
              </h3>
              <p className="text-foreground leading-relaxed">
                {direction.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}