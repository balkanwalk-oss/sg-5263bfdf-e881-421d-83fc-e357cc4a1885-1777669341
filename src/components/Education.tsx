export function Education() {
  const items = [
    "МГУ им. М.В. Ломоносова, факультет психологии (диплом с отличием)",
    "Аспирантура по социальной психологии",
    "Дополнительная подготовка: коучинг, change management, CBT, корпоративное обучение",
  ];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-primary text-center mb-16">
          Образование
        </h2>

        <ul className="space-y-4">
          {items.map((item, index) => (
            <li
              key={index}
              className="text-lg text-foreground leading-relaxed flex items-start gap-3"
            >
              <span className="text-accent mt-1 shrink-0">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}