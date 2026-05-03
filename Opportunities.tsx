import { OpportunityCard } from "@/components/OpportunityCard";
import { FilterSidebar } from "@/components/FilterSidebar";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import type { Opportunity } from "@shared/schema";

export default function Opportunities() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    sector: "",
    region: "",
    type: "",
  });

  const { data: opportunities = [], isLoading, error } = useQuery<Opportunity[]>({
    queryKey: ["/api/opportunities"],
  });

  const filteredOpportunities = opportunities.filter((opp) => {
    const matchesSearch = opp.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      opp.partner.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSector = !filters.sector || opp.sector === filters.sector;
    const matchesRegion = !filters.region || opp.region === filters.region;
    const matchesType = !filters.type || opp.type === filters.type;
    return matchesSearch && matchesSector && matchesRegion && matchesType;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Opportunity Board</h1>
        <p className="text-muted-foreground mt-1">
          Discover collaboration opportunities matching your expertise
        </p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search opportunities..."
          className="pl-10"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          data-testid="input-search-opportunities"
        />
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <FilterSidebar onFilterChange={setFilters} />
        </div>

        <div className="lg:col-span-3">
          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
              <p className="text-muted-foreground mt-4">Loading opportunities...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-destructive">Failed to load opportunities. Please try again.</p>
            </div>
          ) : filteredOpportunities.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                {opportunities.length === 0 ? "No opportunities available yet." : "No opportunities match your filters."}
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {filteredOpportunities.map((opp) => (
                <OpportunityCard key={opp.id} {...opp} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
