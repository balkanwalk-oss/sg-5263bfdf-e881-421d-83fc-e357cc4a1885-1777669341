import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="absolute inset-0 opacity-[0.03]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="mobius-pattern"
              x="0"
              y="0"
              width="200"
              height="200"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 100 50 Q 150 75 150 100 T 100 150 Q 50 125 50 100 T 100 50"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
                className="text-primary"
              />
              <circle
                cx="100"
                cy="100"
                r="60"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.3"
                className="text-secondary"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#mobius-pattern)" />
        </svg>
      </div>

      <div className="relative max-w-5xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
        <div className="text-center space-y-8">
          <h1 className="text-5xl lg:text-6xl font-bold text-primary tracking-tight">
            Евгения Тополова
          </h1>

          <p className="text-2xl lg:text-3xl font-display font-semibold text-secondary max-w-3xl mx-auto">
            Психология коммуникаций, управления и информационной среды
          </p>

          <div className="max-w-2xl mx-auto space-y-4 text-lg text-foreground leading-relaxed">
            <p>
              Я работаю на стыке психологии коммуникаций, управления людьми и
              командами, обучения взрослых и анализа информационной среды.
            </p>
            <p>
              Мои проекты объединяют исследование мышления, коммуникации и того,
              как люди воспринимают информацию в цифровой среде.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center px-8 py-3 text-base font-medium text-accent-foreground bg-accent hover:bg-accent/90 rounded-md transition-colors min-w-[160px]"
            >
              Проекты
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 text-base font-medium text-primary bg-background border border-border hover:bg-muted rounded-md transition-colors min-w-[160px]"
            >
              Связаться
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}