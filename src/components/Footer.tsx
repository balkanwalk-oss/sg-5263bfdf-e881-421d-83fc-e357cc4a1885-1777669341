import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t-4 border-primary bg-primary/5 mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-1 h-1 rounded-full bg-accent"></div>
            <div className="text-sm text-primary">
              © {currentYear} Евгения Тополова
            </div>
          </div>

          <div className="flex items-center gap-6">
            <Link
              href="/about"
              className="text-sm text-primary hover:text-accent transition-colors"
            >
              О себе
            </Link>
            <span className="text-primary/30">•</span>
            <Link
              href="/projects"
              className="text-sm text-primary hover:text-accent transition-colors"
            >
              Проекты
            </Link>
            <span className="text-primary/30">•</span>
            <Link
              href="/contact"
              className="text-sm text-primary hover:text-accent transition-colors"
            >
              Контакты
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}