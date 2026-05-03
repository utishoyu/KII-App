import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Briefcase, ArrowLeft, Building2 } from "lucide-react";
import type { Opportunity } from "@shared/schema";

export default function OpportunityDetail() {
  const [match, params] = useRoute("/opportunities/:id");
  const opportunityId = params?.id;

  const { data: opportunities = [], isLoading } = useQuery<Opportunity[]>({
    queryKey: ["/api/opportunities"],
  });

  const opportunity = opportunities.find((opp) => opp.id === opportunityId);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!opportunity) {
    return (
      <div className="space-y-6">
        <Link href="/opportunities">
          <Button variant="ghost" data-testid="button-back-to-opportunities">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Opportunities
          </Button>
        </Link>
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">Opportunity not found</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link href="/opportunities">
        <Button variant="ghost" data-testid="button-back-to-opportunities">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Opportunities
        </Button>
      </Link>

      <Card>
        <CardHeader className="space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2 flex-1">
              <CardTitle className="text-2xl" data-testid="text-opportunity-title">
                {opportunity.title}
              </CardTitle>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Building2 className="h-4 w-4" />
                <span data-testid="text-partner-name">{opportunity.partner}</span>
              </div>
            </div>
            <Badge variant="secondary" data-testid="badge-opportunity-type">
              {opportunity.type}
            </Badge>
          </div>

          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-2" data-testid="info-sector">
              <Briefcase className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">Sector:</span>
              <span className="text-muted-foreground">{opportunity.sector}</span>
            </div>
            <div className="flex items-center gap-2" data-testid="info-region">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">Region:</span>
              <span className="text-muted-foreground">{opportunity.region}</span>
            </div>
            <div className="flex items-center gap-2" data-testid="info-deadline">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">Deadline:</span>
              <span className="text-muted-foreground">{opportunity.deadline}</span>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-3">Description</h3>
            <p className="text-muted-foreground leading-relaxed" data-testid="text-description">
              {opportunity.description}
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3">Partner Organization</h3>
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground" data-testid="text-partner-organization">
                {opportunity.partner}
              </span>
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              To express interest in this opportunity, please reach out to {opportunity.partner} through official channels.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
