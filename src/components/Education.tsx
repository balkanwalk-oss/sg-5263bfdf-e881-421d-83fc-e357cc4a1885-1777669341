export function Education() {
  const items = [
    "МГУ им. М.В. Ломоносова, факультет психологии (диплом с отличием)",
    "Аспирантура по социальной психологии",
    "Дополнительная подготовка: коучинг, change management, CBT, корпоративное обучение",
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
              Образование
            </h2>
          </div>
        </div>

        <div className="bg-white border-2 border-primary/20 rounded-lg overflow-hidden">
          <div className="h-1 bg-primary"></div>
          <div className="p-8">
            <ul className="space-y-6">
              {items.map((item, index) => (
                <li key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                  </div>
                  <span className="text-lg text-foreground leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}