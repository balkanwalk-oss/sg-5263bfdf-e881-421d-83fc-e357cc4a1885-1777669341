import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

export default function About() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen">
        <section className="py-24 bg-gradient-to-b from-bg-subtle to-background">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="inline-block">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <div className="h-0.5 bg-accent w-8"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-signature"></div>
                  <div className="h-0.5 bg-accent w-8"></div>
                </div>
                <h1 className="text-5xl font-bold text-primary">
                  Евгения Тополова
                </h1>
              </div>
            </div>

            <div className="space-y-12">
              <div className="bg-white border-2 border-primary/20 rounded-lg overflow-hidden">
                <div className="h-1 bg-primary"></div>
                <div className="p-8 lg:p-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-1 h-6 bg-accent rounded-full"></div>
                    <h2 className="text-2xl font-semibold text-primary">
                      Профессиональный путь
                    </h2>
                  </div>
                  <p className="text-foreground leading-relaxed text-lg">
                    Более 20 лет я работаю в области психологии коммуникаций, управления и обучения взрослых. 
                    Моя экспертность строится на стыке нескольких областей: управленческое взаимодействие, 
                    критическое мышление, анализ информационной среды и разработка образовательных программ.
                  </p>
                </div>
              </div>

              <div className="bg-white border-2 border-primary/20 rounded-lg overflow-hidden">
                <div className="h-1 bg-primary"></div>
                <div className="p-8 lg:p-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-1 h-6 bg-accent rounded-full"></div>
                    <h2 className="text-2xl font-semibold text-primary">
                      Образование и квалификация
                    </h2>
                  </div>
                  <div className="space-y-4">
                    <p className="text-foreground leading-relaxed text-lg">
                      МГУ им. М.В. Ломоносова, факультет психологии (диплом с отличием). 
                      Аспирантура по социальной психологии.
                    </p>
                    <p className="text-foreground leading-relaxed text-lg">
                      Дополнительная подготовка: коучинг, change management, когнитивно-поведенческая терапия (CBT), 
                      проектирование и проведение корпоративного обучения.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white border-2 border-primary/20 rounded-lg overflow-hidden">
                <div className="h-1 bg-primary"></div>
                <div className="p-8 lg:p-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-1 h-6 bg-accent rounded-full"></div>
                    <h2 className="text-2xl font-semibold text-primary">
                      Области работы
                    </h2>
                  </div>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-4">
                      <div className="flex-shrink-0 mt-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                      </div>
                      <span className="text-foreground leading-relaxed text-lg">Коммуникации и управление: переговоры, сложные разговоры, управленческое взаимодействие, развитие руководителей</span>
                    </li>
                    <li className="flex items-start gap-4">
                      <div className="flex-shrink-0 mt-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                      </div>
                      <span className="text-foreground leading-relaxed text-lg">Критическое мышление: когнитивные искажения, принятие решений, работа с неопределённостью</span>
                    </li>
                    <li className="flex items-start gap-4">
                      <div className="flex-shrink-0 mt-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                      </div>
                      <span className="text-foreground leading-relaxed text-lg">Обучение взрослых: проектирование образовательных программ, развитие навыков мышления и коммуникации</span>
                    </li>
                    <li className="flex items-start gap-4">
                      <div className="flex-shrink-0 mt-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                      </div>
                      <span className="text-foreground leading-relaxed text-lg">Анализ информационной среды: восприятие информации, работа с дискурсом, медиаграмотность</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-white border-2 border-primary/20 rounded-lg overflow-hidden">
                <div className="h-1 bg-primary"></div>
                <div className="p-8 lg:p-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-1 h-6 bg-accent rounded-full"></div>
                    <h2 className="text-2xl font-semibold text-primary">
                      Опыт
                    </h2>
                  </div>
                  <div className="space-y-4">
                    <p className="text-foreground leading-relaxed text-lg">
                      Работа с организациями из различных отраслей: банки, промышленность, IT, телеком, 
                      фармацевтика, ритейл, образование, государственные структуры.
                    </p>
                    <p className="text-foreground leading-relaxed text-lg">
                      Проведение тренингов, фасилитаций, стратегических сессий. 
                      Преподавание на программах MBA и Executive MBA.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white border-2 border-primary/20 rounded-lg overflow-hidden">
                <div className="h-1 bg-primary"></div>
                <div className="p-8 lg:p-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-1 h-6 bg-accent rounded-full"></div>
                    <h2 className="text-2xl font-semibold text-primary">
                      Подход
                    </h2>
                  </div>
                  <p className="text-foreground leading-relaxed text-lg">
                    Я работаю с глубоким пониманием психологических механизмов коммуникации и мышления. 
                    Мой подход базируется на исследованиях, критическом анализе и практическом применении. 
                    Я помогаю людям и организациям развивать навыки ясного мышления, эффективной коммуникации 
                    и осознанного восприятия информации.
                  </p>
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