import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-muted/30 mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-sm text-text-secondary">
            © {currentYear} Евгения Тополова
          </div>

          <div className="flex items-center gap-6">
            <Link
              href="/about"
              className="text-sm text-text-secondary hover:text-primary transition-colors"
            >
              О себе
            </Link>
            <Link
              href="/projects"
              className="text-sm text-text-secondary hover:text-primary transition-colors"
            >
              Проекты
            </Link>
            <Link
              href="/contact"
              className="text-sm text-text-secondary hover:text-primary transition-colors"
            >
              Контакты
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}