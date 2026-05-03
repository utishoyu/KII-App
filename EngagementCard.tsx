import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Radio, Users, FileCheck, MessageSquare, LucideIcon } from "lucide-react";

const typeIcons: Record<string, LucideIcon> = {
  "Workshop": Users,
  "Media": Radio,
  "Policy Input": FileCheck,
  "Consultation": MessageSquare,
  "Publication": FileText,
};

export interface EngagementCardProps {
  id: string;
  type: string;
  title: string;
  partner: string;
  date: string;
  sector: string;
}

export function EngagementCard({
  id,
  type,
  title,
  partner,
  date,
  sector,
}: EngagementCardProps) {
  const Icon = typeIcons[type] || FileText;
  
  return (
    <Card className="border-l-4 border-l-primary" data-testid={`card-engagement-${id}`}>
      <CardContent className="p-4 space-y-2">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 flex-1">
            <div className="mt-0.5">
              <Icon className="h-4 w-4 text-primary" />
            </div>
            <div className="space-y-1 flex-1 min-w-0">
              <p className="font-medium text-sm leading-tight">{title}</p>
              <p className="text-sm text-muted-foreground">{partner}</p>
            </div>
          </div>
          <Badge variant="outline" className="text-xs shrink-0" data-testid={`badge-sector-${id}`}>
            {sector}
          </Badge>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground pl-7">
          <Badge variant="secondary" className="text-xs" data-testid={`badge-type-${id}`}>{type}</Badge>
          <span>•</span>
          <span>{date}</span>
        </div>
      </CardContent>
    </Card>
  );
}
