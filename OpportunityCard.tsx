import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Briefcase } from "lucide-react";
import { Link } from "wouter";

export interface OpportunityCardProps {
  id: string;
  title: string;
  partner: string;
  sector: string;
  region: string;
  deadline: string;
  description: string;
  type: string;
}

export function OpportunityCard({
  id,
  title,
  partner,
  sector,
  region,
  deadline,
  description,
  type,
}: OpportunityCardProps) {
  return (
    <Card className="hover-elevate transition-all" data-testid={`card-opportunity-${id}`}>
      <CardHeader className="space-y-3">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1 flex-1">
            <CardTitle className="text-lg leading-tight">{title}</CardTitle>
            <p className="text-sm text-muted-foreground">{partner}</p>
          </div>
          <Badge variant="secondary" data-testid={`badge-type-${id}`}>{type}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm line-clamp-2">{description}</p>
        <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Briefcase className="h-4 w-4" />
            <span>{sector}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="h-4 w-4" />
            <span>{region}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4" />
            <span>{deadline}</span>
          </div>
        </div>
        <Link href={`/opportunities/${id}`}>
          <Button className="w-full" data-testid={`button-view-opportunity-${id}`}>
            View Details
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
