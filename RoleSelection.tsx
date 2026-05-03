import { RoleSelectionCard } from "@/components/RoleSelectionCard";
import { GraduationCap, Building2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";

interface RoleSelectionProps {
  onSelectRole: (role: "academic" | "partner") => void;
  onBack: () => void;
}

export default function RoleSelection({ onSelectRole, onBack }: RoleSelectionProps) {
  return (
    <div className="min-h-screen">
      <header className="border-b sticky top-0 bg-background/95 backdrop-blur z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Button variant="ghost" size="sm" onClick={onBack} data-testid="button-back-to-welcome">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <ThemeToggle />
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Choose Your Role</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Select the option that best describes you to get started with a 
            personalized experience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <RoleSelectionCard
            icon={GraduationCap}
            title="Academic Researcher"
            description="Track your external engagements, discover collaboration opportunities, and earn recognition for your societal impact."
            onSelect={() => onSelectRole("academic")}
            testId="button-select-academic"
          />
          <RoleSelectionCard
            icon={Building2}
            title="Partner Organization"
            description="Connect with Irish researchers, post collaboration opportunities, and find the right academic expertise for your projects."
            onSelect={() => onSelectRole("partner")}
            testId="button-select-partner"
          />
        </div>
      </div>
    </div>
  );
}
