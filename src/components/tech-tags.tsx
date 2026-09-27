import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type TechTagsProps = {
  items: readonly string[];
  label?: string;
  className?: string;
  variant?: "default" | "subtle" | "accent";
};

export function TechTags({
  items,
  label = "Technologies",
  className,
  variant = "default",
}: TechTagsProps) {
  return (
    <ul aria-label={label} className={cn("flex flex-wrap gap-1.5", className)}>
      {items.map((item) => (
        <li key={item}>
          <Badge variant={variant}>{item}</Badge>
        </li>
      ))}
    </ul>
  );
}
