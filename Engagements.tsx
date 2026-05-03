import { EngagementCard } from "@/components/EngagementCard";
import { LogEngagementDialog } from "@/components/LogEngagementDialog";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useQuery } from "@tanstack/react-query";
import type { Engagement } from "@shared/schema";
import { format } from "date-fns";

export default function Engagements() {
  const { data: engagements = [], isLoading, error } = useQuery<Engagement[]>({
    queryKey: ["/api/engagements"],
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">My Engagements</h1>
          <p className="text-muted-foreground mt-1">
            Track and manage your external engagement activities
          </p>
        </div>
        <LogEngagementDialog />
      </div>

      <Tabs defaultValue="timeline" className="space-y-6">
        <TabsList>
          <TabsTrigger value="timeline" data-testid="tab-timeline">Timeline</TabsTrigger>
          <TabsTrigger value="table" data-testid="tab-table">Table View</TabsTrigger>
        </TabsList>

        <TabsContent value="timeline" className="space-y-4">
          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
              <p className="text-muted-foreground mt-4">Loading engagements...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-destructive">Failed to load engagements. Please try again.</p>
            </div>
          ) : engagements.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No engagements logged yet. Start logging your activities!</p>
            </div>
          ) : (
            engagements.map((eng) => (
              <EngagementCard key={eng.id} {...eng} date={format(new Date(eng.date), "MMM d, yyyy")} />
            ))
          )}
        </TabsContent>

        <TabsContent value="table">
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Partner</TableHead>
                  <TableHead>Sector</TableHead>
                  <TableHead>Region</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {engagements.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                      No engagements logged yet.
                    </TableCell>
                  </TableRow>
                ) : (
                  engagements.map((eng) => (
                    <TableRow key={eng.id} data-testid={`row-engagement-${eng.id}`}>
                      <TableCell className="text-sm">{format(new Date(eng.date), "MMM d, yyyy")}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">{eng.type}</Badge>
                      </TableCell>
                      <TableCell className="font-medium">{eng.title}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{eng.partner}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{eng.sector}</Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">{eng.region}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
