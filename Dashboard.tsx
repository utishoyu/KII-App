import { StatCard } from "@/components/StatCard";
import { OpportunityCard } from "@/components/OpportunityCard";
import { EngagementCard } from "@/components/EngagementCard";
import { LogEngagementDialog } from "@/components/LogEngagementDialog";
import { Activity, Users, Award, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Link } from "wouter";
import type { Profile, Engagement, Opportunity, UserBadge } from "@shared/schema";

export default function Dashboard() {
  const { user } = useAuth();
  
  const { data: profile, isLoading: profileLoading, error: profileError } = useQuery<Profile>({
    queryKey: ["/api/profile"],
  });

  const { data: engagements = [], isLoading: engagementsLoading, error: engagementsError } = useQuery<Engagement[]>({
    queryKey: ["/api/engagements"],
  });

  const { data: opportunities = [], isLoading: opportunitiesLoading, error: opportunitiesError } = useQuery<Opportunity[]>({
    queryKey: ["/api/opportunities"],
  });

  const { data: stats, isLoading: statsLoading, error: statsError } = useQuery<{ totalEngagements: number }>({
    queryKey: ["/api/engagements/stats"],
  });

  const { data: userBadges = [], error: badgesError } = useQuery<UserBadge[]>({
    queryKey: ["/api/badges/user"],
  });

  const recentEngagements = engagements.slice(0, 3);
  const recentOpportunities = opportunities.slice(0, 2);

  const userName = user?.firstName && user?.lastName ? `${user.firstName} ${user.lastName}` : "there";
  
  const isLoading = profileLoading || engagementsLoading || opportunitiesLoading || statsLoading;
  const hasError = profileError || engagementsError || opportunitiesError || statsError || badgesError;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="text-muted-foreground mt-4">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (hasError) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <p className="text-destructive">Failed to load dashboard data. Please try again.</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Welcome back, {userName}</h1>
          <p className="text-muted-foreground mt-1">Here's your engagement overview</p>
        </div>
        <LogEngagementDialog />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Engagements"
          value={stats?.totalEngagements || 0}
          icon={Activity}
          description="Logged activities"
          testId="stat-engagements"
        />
        <StatCard
          title="Collaborations"
          value={engagements.length}
          icon={Users}
          description={`In ${profile?.sector || "various sectors"}`}
          testId="stat-collaborations"
        />
        <StatCard
          title="Badges Earned"
          value={userBadges.length}
          icon={Award}
          description="Achievements unlocked"
          testId="stat-badges"
        />
        <StatCard
          title="County"
          value={profile?.region || "Ireland"}
          icon={TrendingUp}
          description="Your location"
          testId="stat-county"
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-4">
              <CardTitle>Recent Opportunities</CardTitle>
              <Link href="/opportunities" className="text-sm text-primary hover:underline" data-testid="link-view-all-opportunities">
                View all
              </Link>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentOpportunities.length === 0 ? (
                <p className="text-sm text-muted-foreground">No opportunities available yet.</p>
              ) : (
                recentOpportunities.map((opp) => (
                  <OpportunityCard key={opp.id} {...opp} />
                ))
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentEngagements.length === 0 ? (
                <p className="text-sm text-muted-foreground">No engagements logged yet.</p>
              ) : (
                recentEngagements.map((eng) => (
                  <EngagementCard key={eng.id} {...eng} />
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
