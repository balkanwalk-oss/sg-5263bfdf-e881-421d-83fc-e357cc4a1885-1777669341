import Link from "next/link";
import { Badge } from "@/components/ui/badge";

interface ProjectCardProps {
  title: string;
  description: string;
  audience: string;
  status: string;
  link?: string;
}

export function ProjectCard({
  title,
  description,
  audience,
  status,
  link,
}: ProjectCardProps) {
  const getStatusConfig = (status: string) => {
    const normalized = status.toLowerCase();
    if (normalized.includes("запуск") || normalized.includes("launching")) {
      return { 
        variant: "default" as const, 
        className: "bg-primary/10 text-primary border-primary/20 font-medium"
      };
    }
    if (normalized.includes("разработк") || normalized.includes("development")) {
      return { 
        variant: "secondary" as const, 
        className: "bg-secondary/10 text-secondary border-secondary/20 font-medium"
      };
    }
    if (normalized.includes("концепция") || normalized.includes("concept")) {
      return { 
        variant: "outline" as const, 
        className: "bg-accent/5 text-accent border-accent/30 font-medium"
      };
    }
    return { 
      variant: "secondary" as const, 
      className: "bg-secondary/10 text-secondary border-secondary/20 font-medium"
    };
  };

  const statusConfig = getStatusConfig(status);

  return (
    <div className="group bg-background border-2 border-border hover:border-accent/40 rounded-lg overflow-hidden transition-all hover:shadow-md h-full flex flex-col">
      {/* Subtle top accent line */}
      <div className="h-1 bg-gradient-to-r from-transparent via-accent/30 to-transparent group-hover:via-accent/50 transition-all"></div>
      
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex-1 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-xl font-semibold text-primary group-hover:text-primary/80 transition-colors leading-tight">
              {title}
            </h3>
            <Badge className={statusConfig.className}>
              {status}
            </Badge>
          </div>

          <p className="text-foreground leading-relaxed">{description}</p>

          <div className="flex items-start gap-2 pt-2">
            <span className="text-accent text-sm mt-0.5">•</span>
            <p className="text-sm text-text-secondary">
              <span className="font-medium text-primary">Для кого:</span> {audience}
            </p>
          </div>
        </div>

        {link && (
          <div className="mt-6 pt-6 border-t border-border/60">
            <Link
              href={link}
              className="text-sm font-medium text-primary hover:text-accent transition-colors inline-flex items-center gap-2 group/link"
            >
              Подробнее
              <svg
                className="w-4 h-4 group-hover/link:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}