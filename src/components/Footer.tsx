import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/60 bg-primary/[0.02] mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-1 h-1 rounded-full bg-accent"></div>
            <div className="text-sm text-text-secondary">
              © {currentYear} Евгения Тополова
            </div>
          </div>

          <div className="flex items-center gap-6">
            <Link
              href="/about"
              className="text-sm text-text-secondary hover:text-accent transition-colors"
            >
              О себе
            </Link>
            <span className="text-text-secondary/30">•</span>
            <Link
              href="/projects"
              className="text-sm text-text-secondary hover:text-accent transition-colors"
            >
              Проекты
            </Link>
            <span className="text-text-secondary/30">•</span>
            <Link
              href="/contact"
              className="text-sm text-text-secondary hover:text-accent transition-colors"
            >
              Контакты
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}