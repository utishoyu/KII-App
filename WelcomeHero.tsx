import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@assets/generated_images/Academic_collaboration_hero_image_dc7f607c.png";

interface WelcomeHeroProps {
  onGetStarted: () => void;
}

export function WelcomeHero({ onGetStarted }: WelcomeHeroProps) {
  const handleLearnMore = () => {
    const featuresSection = document.getElementById('features');
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-[600px] flex items-center">
      <div className="max-w-7xl mx-auto px-6 py-12 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block">
              <span className="text-base font-semibold text-primary px-4 py-2 bg-primary/10 rounded-full">
                Knowledge Interaction Ireland
              </span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
              Connecting Knowledge.
              <br />
              Creating Impact.
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl">
              A national digital platform empowering Irish academics to collaborate externally, 
              track their engagements, and receive recognition—making societal impact visible, 
              valued, and scalable.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                onClick={onGetStarted}
                data-testid="button-get-started"
              >
                Get Started <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={handleLearnMore}
                data-testid="button-learn-more"
              >
                Learn More
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-md overflow-hidden shadow-lg">
              <img 
                src={heroImage} 
                alt="Academic collaboration" 
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
