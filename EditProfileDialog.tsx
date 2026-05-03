import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Edit, Upload } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Profile } from "@shared/schema";

interface EditProfileDialogProps {
  profile: Profile;
  userRole?: string;
}

export function EditProfileDialog({ profile, userRole }: EditProfileDialogProps) {
  const [open, setOpen] = useState(false);
  
  const isAcademic = userRole === "academic";
  
  const predefinedSectors = isAcademic
    ? ["Agricultural Sciences", "Anthropology", "Architecture & Urban Planning", "Art & Design", "Biology & Life Sciences", "Business & Management", "Chemistry", "Computer Science & IT", "Economics", "Education", "Engineering - Aerospace", "Engineering - Biomedical", "Engineering - Chemical", "Engineering - Civil", "Engineering - Electrical", "Engineering - Environmental", "Engineering - Industrial", "Engineering - Materials", "Engineering - Mechanical", "Engineering - Software", "Environmental Science", "Film, Media & Communications", "Finance & Accounting", "Geography", "History", "Hospitality & Tourism", "Languages & Linguistics", "Law", "Library & Information Science", "Literature & Creative Writing", "Marine Science", "Mathematics", "Medicine & Health Sciences", "Music & Performing Arts", "Nursing & Midwifery", "Pharmacy", "Philosophy", "Physics & Astronomy", "Political Science", "Psychology", "Public Health", "Social Work", "Sociology", "Sports Science", "Theology & Religious Studies", "Veterinary Science"]
    : ["Agriculture & Forestry", "Arts, Culture & Heritage", "Climate & Environment", "Construction & Infrastructure", "Education & Training", "Energy & Utilities", "Financial Services", "Food & Beverage", "Government & Public Sector", "Healthcare & Medical", "Hospitality & Tourism", "Manufacturing & Industry", "Media & Communications", "Non-Profit & Community", "Pharmaceutical & Biotechnology", "Professional Services", "Retail & Consumer Goods", "Social Services & Welfare", "Technology & Digital", "Transport & Logistics"];
  
  const isCustomSector = profile.sector && !predefinedSectors.includes(profile.sector);
  
  const [formData, setFormData] = useState({
    institution: profile.institution || "",
    region: profile.region || "",
    sector: isCustomSector ? "Other" : (profile.sector || ""),
    bio: profile.bio || "",
    avatarUrl: profile.avatarUrl || "",
    linkedInUrl: profile.linkedInUrl || "",
    phoneNumber: profile.phoneNumber || "",
  });
  const [sectorOther, setSectorOther] = useState(isCustomSector ? profile.sector || "" : "");
  const { toast } = useToast();

  useEffect(() => {
    if (open) {
      const academicSectors = ["Agricultural Sciences", "Anthropology", "Architecture & Urban Planning", "Art & Design", "Biology & Life Sciences", "Business & Management", "Chemistry", "Computer Science & IT", "Economics", "Education", "Engineering - Aerospace", "Engineering - Biomedical", "Engineering - Chemical", "Engineering - Civil", "Engineering - Electrical", "Engineering - Environmental", "Engineering - Industrial", "Engineering - Materials", "Engineering - Mechanical", "Engineering - Software", "Environmental Science", "Film, Media & Communications", "Finance & Accounting", "Geography", "History", "Hospitality & Tourism", "Languages & Linguistics", "Law", "Library & Information Science", "Literature & Creative Writing", "Marine Science", "Mathematics", "Medicine & Health Sciences", "Music & Performing Arts", "Nursing & Midwifery", "Pharmacy", "Philosophy", "Physics & Astronomy", "Political Science", "Psychology", "Public Health", "Social Work", "Sociology", "Sports Science", "Theology & Religious Studies", "Veterinary Science"];
      const partnerSectors = ["Agriculture & Forestry", "Arts, Culture & Heritage", "Climate & Environment", "Construction & Infrastructure", "Education & Training", "Energy & Utilities", "Financial Services", "Food & Beverage", "Government & Public Sector", "Healthcare & Medical", "Hospitality & Tourism", "Manufacturing & Industry", "Media & Communications", "Non-Profit & Community", "Pharmaceutical & Biotechnology", "Professional Services", "Retail & Consumer Goods", "Social Services & Welfare", "Technology & Digital", "Transport & Logistics"];
      const sectors = isAcademic ? academicSectors : partnerSectors;
      const isCustom = profile.sector && !sectors.includes(profile.sector);
      setFormData({
        institution: profile.institution || "",
        region: profile.region || "",
        sector: isCustom ? "Other" : (profile.sector || ""),
        bio: profile.bio || "",
        avatarUrl: profile.avatarUrl || "",
        linkedInUrl: profile.linkedInUrl || "",
        phoneNumber: profile.phoneNumber || "",
      });
      setSectorOther(isCustom ? profile.sector || "" : "");
    }
  }, [open, profile, isAcademic]);

  const updateProfileMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("PUT", "/api/profile", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/profile"] });
      toast({
        title: "Profile Updated",
        description: "Your profile has been updated successfully!",
      });
      setOpen(false);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update profile. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = () => {
    const finalSector = formData.sector === "Other" ? sectorOther : formData.sector;
    
    if (formData.sector === "Other" && !sectorOther.trim()) {
      toast({
        title: "Validation Error",
        description: "Please specify your research area or sector.",
        variant: "destructive",
      });
      return;
    }
    
    updateProfileMutation.mutate({
      institution: formData.institution,
      region: formData.region,
      sector: finalSector,
      bio: formData.bio,
      avatarUrl: formData.avatarUrl,
      linkedInUrl: formData.linkedInUrl,
      phoneNumber: formData.phoneNumber,
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" data-testid="button-edit-profile">
          <Edit className="mr-2 h-4 w-4" />
          Edit Profile
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Profile</DialogTitle>
          <DialogDescription>Update your profile information</DialogDescription>
        </DialogHeader>
        <div className="space-y-6 py-4">
          <div className="space-y-2">
            <Label htmlFor="institution">Institution/Organization</Label>
            <Input
              id="institution"
              value={formData.institution}
              onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
              placeholder="Your institution or organization"
              data-testid="input-edit-institution"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="avatarUrl">Profile Photo URL (Optional)</Label>
            <Input
              id="avatarUrl"
              value={formData.avatarUrl}
              onChange={(e) => setFormData({ ...formData, avatarUrl: e.target.value })}
              placeholder="https://example.com/photo.jpg"
              data-testid="input-edit-avatar"
            />
            <p className="text-sm text-muted-foreground">
              Paste a URL to your photo from any online source
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="linkedInUrl">LinkedIn Profile URL (Optional)</Label>
            <Input
              id="linkedInUrl"
              value={formData.linkedInUrl}
              onChange={(e) => setFormData({ ...formData, linkedInUrl: e.target.value })}
              placeholder="https://www.linkedin.com/in/yourprofile"
              data-testid="input-edit-linkedin"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phoneNumber">Phone Number (Optional)</Label>
            <Input
              id="phoneNumber"
              value={formData.phoneNumber}
              onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
              placeholder="+353 1 234 5678"
              data-testid="input-edit-phone"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="county">County</Label>
            <Select value={formData.region} onValueChange={(value) => setFormData({ ...formData, region: value })}>
              <SelectTrigger data-testid="select-edit-county">
                <SelectValue placeholder="Select county" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Carlow">Carlow</SelectItem>
                <SelectItem value="Cavan">Cavan</SelectItem>
                <SelectItem value="Clare">Clare</SelectItem>
                <SelectItem value="Cork">Cork</SelectItem>
                <SelectItem value="Donegal">Donegal</SelectItem>
                <SelectItem value="Dublin">Dublin</SelectItem>
                <SelectItem value="Galway">Galway</SelectItem>
                <SelectItem value="Kerry">Kerry</SelectItem>
                <SelectItem value="Kildare">Kildare</SelectItem>
                <SelectItem value="Kilkenny">Kilkenny</SelectItem>
                <SelectItem value="Laois">Laois</SelectItem>
                <SelectItem value="Leitrim">Leitrim</SelectItem>
                <SelectItem value="Limerick">Limerick</SelectItem>
                <SelectItem value="Longford">Longford</SelectItem>
                <SelectItem value="Louth">Louth</SelectItem>
                <SelectItem value="Mayo">Mayo</SelectItem>
                <SelectItem value="Meath">Meath</SelectItem>
                <SelectItem value="Monaghan">Monaghan</SelectItem>
                <SelectItem value="Offaly">Offaly</SelectItem>
                <SelectItem value="Roscommon">Roscommon</SelectItem>
                <SelectItem value="Sligo">Sligo</SelectItem>
                <SelectItem value="Tipperary">Tipperary</SelectItem>
                <SelectItem value="Waterford">Waterford</SelectItem>
                <SelectItem value="Westmeath">Westmeath</SelectItem>
                <SelectItem value="Wexford">Wexford</SelectItem>
                <SelectItem value="Wicklow">Wicklow</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="sector">Research Area/Sector</Label>
            <Select value={formData.sector} onValueChange={(value) => setFormData({ ...formData, sector: value })}>
              <SelectTrigger data-testid="select-edit-sector">
                <SelectValue placeholder="Select your research area or sector" />
              </SelectTrigger>
              <SelectContent>
                {isAcademic ? (
                  <>
                    <SelectItem value="Agricultural Sciences">Agricultural Sciences</SelectItem>
                    <SelectItem value="Anthropology">Anthropology</SelectItem>
                    <SelectItem value="Architecture & Urban Planning">Architecture & Urban Planning</SelectItem>
                    <SelectItem value="Art & Design">Art & Design</SelectItem>
                    <SelectItem value="Biology & Life Sciences">Biology & Life Sciences</SelectItem>
                    <SelectItem value="Business & Management">Business & Management</SelectItem>
                    <SelectItem value="Chemistry">Chemistry</SelectItem>
                    <SelectItem value="Computer Science & IT">Computer Science & IT</SelectItem>
                    <SelectItem value="Economics">Economics</SelectItem>
                    <SelectItem value="Education">Education</SelectItem>
                    <SelectItem value="Engineering - Aerospace">Engineering - Aerospace</SelectItem>
                    <SelectItem value="Engineering - Biomedical">Engineering - Biomedical</SelectItem>
                    <SelectItem value="Engineering - Chemical">Engineering - Chemical</SelectItem>
                    <SelectItem value="Engineering - Civil">Engineering - Civil</SelectItem>
                    <SelectItem value="Engineering - Electrical">Engineering - Electrical</SelectItem>
                    <SelectItem value="Engineering - Environmental">Engineering - Environmental</SelectItem>
                    <SelectItem value="Engineering - Industrial">Engineering - Industrial</SelectItem>
                    <SelectItem value="Engineering - Materials">Engineering - Materials</SelectItem>
                    <SelectItem value="Engineering - Mechanical">Engineering - Mechanical</SelectItem>
                    <SelectItem value="Engineering - Software">Engineering - Software</SelectItem>
                    <SelectItem value="Environmental Science">Environmental Science</SelectItem>
                    <SelectItem value="Film, Media & Communications">Film, Media & Communications</SelectItem>
                    <SelectItem value="Finance & Accounting">Finance & Accounting</SelectItem>
                    <SelectItem value="Geography">Geography</SelectItem>
                    <SelectItem value="History">History</SelectItem>
                    <SelectItem value="Hospitality & Tourism">Hospitality & Tourism</SelectItem>
                    <SelectItem value="Languages & Linguistics">Languages & Linguistics</SelectItem>
                    <SelectItem value="Law">Law</SelectItem>
                    <SelectItem value="Library & Information Science">Library & Information Science</SelectItem>
                    <SelectItem value="Literature & Creative Writing">Literature & Creative Writing</SelectItem>
                    <SelectItem value="Marine Science">Marine Science</SelectItem>
                    <SelectItem value="Mathematics">Mathematics</SelectItem>
                    <SelectItem value="Medicine & Health Sciences">Medicine & Health Sciences</SelectItem>
                    <SelectItem value="Music & Performing Arts">Music & Performing Arts</SelectItem>
                    <SelectItem value="Nursing & Midwifery">Nursing & Midwifery</SelectItem>
                    <SelectItem value="Pharmacy">Pharmacy</SelectItem>
                    <SelectItem value="Philosophy">Philosophy</SelectItem>
                    <SelectItem value="Physics & Astronomy">Physics & Astronomy</SelectItem>
                    <SelectItem value="Political Science">Political Science</SelectItem>
                    <SelectItem value="Psychology">Psychology</SelectItem>
                    <SelectItem value="Public Health">Public Health</SelectItem>
                    <SelectItem value="Social Work">Social Work</SelectItem>
                    <SelectItem value="Sociology">Sociology</SelectItem>
                    <SelectItem value="Sports Science">Sports Science</SelectItem>
                    <SelectItem value="Theology & Religious Studies">Theology & Religious Studies</SelectItem>
                    <SelectItem value="Veterinary Science">Veterinary Science</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </>
                ) : (
                  <>
                    <SelectItem value="Agriculture & Forestry">Agriculture & Forestry</SelectItem>
                    <SelectItem value="Arts, Culture & Heritage">Arts, Culture & Heritage</SelectItem>
                    <SelectItem value="Climate & Environment">Climate & Environment</SelectItem>
                    <SelectItem value="Construction & Infrastructure">Construction & Infrastructure</SelectItem>
                    <SelectItem value="Education & Training">Education & Training</SelectItem>
                    <SelectItem value="Energy & Utilities">Energy & Utilities</SelectItem>
                    <SelectItem value="Financial Services">Financial Services</SelectItem>
                    <SelectItem value="Food & Beverage">Food & Beverage</SelectItem>
                    <SelectItem value="Government & Public Sector">Government & Public Sector</SelectItem>
                    <SelectItem value="Healthcare & Medical">Healthcare & Medical</SelectItem>
                    <SelectItem value="Hospitality & Tourism">Hospitality & Tourism</SelectItem>
                    <SelectItem value="Manufacturing & Industry">Manufacturing & Industry</SelectItem>
                    <SelectItem value="Media & Communications">Media & Communications</SelectItem>
                    <SelectItem value="Non-Profit & Community">Non-Profit & Community</SelectItem>
                    <SelectItem value="Pharmaceutical & Biotechnology">Pharmaceutical & Biotechnology</SelectItem>
                    <SelectItem value="Professional Services">Professional Services</SelectItem>
                    <SelectItem value="Retail & Consumer Goods">Retail & Consumer Goods</SelectItem>
                    <SelectItem value="Social Services & Welfare">Social Services & Welfare</SelectItem>
                    <SelectItem value="Technology & Digital">Technology & Digital</SelectItem>
                    <SelectItem value="Transport & Logistics">Transport & Logistics</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </>
                )}
              </SelectContent>
            </Select>
          </div>

          {formData.sector === "Other" && (
            <div className="space-y-2">
              <Label htmlFor="sectorOther">Other, please specify</Label>
              <Input
                id="sectorOther"
                value={sectorOther}
                onChange={(e) => setSectorOther(e.target.value)}
                placeholder="Enter your research area or sector"
                data-testid="input-edit-sector-other"
              />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="bio">Bio</Label>
            <Textarea
              id="bio"
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              placeholder="Describe your research interests and expertise..."
              className="min-h-[120px]"
              data-testid="textarea-edit-bio"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button
              variant="outline"
              onClick={() => setOpen(false)}
              data-testid="button-cancel-edit"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={updateProfileMutation.isPending}
              data-testid="button-save-profile"
            >
              {updateProfileMutation.isPending ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
