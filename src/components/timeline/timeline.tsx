import { TimelineProgress } from "@/components/timeline/timeline-progress";
import { cn } from "@/lib/utils";

/*
 * Layout (md and up):             Mobile:
 *   period  │ ● title               │ ● period
 *           │   content             │   title
 *                                   │   content
 * The rail sits at the start of the content column; dots are centered on it.
 */

type TimelineProps = {
  children: React.ReactNode;
  className?: string;
  label: string;
};

export function Timeline({ children, className, label }: TimelineProps) {
  return (
    <div className={cn("relative", className)}>
      <TimelineProgress className="bottom-3 left-[7px] top-3 md:left-[calc(11rem+7px)]" />
      <ol aria-label={label} className="relative">
        {children}
      </ol>
    </div>
  );
}

type TimelineItemProps = {
  id?: string;
  period: string;
  current?: boolean;
  children: React.ReactNode;
};

export function TimelineItem({ id, period, current, children }: TimelineItemProps) {
  return (
    <li
      id={id}
      className="relative grid gap-y-2 pb-14 pl-9 last:pb-0 md:grid-cols-[11rem_1fr] md:pl-0"
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute left-0 top-[5px] size-[15px] rounded-full border-2 border-primary md:left-[11rem]",
          current ? "bg-primary" : "bg-background",
        )}
      />
      <p className="text-[0.9375rem] font-medium text-muted-foreground md:pr-6 md:pt-px">
        {period}
        {current ? <span className="sr-only"> (current)</span> : null}
      </p>
      <div className="md:pl-10">{children}</div>
    </li>
  );
}
