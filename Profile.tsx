import { ProfileHeader } from "@/components/ProfileHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EngagementCard } from "@/components/EngagementCard";
import { BadgeDisplay } from "@/components/BadgeDisplay";
import { EditProfileDialog } from "@/components/EditProfileDialog";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import type { Profile as ProfileType, Engagement, Badge as BadgeType, UserBadge } from "@shared/schema";
import { format } from "date-fns";

export default function Profile() {
  const { user } = useAuth();
  
  const { data: profile, isLoading: profileLoading, error: profileError } = useQuery<ProfileType>({
    queryKey: ["/api/profile"],
  });

  const { data: engagements = [], isLoading: engagementsLoading } = useQuery<Engagement[]>({
    queryKey: ["/api/engagements"],
  });

  const { data: allBadges = [], isLoading: badgesLoading } = useQuery<BadgeType[]>({
    queryKey: ["/api/badges"],
  });

  const { data: userBadges = [], isLoading: userBadgesLoading } = useQuery<UserBadge[]>({
    queryKey: ["/api/badges/user"],
  });

  const isLoading = profileLoading || engagementsLoading || badgesLoading || userBadgesLoading;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="text-muted-foreground mt-4">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (profileError) {
    return (
      <div className="text-center py-12">
        <p className="text-destructive">Failed to load profile. Please try again.</p>
      </div>
    );
  }

  const userBadgeIds = new Set(userBadges.map((ub) => ub.badgeId));
  const earnedBadges = allBadges.filter((b) => userBadgeIds.has(b.id));

  const userName = user?.firstName && user?.lastName ? `${user.firstName} ${user.lastName}` : "";

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between gap-4">
        <ProfileHeader
          name={userName}
          institution={profile?.institution || ""}
          region={profile?.region || ""}
          email={user?.email || ""}
          role="Academic Researcher"
        />
        {profile && <EditProfileDialog profile={profile} userRole={user?.role || undefined} />}
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
          <TabsTrigger value="history" data-testid="tab-history">Engagement History</TabsTrigger>
          <TabsTrigger value="badges" data-testid="tab-badges">Badges</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Bio</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                {profile?.bio || "No bio provided yet."}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Institution</span>
                <span className="font-medium">{profile?.institution || "Not provided"}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">County</span>
                <span className="font-medium">{profile?.region || "Not provided"}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Sector</span>
                <Badge variant="secondary">{profile?.sector || "Not provided"}</Badge>
              </div>
              {profile?.phoneNumber && (
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Phone Number</span>
                  <span className="font-medium">{profile.phoneNumber}</span>
                </div>
              )}
              {profile?.linkedInUrl && (
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">LinkedIn Profile</span>
                  <a 
                    href={profile.linkedInUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="font-medium text-primary hover:underline"
                    data-testid="link-linkedin"
                  >
                    View Profile
                  </a>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          {engagements.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">No engagement history yet.</p>
          ) : (
            engagements.map((eng) => (
              <EngagementCard key={eng.id} {...eng} date={format(new Date(eng.date), "MMM d, yyyy")} />
            ))
          )}
        </TabsContent>

        <TabsContent value="badges">
          {earnedBadges.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">No badges earned yet.</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {earnedBadges.map((badge) => (
                <BadgeDisplay key={badge.id} name={badge.name} description={badge.description} earned={true} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
