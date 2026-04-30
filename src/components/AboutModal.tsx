import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Award, Users, Heart } from "lucide-react";

interface AboutModalProps {
  children: React.ReactNode;
}

export const AboutModal = ({ children }: AboutModalProps) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-center text-primary">About Silkart</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Hero Section */}
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <Badge variant="secondary" className="bg-primary/10 text-primary">
                Authentic Dharmavaram Sarees
              </Badge>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Silkart is an online platform showcasing exclusive Dharmavaram sarees with traditional designs and modern convenience.
            </p>
          </div>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-primary" />
                <h3 className="font-semibold text-foreground">Our Mission</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                To preserve and promote the authentic art of Dharmavaram silk weaving while ensuring fair compensation for traditional weavers.
              </p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                <h3 className="font-semibold text-foreground">Our Vision</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                To become the most trusted platform for genuine Dharmavaram sarees, connecting customers directly with skilled artisans.
              </p>
            </div>
          </div>

          {/* What Makes Us Different */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground text-center">What Makes Silkart Special</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center space-y-2 p-4 rounded-lg bg-card/30">
                <Award className="h-8 w-8 text-primary mx-auto" />
                <h4 className="font-medium text-foreground">100% Authentic</h4>
                <p className="text-xs text-muted-foreground">
                  Every saree is verified for authenticity and sourced directly from Dharmavaram weavers
                </p>
              </div>
              <div className="text-center space-y-2 p-4 rounded-lg bg-card/30">
                <Users className="h-8 w-8 text-primary mx-auto" />
                <h4 className="font-medium text-foreground">Supporting Artisans</h4>
                <p className="text-xs text-muted-foreground">
                  We ensure fair pricing and direct support to traditional weaving families
                </p>
              </div>
              <div className="text-center space-y-2 p-4 rounded-lg bg-card/30">
                <Sparkles className="h-8 w-8 text-primary mx-auto" />
                <h4 className="font-medium text-foreground">Premium Quality</h4>
                <p className="text-xs text-muted-foreground">
                  Each saree undergoes quality checks to maintain our high standards
                </p>
              </div>
            </div>
          </div>

          {/* Our Story */}
          <div className="space-y-3">
            <h3 className="font-semibold text-foreground">Our Story</h3>
            <div className="text-sm text-muted-foreground space-y-2">
              <p>
                Founded with a passion for preserving India's rich textile heritage, Silkart was born from the realization that many customers struggle to find authentic Dharmavaram sarees in today's market.
              </p>
              <p>
                We witnessed how genuine weavers were being exploited by middlemen, while customers unknowingly purchased imitations at premium prices. This inspired us to create a direct bridge between skilled artisans and discerning customers.
              </p>
              <p>
                Today, Silkart stands as a testament to authenticity, quality, and ethical business practices in the world of traditional Indian textiles.
              </p>
            </div>
          </div>

          {/* Contact Information */}
          <div className="pt-4 border-t border-border/20">
            <div className="text-center space-y-2">
              <p className="text-sm font-medium text-foreground">Get in Touch</p>
              <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
                <span>📞 9440100517</span>
                <span>✉️ silkart@gmail.com</span>
                <span>📸 @silkart</span>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};