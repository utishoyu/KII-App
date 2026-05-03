import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LucideIcon } from "lucide-react";

interface RoleSelectionCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  onSelect: () => void;
  testId: string;
}

export function RoleSelectionCard({
  icon: Icon,
  title,
  description,
  onSelect,
  testId,
}: RoleSelectionCardProps) {
  return (
    <Card className="hover-elevate transition-all cursor-pointer" onClick={onSelect}>
      <CardHeader className="text-center space-y-4 pb-4">
        <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
          <Icon className="h-8 w-8 text-primary" />
        </div>
        <CardTitle className="text-2xl">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <CardDescription className="text-center text-base leading-relaxed min-h-[80px]">
          {description}
        </CardDescription>
        <Button className="w-full" size="lg" data-testid={testId}>
          Continue as {title}
        </Button>
      </CardContent>
    </Card>
  );
}
