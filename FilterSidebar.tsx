import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const sectors = ["Climate", "Healthcare", "Social Policy", "Education", "Business and Finance", "Creative and Cultural Industries", "Food and Beverage", "Agriculture/Forestry/Fishing", "Maritime", "IT", "AI", "Law", "Defence", "Biopharma/Medtech", "Technology", "Green Economy", "Engineering/Construction", "Art/Craft/Design"];
const counties = ["Carlow", "Cavan", "Clare", "Cork", "Donegal", "Dublin", "Galway", "Kerry", "Kildare", "Kilkenny", "Laois", "Leitrim", "Limerick", "Longford", "Louth", "Mayo", "Meath", "Monaghan", "Offaly", "Roscommon", "Sligo", "Tipperary", "Waterford", "Westmeath", "Wexford", "Wicklow"];
const types = ["Policy input", "Media", "Consulting", "Contract research", "Joint research/Collaboration", "Informal contacts/advice", "Training of personnel", "Placement/supervision of students", "Joint publications", "Conferences/Workshop"];

const INITIAL_DISPLAY_COUNT = 5;

interface FilterSidebarProps {
  onFilterChange: (filters: { sector: string; region: string; type: string }) => void;
}

export function FilterSidebar({ onFilterChange }: FilterSidebarProps) {
  const [selectedSector, setSelectedSector] = useState("");
  const [selectedCounty, setSelectedCounty] = useState("");
  const [selectedType, setSelectedType] = useState("");
  
  const [showAllSectors, setShowAllSectors] = useState(false);
  const [showAllCounties, setShowAllCounties] = useState(false);
  const [showAllTypes, setShowAllTypes] = useState(false);

  const getVisibleItems = (items: string[], showAll: boolean, selectedItem: string) => {
    if (showAll) return items;
    
    const initialItems = items.slice(0, INITIAL_DISPLAY_COUNT);
    
    // If there's a selected item not in the initial list, add it to ensure it's visible
    if (selectedItem && !initialItems.includes(selectedItem)) {
      return [...initialItems, selectedItem];
    }
    
    return initialItems;
  };

  const handleApply = () => {
    onFilterChange({
      sector: selectedSector,
      region: selectedCounty,
      type: selectedType,
    });
  };

  const handleClear = () => {
    setSelectedSector("");
    setSelectedCounty("");
    setSelectedType("");
    onFilterChange({ sector: "", region: "", type: "" });
  };

  return (
    <Card className="sticky top-4">
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Filters</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <Label className="text-sm font-semibold">Sector</Label>
          <div className="space-y-2">
            {getVisibleItems(sectors, showAllSectors, selectedSector).map((sector) => (
              <div key={sector} className="flex items-center space-x-2">
                <Checkbox
                  id={`sector-${sector}`}
                  checked={selectedSector === sector}
                  onCheckedChange={(checked) => {
                    setSelectedSector(checked ? sector : "");
                  }}
                  data-testid={`checkbox-sector-${sector.toLowerCase()}`}
                />
                <label
                  htmlFor={`sector-${sector}`}
                  className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  {sector}
                </label>
              </div>
            ))}
          </div>
          {sectors.length > INITIAL_DISPLAY_COUNT && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowAllSectors(!showAllSectors)}
              className="w-full justify-center gap-1 text-xs"
              data-testid="button-show-more-sectors"
            >
              {showAllSectors ? (
                <>
                  <ChevronUp className="h-3 w-3" />
                  Show less
                </>
              ) : (
                <>
                  <ChevronDown className="h-3 w-3" />
                  Show more ({sectors.length - INITIAL_DISPLAY_COUNT})
                </>
              )}
            </Button>
          )}
        </div>

        <Separator />

        <div className="space-y-3">
          <Label className="text-sm font-semibold">County</Label>
          <div className="space-y-2">
            {getVisibleItems(counties, showAllCounties, selectedCounty).map((county) => (
              <div key={county} className="flex items-center space-x-2">
                <Checkbox
                  id={`county-${county}`}
                  checked={selectedCounty === county}
                  onCheckedChange={(checked) => {
                    setSelectedCounty(checked ? county : "");
                  }}
                  data-testid={`checkbox-county-${county.toLowerCase()}`}
                />
                <label
                  htmlFor={`county-${county}`}
                  className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  {county}
                </label>
              </div>
            ))}
          </div>
          {counties.length > INITIAL_DISPLAY_COUNT && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowAllCounties(!showAllCounties)}
              className="w-full justify-center gap-1 text-xs"
              data-testid="button-show-more-counties"
            >
              {showAllCounties ? (
                <>
                  <ChevronUp className="h-3 w-3" />
                  Show less
                </>
              ) : (
                <>
                  <ChevronDown className="h-3 w-3" />
                  Show more ({counties.length - INITIAL_DISPLAY_COUNT})
                </>
              )}
            </Button>
          )}
        </div>

        <Separator />

        <div className="space-y-3">
          <Label className="text-sm font-semibold">Engagement Type</Label>
          <div className="space-y-2">
            {getVisibleItems(types, showAllTypes, selectedType).map((type) => (
              <div key={type} className="flex items-center space-x-2">
                <Checkbox
                  id={`type-${type}`}
                  checked={selectedType === type}
                  onCheckedChange={(checked) => {
                    setSelectedType(checked ? type : "");
                  }}
                  data-testid={`checkbox-type-${type.toLowerCase().replace(/\s+/g, "-")}`}
                />
                <label
                  htmlFor={`type-${type}`}
                  className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  {type}
                </label>
              </div>
            ))}
          </div>
          {types.length > INITIAL_DISPLAY_COUNT && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowAllTypes(!showAllTypes)}
              className="w-full justify-center gap-1 text-xs"
              data-testid="button-show-more-types"
            >
              {showAllTypes ? (
                <>
                  <ChevronUp className="h-3 w-3" />
                  Show less
                </>
              ) : (
                <>
                  <ChevronDown className="h-3 w-3" />
                  Show more ({types.length - INITIAL_DISPLAY_COUNT})
                </>
              )}
            </Button>
          )}
        </div>

        <Separator />

        <div className="flex gap-2">
          <Button
            variant="outline"
            className="flex-1"
            size="sm"
            onClick={handleClear}
            data-testid="button-clear-filters"
          >
            Clear All
          </Button>
          <Button className="flex-1" size="sm" onClick={handleApply} data-testid="button-apply-filters">
            Apply
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
