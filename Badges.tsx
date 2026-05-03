import { BadgeDisplay } from "@/components/BadgeDisplay";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useQuery } from "@tanstack/react-query";
import type { Badge as BadgeType, UserBadge } from "@shared/schema";

export default function Badges() {
  const { data: allBadges = [], isLoading: badgesLoading, error: badgesError } = useQuery<BadgeType[]>({
    queryKey: ["/api/badges"],
  });

  const { data: userBadges = [], isLoading: userBadgesLoading, error: userBadgesError } = useQuery<UserBadge[]>({
    queryKey: ["/api/badges/user"],
  });

  const { data: stats, isLoading: statsLoading } = useQuery<{ totalEngagements: number }>({
    queryKey: ["/api/engagements/stats"],
  });

  const isLoading = badgesLoading || userBadgesLoading || statsLoading;
  const hasError = badgesError || userBadgesError;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="text-muted-foreground mt-4">Loading badges...</p>
        </div>
      </div>
    );
  }

  if (hasError) {
    return (
      <div className="text-center py-12">
        <p className="text-destructive">Failed to load badges. Please try again.</p>
      </div>
    );
  }

  const userBadgeIds = new Set(userBadges.map((ub) => ub.badgeId));
  const earnedBadges = allBadges.filter((b) => userBadgeIds.has(b.id));
  const lockedBadges = allBadges.filter((b) => !userBadgeIds.has(b.id));

  const progressPercent = allBadges.length > 0 
    ? Math.round((earnedBadges.length / allBadges.length) * 100) 
    : 0;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">My Badges</h1>
        <p className="text-muted-foreground mt-1">
          Recognition for your engagement milestones and impact
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Badges Earned</span>
                <span className="font-medium">{earnedBadges.length} of {allBadges.length}</span>
              </div>
              <Progress value={progressPercent} />
            </div>
            <div className="pt-4 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Total Engagements</span>
                <span className="font-semibold" data-testid="text-total-engagements">{stats?.totalEngagements || 0}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="md:col-span-2 space-y-6">
          <div>
            <h2 className="text-xl font-semibold mb-4">Earned Badges</h2>
            {earnedBadges.length === 0 ? (
              <p className="text-muted-foreground">No badges earned yet. Start logging engagements to earn badges!</p>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {earnedBadges.map((badge) => (
                  <BadgeDisplay key={badge.id} name={badge.name} description={badge.description} earned={true} />
                ))}
              </div>
            )}
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4">Locked Badges</h2>
            {lockedBadges.length === 0 ? (
              <p className="text-muted-foreground">You've earned all badges! Congratulations!</p>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {lockedBadges.map((badge) => (
                  <BadgeDisplay key={badge.id} name={badge.name} description={badge.description} earned={false} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
