export function Education() {
  const items = [
    "МГУ им. М.В. Ломоносова, факультет психологии (диплом с отличием)",
    "Аспирантура по социальной психологии",
    "Дополнительная подготовка: коучинг, change management, CBT, корпоративное обучение",
  ];

  return (
    <section className="py-24 bg-bg-subtle">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block">
            <div className="h-0.5 bg-accent/60 w-16 mx-auto mb-4"></div>
            <h2 className="text-4xl font-bold text-primary">
              Образование
            </h2>
          </div>
        </div>

        <ul className="space-y-4">
          {items.map((item, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="text-accent mt-1.5">•</span>
              <span className="text-lg text-foreground leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}