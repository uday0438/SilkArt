import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Filter, ShoppingCart, Users, Play, BookOpen, Star } from "lucide-react";

export const FeaturesSection = () => {
  const intelligentFeatures = [
    {
      icon: Filter,
      title: "Category Filters",
      description: "Easily find your perfect saree by price, fabric, zari type, or event."
    },
    {
      icon: ShoppingCart,
      title: "Authenticity Tagging",
      description: "QR codes link directly to weaver details and saree specifications."
    },
    {
      icon: Star,
      title: "Virtual Try-On",
      description: "AI-based previews to help visualise the drape and fit. (Coming Soon)"
    }
  ];

  const storytellingFeatures = [
    {
      icon: Users,
      title: "Weaver Stories",
      description: "Discover the personal journeys of the artisans through photos and videos."
    },
    {
      icon: BookOpen,
      title: "Customer Education Blog",
      description: "Expert tips on identifying original Dharmavaram sarees and their care."
    },
    {
      icon: Play,
      title: "Heritage Section",
      description: "Explore the rich history and cultural significance of Dharmavaram weaving."
    }
  ];

  const revenueStreams = [
    {
      title: "Direct Sales",
      description: "Primary revenue stream through direct online sales via the website.",
      status: "Active"
    },
    {
      title: "Custom Orders",
      description: "Offering bespoke bridal sarees with unique designs and specifications.",
      status: "Available"
    },
    {
      title: "Wholesale Supply",
      description: "Partnering with trusted boutiques under strict authenticity terms.",
      status: "Coming Soon"
    },
    {
      title: "Premium Membership",
      description: "Exclusive early access to new collections and special discounts.",
      status: "Coming Soon"
    }
  ];

  return (
    <div className="space-y-8">
      {/* Key Features */}
      <Card className="bg-card/50 border-border/20 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-heading text-2xl text-primary">Experience The Difference</CardTitle>
          <CardDescription className="text-muted-foreground">
            Key Features of the SILKART E-commerce Website
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Intelligent Shopping */}
          <div className="mb-8">
            <h3 className="font-heading text-lg font-semibold text-foreground mb-4">Intelligent Shopping</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {intelligentFeatures.map((feature, index) => (
                <div key={index} className="p-4 rounded-lg bg-gradient-subtle border border-border/10 hover:border-primary/20 transition-colors">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
                      <feature.icon className="h-5 w-5 text-primary" />
                    </div>
                    <h4 className="font-semibold text-foreground">{feature.title}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Immersive Storytelling */}
          <div>
            <h3 className="font-heading text-lg font-semibold text-foreground mb-4">Immersive Storytelling</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {storytellingFeatures.map((feature, index) => (
                <div key={index} className="p-4 rounded-lg bg-gradient-subtle border border-border/10 hover:border-primary/20 transition-colors">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
                      <feature.icon className="h-5 w-5 text-primary" />
                    </div>
                    <h4 className="font-semibold text-foreground">{feature.title}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Revenue Model */}
      <Card className="bg-card/50 border-border/20 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-heading text-2xl text-primary">Sustainable Growth</CardTitle>
          <CardDescription className="text-muted-foreground">
            Our Diversified Revenue Model
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {revenueStreams.map((stream, index) => (
              <div key={index} className="p-4 rounded-lg bg-gradient-subtle border border-border/10">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-foreground">{stream.title}</h4>
                  <Badge 
                    variant={stream.status === 'Active' ? 'default' : stream.status === 'Available' ? 'secondary' : 'outline'}
                    className={stream.status === 'Active' ? 'bg-primary/10 text-primary' : ''}
                  >
                    {stream.status}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{stream.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 rounded-lg bg-primary/5 border border-primary/20">
            <p className="text-sm text-foreground font-medium text-center">
              This multi-faceted approach ensures stable growth while maintaining our commitment to authenticity.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* CTA Section */}
      <Card className="bg-gradient-maroon border-primary/20 backdrop-blur-sm">
        <CardContent className="text-center py-8">
          <h3 className="font-heading text-2xl font-bold text-cream mb-2">
            Where Heritage Meets Your Shopping Cart
          </h3>
          <p className="text-cream/80 mb-6 italic text-lg">
            "Woven in Tradition, Wrapped in Trust."
          </p>
          <p className="text-cream/70 mb-6">
            Join us in celebrating the art of authentic Dharmavaram silk.
          </p>
          <Button 
            size="lg" 
            className="bg-gold text-maroon-dark hover:bg-gold-light font-semibold px-8"
          >
            Explore Collection
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};