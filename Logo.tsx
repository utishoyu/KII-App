import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "full" | "compact";
  className?: string;
}

export function Logo({ variant = "full", className }: LogoProps) {
  if (variant === "compact") {
    return (
      <div className={cn("flex items-center gap-3", className)}>
        <span className="text-2xl font-bold">KII</span>
        <div className="flex flex-col leading-tight">
          <span className="text-xs text-muted-foreground">Knowledge</span>
          <span className="text-xs text-muted-foreground">Interaction</span>
          <span className="text-xs text-muted-foreground">Ireland</span>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("flex items-center gap-3", className)} data-testid="logo-kii">
      <span className="text-3xl font-bold">KII</span>
      <div className="flex flex-col leading-tight">
        <span className="text-xs text-muted-foreground">Knowledge</span>
        <span className="text-xs text-muted-foreground">Interaction</span>
        <span className="text-xs text-muted-foreground">Ireland</span>
      </div>
    </div>
  );
}
