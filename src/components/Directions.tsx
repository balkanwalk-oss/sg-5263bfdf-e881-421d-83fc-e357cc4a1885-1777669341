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
    <section className="py-24 bg-background border-t-4 border-primary">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="h-0.5 bg-accent w-8"></div>
              <div className="w-1 h-1 rounded-full bg-accent"></div>
              <div className="h-0.5 bg-accent w-8"></div>
            </div>
            <h2 className="text-4xl font-bold text-primary">
              Направления
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {directions.map((direction, index) => (
            <div 
              key={index} 
              className="group bg-white border-2 border-primary/10 hover:border-primary/30 rounded-lg overflow-hidden transition-all hover:shadow-md"
            >
              <div className="h-1 bg-primary"></div>
              <div className="p-8 space-y-4">
                <div className="inline-block">
                  <h3 className="text-xl font-semibold text-primary mb-2">
                    {direction.title}
                  </h3>
                  <div className="h-0.5 bg-accent/40 w-12 group-hover:w-16 transition-all"></div>
                </div>
                <p className="text-secondary leading-relaxed">
                  {direction.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}