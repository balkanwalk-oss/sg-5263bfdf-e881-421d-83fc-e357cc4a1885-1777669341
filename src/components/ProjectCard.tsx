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
  const statusVariant = (status: string) => {
    const normalized = status.toLowerCase();
    if (normalized.includes("запуск")) return "default";
    if (normalized.includes("разработк")) return "secondary";
    if (normalized.includes("концепция")) return "outline";
    return "secondary";
  };

  return (
    <div className="group border border-border rounded-lg p-6 hover:border-primary transition-colors bg-card h-full flex flex-col">
      <div className="flex-1 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-semibold text-primary group-hover:text-secondary transition-colors">
            {title}
          </h3>
          <Badge variant={statusVariant(status)} className="shrink-0">
            {status}
          </Badge>
        </div>

        <p className="text-foreground leading-relaxed">{description}</p>

        <p className="text-sm text-text-secondary">
          <span className="font-medium">Для кого:</span> {audience}
        </p>
      </div>

      {link && (
        <div className="mt-6 pt-6 border-t border-border">
          <Link
            href={link}
            className="text-sm font-medium text-primary hover:text-secondary transition-colors inline-flex items-center gap-2"
          >
            Подробнее
            <svg
              className="w-4 h-4"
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
  );
}