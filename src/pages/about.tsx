import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

export default function About() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen">
        <section className="py-24 bg-background">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-block">
                <div className="h-0.5 bg-accent/60 w-16 mx-auto mb-4"></div>
                <h1 className="text-5xl font-bold text-primary">
                  Евгения Тополова
                </h1>
              </div>
            </div>

            <div className="prose prose-lg max-w-none space-y-8">
              <div>
                <h2 className="text-2xl font-semibold text-primary mb-4">
                  Профессиональный путь
                </h2>
                <p className="text-foreground leading-relaxed">
                  Более 20 лет я работаю в области психологии коммуникаций, управления и обучения взрослых. 
                  Моя экспертность строится на стыке нескольких областей: управленческое взаимодействие, 
                  критическое мышление, анализ информационной среды и разработка образовательных программ.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-primary mb-4">
                  Образование и квалификация
                </h2>
                <p className="text-foreground leading-relaxed mb-4">
                  МГУ им. М.В. Ломоносова, факультет психологии (диплом с отличием). 
                  Аспирантура по социальной психологии.
                </p>
                <p className="text-foreground leading-relaxed">
                  Дополнительная подготовка: коучинг, change management, когнитивно-поведенческая терапия (CBT), 
                  проектирование и проведение корпоративного обучения.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-primary mb-4">
                  Области работы
                </h2>
                <ul className="space-y-3">
                  <li className="text-foreground leading-relaxed flex items-start gap-3">
                    <span className="text-accent mt-1 shrink-0">•</span>
                    <span>Коммуникации и управление: переговоры, сложные разговоры, управленческое взаимодействие, развитие руководителей</span>
                  </li>
                  <li className="text-foreground leading-relaxed flex items-start gap-3">
                    <span className="text-accent mt-1 shrink-0">•</span>
                    <span>Критическое мышление: когнитивные искажения, принятие решений, работа с неопределённостью</span>
                  </li>
                  <li className="text-foreground leading-relaxed flex items-start gap-3">
                    <span className="text-accent mt-1 shrink-0">•</span>
                    <span>Обучение взрослых: проектирование образовательных программ, развитие навыков мышления и коммуникации</span>
                  </li>
                  <li className="text-foreground leading-relaxed flex items-start gap-3">
                    <span className="text-accent mt-1 shrink-0">•</span>
                    <span>Анализ информационной среды: восприятие информации, работа с дискурсом, медиаграмотность</span>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-primary mb-4">
                  Опыт
                </h2>
                <p className="text-foreground leading-relaxed mb-4">
                  Работа с организациями из различных отраслей: банки, промышленность, IT, телеком, 
                  фармацевтика, ритейл, образование, государственные структуры.
                </p>
                <p className="text-foreground leading-relaxed">
                  Проведение тренингов, фасилитаций, стратегических сессий. 
                  Преподавание на программах MBA и Executive MBA.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-primary mb-4">
                  Подход
                </h2>
                <p className="text-foreground leading-relaxed">
                  Я работаю с глубоким пониманием психологических механизмов коммуникации и мышления. 
                  Мой подход базируется на исследованиях, критическом анализе и практическом применении. 
                  Я помогаю людям и организациям развивать навыки ясного мышления, эффективной коммуникации 
                  и осознанного восприятия информации.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}