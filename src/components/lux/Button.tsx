import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const luxButtonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-display text-[0.78rem] font-semibold uppercase tracking-[0.14em] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 rounded-xs",
  {
    variants: {
      variant: {
        solid: "bg-ink text-bone hover:bg-ink-soft",
        copper: "bg-accent text-accent-foreground hover:brightness-110",
        outline: "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-bone",
        onDark: "border border-bone/30 text-bone hover:bg-bone hover:text-ink",
        ghost: "text-ink hover:text-accent",
        link: "text-accent underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        sm: "h-10 px-4",
        md: "h-12 px-6",
        lg: "h-14 px-8",
      },
    },
    defaultVariants: { variant: "solid", size: "md" },
  },
);

export function LuxButton({
  className,
  variant,
  size,
  asChild,
  ...props
}: ComponentProps<"button"> & VariantProps<typeof luxButtonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(luxButtonVariants({ variant, size }), className)} {...props} />;
}