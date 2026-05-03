import { Card, CardContent } from "@/components/ui/card";
import { Award, Star, Sparkles, Trophy, Target, Flame } from "lucide-react";
import { LucideIcon } from "lucide-react";

const badgeIcons: Record<string, LucideIcon> = {
  "First Engagement": Star,
  "10 Engagements": Award,
  "Sector Leader": Trophy,
  "Impact Maker": Sparkles,
  "Collaborator": Target,
  "Streak Master": Flame,
};

const badgeColors = {
  earned: "text-primary bg-primary/10",
  locked: "text-muted-foreground bg-muted",
};

export interface BadgeDisplayProps {
  name: string;
  earned: boolean;
  description: string;
}

export function BadgeDisplay({ name, earned, description }: BadgeDisplayProps) {
  const Icon = badgeIcons[name] || Award;
  const colorClass = badgeColors[earned ? "earned" : "locked"];
  
  return (
    <Card 
      className={`aspect-square hover-elevate transition-all ${earned ? "" : "opacity-60"}`}
      data-testid={`badge-${name.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <CardContent className="p-4 flex flex-col items-center justify-center h-full text-center space-y-2">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${colorClass}`}>
          <Icon className="h-6 w-6" />
        </div>
        <div className="space-y-1">
          <p className="font-semibold text-sm">{name}</p>
          <p className="text-xs text-muted-foreground line-clamp-2">{description}</p>
        </div>
      </CardContent>
    </Card>
  );
}
