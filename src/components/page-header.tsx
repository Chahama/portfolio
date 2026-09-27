import { cn } from "@/lib/utils";

type PageHeaderProps = {
  title: string;
  lead: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
};

export function PageHeader({ title, lead, className, children }: PageHeaderProps) {
  return (
    <header className={cn("container pb-12 pt-14 md:pb-16 md:pt-24", className)}>
      <h1 className="font-display text-5xl font-bold leading-[0.95] tracking-[-0.03em] [font-stretch:88%] md:text-7xl">
        {title}
      </h1>
      <div className="mt-6 max-w-prose text-lead text-muted-foreground md:text-xl md:leading-relaxed">
        {lead}
      </div>
      {children}
    </header>
  );
}

type SectionHeadingProps = {
  id?: string;
  title: string;
  description?: React.ReactNode;
  className?: string;
  action?: React.ReactNode;
};

export function SectionHeading({ id, title, description, className, action }: SectionHeadingProps) {
  return (
    <div
      className={cn("flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between", className)}
    >
      <div>
        <h2 id={id} className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-3 max-w-prose text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {action}
    </div>
  );
}
