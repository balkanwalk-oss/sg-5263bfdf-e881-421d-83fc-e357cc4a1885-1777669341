import Link from "next/link";
import { useRouter } from "next/router";

export function Navigation() {
  const router = useRouter();
  const isEnglish = router.pathname.startsWith("/en");

  const links = isEnglish
    ? [
        { href: "/en", label: "Home" },
        { href: "/en/about", label: "About" },
        { href: "/en/projects", label: "Projects" },
        { href: "/en/media", label: "Media" },
        { href: "/en/contact", label: "Contact" },
      ]
    : [
        { href: "/", label: "Главная" },
        { href: "/about", label: "О себе" },
        { href: "/projects", label: "Проекты" },
        { href: "/media", label: "Медиа" },
        { href: "/contact", label: "Контакты" },
      ];

  const languageToggle = {
    href: isEnglish ? "/" : "/en",
    label: isEnglish ? "RU" : "EN",
  };

  return (
    <nav className="border-b border-border/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            href={isEnglish ? "/en" : "/"}
            className="font-display text-lg font-bold text-primary hover:text-primary/80 transition-colors"
          >
            {isEnglish ? "Evgenia Topolova" : "Евгения Тополова"}
          </Link>

          <div className="flex items-center gap-8">
            <div className="hidden md:flex items-center gap-6">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors relative group ${
                    router.pathname === link.href
                      ? "text-primary"
                      : "text-text-secondary hover:text-accent"
                  }`}
                >
                  {link.label}
                  {router.pathname === link.href && (
                    <span className="absolute -bottom-[17px] left-0 right-0 h-0.5 bg-accent"></span>
                  )}
                  {router.pathname !== link.href && (
                    <span className="absolute -bottom-[17px] left-0 right-0 h-0.5 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
                  )}
                </Link>
              ))}
            </div>

            <Link
              href={languageToggle.href}
              className="text-sm font-medium text-text-secondary hover:text-accent transition-colors border-2 border-accent/30 hover:border-accent px-3 py-1.5 rounded-md"
            >
              {languageToggle.label}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}