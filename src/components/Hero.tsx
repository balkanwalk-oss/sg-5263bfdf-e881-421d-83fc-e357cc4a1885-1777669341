import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-bg-subtle to-background">
      {/* Geometric background pattern */}
      <div className="absolute inset-0 opacity-[0.06]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="mobius-pattern"
              x="0"
              y="0"
              width="400"
              height="400"
              patternUnits="userSpaceOnUse"
            >
              {/* Möbius curves */}
              <path
                d="M 200 100 Q 280 140 280 200 T 200 300 Q 120 260 120 200 T 200 100"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                className="text-primary"
              />
              <path
                d="M 150 150 Q 230 190 230 250 T 150 350"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.8"
                className="text-secondary"
              />
              {/* Ripple circles */}
              <circle
                cx="200"
                cy="200"
                r="100"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
                className="text-accent/30"
              />
              <circle
                cx="200"
                cy="200"
                r="140"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.3"
                className="text-accent/20"
              />
              {/* Geometric lines */}
              <line
                x1="100"
                y1="100"
                x2="300"
                y2="100"
                stroke="currentColor"
                strokeWidth="0.5"
                className="text-primary/30"
              />
              <line
                x1="100"
                y1="300"
                x2="300"
                y2="300"
                stroke="currentColor"
                strokeWidth="0.5"
                className="text-primary/30"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#mobius-pattern)" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative max-w-5xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
        <div className="text-center space-y-8">
          <div className="inline-block">
            <h1 className="text-5xl lg:text-6xl font-bold text-primary tracking-tight mb-4">
              Евгения Тополова
            </h1>
            <div className="flex items-center justify-center gap-2">
              <div className="h-0.5 bg-accent w-8"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-signature"></div>
              <div className="h-0.5 bg-accent w-8"></div>
            </div>
          </div>

          <p className="text-2xl lg:text-3xl font-display font-semibold text-primary/90 max-w-3xl mx-auto leading-snug">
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
              className="inline-flex items-center justify-center px-8 py-3.5 text-base font-medium text-primary-foreground bg-primary hover:bg-primary/90 rounded-lg transition-all shadow-sm hover:shadow-md min-w-[180px]"
            >
              Проекты
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3.5 text-base font-medium text-primary bg-background border-2 border-primary/20 hover:border-accent hover:bg-muted/30 rounded-lg transition-all min-w-[180px]"
            >
              Связаться
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}