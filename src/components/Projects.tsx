import { ProjectCard } from "@/components/ProjectCard";

export function Projects() {
  const projects = [
    {
      title: "Кот Мёбиуса",
      description:
        "Медийный проект о ясном мышлении, коммуникации и восприятии информации.",
      audience: "широкая интеллектуальная аудитория",
      status: "запуск",
    },
    {
      title: "Поток дня",
      description: "Инструмент для наблюдения за временем и вниманием.",
      audience: "люди с проектной занятостью",
      status: "в разработке",
    },
    {
      title: "Лаборатория дискурса",
      description:
        "Исследовательская платформа анализа общественного дискурса.",
      audience: "исследователи и аналитики",
      status: "в разработке",
    },
    {
      title: "Гибкое обучение",
      description:
        "Методический проект о проектировании обучения для взрослых.",
      audience: "преподаватели и методисты",
      status: "концепция",
    },
  ];

  return (
    <section className="py-24 bg-bg-subtle border-t-4 border-primary">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="h-0.5 bg-accent w-8"></div>
              <div className="w-1 h-1 rounded-full bg-accent"></div>
              <div className="h-0.5 bg-accent w-8"></div>
            </div>
            <h2 className="text-4xl font-bold text-primary">
              Проекты
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}