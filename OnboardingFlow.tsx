import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

export function OnboardingFlow() {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState<"academic" | "partner" | null>(null);
  const [formData, setFormData] = useState({
    institution: "",
    region: "",
    sector: "",
    bio: "",
  });
  const [sectorOther, setSectorOther] = useState("");
  const totalSteps = 3;
  const progress = (step / totalSteps) * 100;
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const createProfileMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("POST", "/api/profile", data);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["/api/profile"] });
      toast({
        title: "Profile Created",
        description: "Your profile has been set up successfully!",
      });
      setLocation("/dashboard");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create profile. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      if (!role) return;
      
      const finalSector = formData.sector === "Other" ? sectorOther : formData.sector;
      
      if (formData.sector === "Other" && !sectorOther.trim()) {
        toast({
          title: "Validation Error",
          description: "Please specify your research area or sector.",
          variant: "destructive",
        });
        return;
      }
      
      createProfileMutation.mutate({
        role,
        institution: formData.institution,
        region: formData.region,
        sector: finalSector,
        bio: formData.bio,
      });
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  if (step === 1 && !role) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-12">
        <Card>
          <CardHeader>
            <CardTitle>Select Your Role</CardTitle>
            <CardDescription>Choose how you'll use KII</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button
              variant="outline"
              className="w-full h-auto py-6 flex-col gap-2"
              onClick={() => {
                setRole("academic");
                setStep(2);
              }}
              data-testid="button-role-academic"
            >
              <h3 className="font-semibold text-lg">Academic Researcher</h3>
              <p className="text-sm text-muted-foreground">
                Track engagements, find collaborations, gain recognition
              </p>
            </Button>
            <Button
              variant="outline"
              className="w-full h-auto py-6 flex-col gap-2"
              onClick={() => {
                setRole("partner");
                setStep(2);
              }}
              data-testid="button-role-partner"
            >
              <h3 className="font-semibold text-lg">Partner Organization</h3>
              <p className="text-sm text-muted-foreground">
                Find researchers, post opportunities, build partnerships
              </p>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <div className="mb-8">
        <Progress value={progress} className="h-2" />
        <p className="text-sm text-muted-foreground mt-2">
          Step {step} of {totalSteps}
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            {step === 1 && "Basic Information"}
            {step === 2 && (role === "academic" ? "Research Profile" : "Organization Details")}
            {step === 3 && "Interests & Goals"}
          </CardTitle>
          <CardDescription>
            {step === 1 && "Tell us about yourself"}
            {step === 2 && (role === "academic" ? "Share your research expertise" : "Describe your organization")}
            {step === 3 && "What are you looking for?"}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {step === 2 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="institution">
                  {role === "academic" ? "Institution" : "Organization Name"}
                </Label>
                {role === "academic" ? (
                  <Select value={formData.institution} onValueChange={(value) => setFormData({ ...formData, institution: value })}>
                    <SelectTrigger data-testid="select-institution">
                      <SelectValue placeholder="Select your institution" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Trinity College Dublin">Trinity College Dublin</SelectItem>
                      <SelectItem value="University College Dublin">University College Dublin</SelectItem>
                      <SelectItem value="University College Cork">University College Cork</SelectItem>
                      <SelectItem value="University of Galway">University of Galway</SelectItem>
                      <SelectItem value="University of Limerick">University of Limerick</SelectItem>
                      <SelectItem value="Dublin City University">Dublin City University</SelectItem>
                      <SelectItem value="Maynooth University">Maynooth University</SelectItem>
                      <SelectItem value="Technological University Dublin">Technological University Dublin</SelectItem>
                      <SelectItem value="Munster Technological University">Munster Technological University</SelectItem>
                      <SelectItem value="Atlantic Technological University">Atlantic Technological University</SelectItem>
                      <SelectItem value="South East Technological University">South East Technological University</SelectItem>
                      <SelectItem value="Technological University of the Shannon">Technological University of the Shannon</SelectItem>
                      <SelectItem value="Royal College of Surgeons in Ireland">Royal College of Surgeons in Ireland</SelectItem>
                      <SelectItem value="National College of Art and Design">National College of Art and Design</SelectItem>
                      <SelectItem value="Dún Laoghaire Institute of Art, Design and Technology">Dún Laoghaire Institute of Art, Design and Technology</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <Input 
                    id="institution" 
                    placeholder="Your Organization" 
                    value={formData.institution}
                    onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                    data-testid="input-institution"
                  />
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="county">County</Label>
                <Select value={formData.region} onValueChange={(value) => setFormData({ ...formData, region: value })}>
                  <SelectTrigger data-testid="select-county">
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
            </>
          )}

          {step === 3 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="expertise">
                  {role === "academic" ? "Research Areas" : "Sector"}
                </Label>
                <Select value={formData.sector} onValueChange={(value) => setFormData({ ...formData, sector: value })}>
                  <SelectTrigger data-testid="select-expertise">
                    <SelectValue placeholder={role === "academic" ? "Select research area" : "Select sector"} />
                  </SelectTrigger>
                  <SelectContent>
                    {role === "academic" ? (
                      <>
                        <SelectItem value="Agriculture & Food Science">Agriculture & Food Science</SelectItem>
                        <SelectItem value="Architecture & Built Environment">Architecture & Built Environment</SelectItem>
                        <SelectItem value="Arts & Humanities">Arts & Humanities</SelectItem>
                        <SelectItem value="Biochemistry & Molecular Biology">Biochemistry & Molecular Biology</SelectItem>
                        <SelectItem value="Business & Management">Business & Management</SelectItem>
                        <SelectItem value="Chemistry">Chemistry</SelectItem>
                        <SelectItem value="Computer Science & IT">Computer Science & IT</SelectItem>
                        <SelectItem value="Economics">Economics</SelectItem>
                        <SelectItem value="Education & Pedagogy">Education & Pedagogy</SelectItem>
                        <SelectItem value="Engineering - Aerospace">Engineering - Aerospace</SelectItem>
                        <SelectItem value="Engineering - Biomedical">Engineering - Biomedical</SelectItem>
                        <SelectItem value="Engineering - Chemical">Engineering - Chemical</SelectItem>
                        <SelectItem value="Engineering - Civil">Engineering - Civil</SelectItem>
                        <SelectItem value="Engineering - Electrical & Electronic">Engineering - Electrical & Electronic</SelectItem>
                        <SelectItem value="Engineering - Environmental">Engineering - Environmental</SelectItem>
                        <SelectItem value="Engineering - Industrial">Engineering - Industrial</SelectItem>
                        <SelectItem value="Engineering - Materials">Engineering - Materials</SelectItem>
                        <SelectItem value="Engineering - Mechanical">Engineering - Mechanical</SelectItem>
                        <SelectItem value="Engineering - Software">Engineering - Software</SelectItem>
                        <SelectItem value="Environmental Science & Sustainability">Environmental Science & Sustainability</SelectItem>
                        <SelectItem value="Film, Media & Communications">Film, Media & Communications</SelectItem>
                        <SelectItem value="Finance & Accounting">Finance & Accounting</SelectItem>
                        <SelectItem value="Geography & Planning">Geography & Planning</SelectItem>
                        <SelectItem value="Health Sciences & Public Health">Health Sciences & Public Health</SelectItem>
                        <SelectItem value="History">History</SelectItem>
                        <SelectItem value="Hospitality & Tourism">Hospitality & Tourism</SelectItem>
                        <SelectItem value="Law & Legal Studies">Law & Legal Studies</SelectItem>
                        <SelectItem value="Library & Information Science">Library & Information Science</SelectItem>
                        <SelectItem value="Life Sciences & Biotechnology">Life Sciences & Biotechnology</SelectItem>
                        <SelectItem value="Literature & Languages">Literature & Languages</SelectItem>
                        <SelectItem value="Marine Science & Oceanography">Marine Science & Oceanography</SelectItem>
                        <SelectItem value="Mathematics & Statistics">Mathematics & Statistics</SelectItem>
                        <SelectItem value="Medicine & Clinical Sciences">Medicine & Clinical Sciences</SelectItem>
                        <SelectItem value="Music & Performing Arts">Music & Performing Arts</SelectItem>
                        <SelectItem value="Neuroscience & Psychology">Neuroscience & Psychology</SelectItem>
                        <SelectItem value="Nursing & Midwifery">Nursing & Midwifery</SelectItem>
                        <SelectItem value="Pharmacy & Pharmaceutical Sciences">Pharmacy & Pharmaceutical Sciences</SelectItem>
                        <SelectItem value="Philosophy & Ethics">Philosophy & Ethics</SelectItem>
                        <SelectItem value="Physics & Astronomy">Physics & Astronomy</SelectItem>
                        <SelectItem value="Political Science & International Relations">Political Science & International Relations</SelectItem>
                        <SelectItem value="Social Work & Social Policy">Social Work & Social Policy</SelectItem>
                        <SelectItem value="Sociology & Anthropology">Sociology & Anthropology</SelectItem>
                        <SelectItem value="Sports Science & Physical Education">Sports Science & Physical Education</SelectItem>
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
                  <Label htmlFor="sectorOther">
                    {role === "academic" ? "Other, please specify" : "Other, please specify"}
                  </Label>
                  <Input
                    id="sectorOther"
                    value={sectorOther}
                    onChange={(e) => setSectorOther(e.target.value)}
                    placeholder={role === "academic" ? "Enter your research area" : "Enter your sector"}
                    data-testid="input-sector-other"
                  />
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="bio">
                  {role === "academic" ? "Research Bio" : "Organization Description"}
                </Label>
                <Textarea 
                  id="bio" 
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  placeholder={role === "academic" 
                    ? "Briefly describe your research interests and expertise..." 
                    : "Describe your organization's mission and activities..."
                  }
                  className="min-h-[120px]"
                  data-testid="input-bio"
                />
              </div>
            </>
          )}


          <div className="flex justify-between pt-4">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={step === 2}
              data-testid="button-back"
            >
              <ChevronLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
            <Button 
              onClick={handleNext} 
              disabled={createProfileMutation.isPending}
              data-testid="button-next"
            >
              {step === totalSteps ? (createProfileMutation.isPending ? "Creating..." : "Complete") : "Next"}
              {step < totalSteps && <ChevronRight className="ml-2 h-4 w-4" />}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
