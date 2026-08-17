import { forwardRef } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "ghost" | "solid" | "panel";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "ghost", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex h-8 items-center justify-center gap-2 rounded-md px-2.5 text-sm font-medium outline-none transition",
          "focus-visible:ring-2 focus-visible:ring-obsidian-accent/60 disabled:pointer-events-none disabled:opacity-50",
          variant === "ghost" && "text-obsidian-faint hover:bg-obsidian-raised hover:text-obsidian-text",
          variant === "solid" && "bg-obsidian-accent text-white hover:brightness-110",
          variant === "panel" && "border border-obsidian-line bg-obsidian-panel text-obsidian-text hover:bg-obsidian-raised",
          className,
        )}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";
