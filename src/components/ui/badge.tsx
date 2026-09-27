import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva("inline-flex items-center rounded-md font-medium leading-none", {
  variants: {
    variant: {
      default: "border border-border bg-card px-2.5 py-1.5 text-[0.8125rem] text-foreground",
      subtle: "bg-secondary px-2 py-1 text-xs text-muted-foreground",
      accent: "bg-accent px-2.5 py-1.5 text-[0.8125rem] text-accent-foreground",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
