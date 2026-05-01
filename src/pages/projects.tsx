import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ProjectCard } from "@/components/ProjectCard";

export default function Projects() {
  const projects = [
    {
      title: "Кот Мёбиуса",
      description:
        "Медийный проект о ясном мышлении, коммуникации и восприятии информации. " +
        "Публикации, подкасты и образовательные материалы для широкой интеллектуальной аудитории.",
      audience: "широкая интеллектуальная аудитория",
      status: "запуск",
    },
    {
      title: "Поток дня",
      description:
        "Инструмент для наблюдения за временем и вниманием. " +
        "Помогает людям с проектной занятостью осознанно распределять внимание и управлять энергией.",
      audience: "люди с проектной занятостью",
      status: "в разработке",
    },
    {
      title: "Лаборатория дискурса",
      description:
        "Исследовательская платформа анализа общественного дискурса. " +
        "Методы и инструменты для систематического анализа публичной коммуникации и информационных потоков.",
      audience: "исследователи и аналитики",
      status: "в разработке",
    },
    {
      title: "Гибкое обучение",
      description:
        "Методический проект о проектировании обучения для взрослых. " +
        "Принципы, подходы и практики разработки образовательных программ с учётом особенностей взрослых учащихся.",
      audience: "преподаватели и методисты",
      status: "концепция",
    },
  ];

  return (
    <>
      <Navigation />
      <main className="min-h-screen">
        <section className="py-24 bg-gradient-to-b from-bg-subtle to-background">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="mb-16">
              <div className="inline-block">
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-0.5 bg-accent w-8"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-signature"></div>
                  <div className="h-0.5 bg-accent w-8"></div>
                </div>
                <h1 className="text-5xl font-bold text-primary mb-8">Проекты</h1>
              </div>
              <p className="text-xl text-secondary max-w-3xl leading-relaxed">
                Мои проекты объединяют исследование мышления, коммуникации и того, 
                как люди воспринимают информацию в цифровой среде.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
              {projects.map((project, index) => (
                <ProjectCard key={index} {...project} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}