import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Building2, Mail, Edit } from "lucide-react";

interface ProfileHeaderProps {
  name: string;
  institution: string;
  region: string;
  email: string;
  role: string;
  avatarUrl?: string;
  onEdit?: () => void;
}

export function ProfileHeader({
  name,
  institution,
  region,
  email,
  role,
  avatarUrl,
  onEdit,
}: ProfileHeaderProps) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <div className="flex flex-wrap items-start gap-6">
      <Avatar className="w-24 h-24">
        <AvatarImage src={avatarUrl} alt={name} />
        <AvatarFallback className="text-2xl">{initials}</AvatarFallback>
      </Avatar>
      <div className="flex-1 space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold" data-testid="text-profile-name">{name}</h1>
              <Badge variant="secondary" data-testid="badge-role">{role}</Badge>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Building2 className="h-4 w-4" />
                <span>{institution}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4" />
                <span>{region}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Mail className="h-4 w-4" />
                <span>{email}</span>
              </div>
            </div>
          </div>
          {onEdit && (
            <Button variant="outline" onClick={onEdit} data-testid="button-edit-profile">
              <Edit className="mr-2 h-4 w-4" />
              Edit Profile
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
