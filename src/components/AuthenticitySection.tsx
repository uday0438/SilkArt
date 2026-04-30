import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Shield, Award, Users, Eye, QrCode, Video } from "lucide-react";

export const AuthenticitySection = () => {
  const authenticityFeatures = [
    {
      icon: QrCode,
      title: "QR Code Authentication",
      description: "Scan to access weaving details, weaver name, manufacturing date, and silk source for each saree."
    },
    {
      icon: Users,
      title: "Weaver Story Card",
      description: "Each saree includes a printed card with a photo of the weaver and their village, connecting you to the artisan."
    },
    {
      icon: Shield,
      title: "Certification Tag",
      description: "100% Authentic Dharmavaram Saree – Direct from Manufacturer tag on every piece."
    },
    {
      icon: Video,
      title: "Process Videos",
      description: "Watch short videos of how your saree was made, from silk sourcing to the final weave."
    }
  ];

  const differentiators = [
    {
      icon: Award,
      title: "100% Authentic",
      description: "Sourced directly from local weavers and manufacturers in Dharmavaram"
    },
    {
      icon: Shield,
      title: "Guaranteed Authenticity",
      description: "Certificates, weaving process videos, and QR code tagging for every saree"
    },
    {
      icon: Eye,
      title: "Educational Platform",
      description: "Guides and comparisons to empower informed purchasing decisions"
    },
    {
      icon: Users,
      title: "Transparent Pricing",
      description: "Clear breakdown of costs, ensuring fair value for authentic craftsmanship"
    }
  ];

  const authenticityPoints = [
    {
      feature: "Double-Shaded Body",
      detail: "Often two-tone colours from different warp and weft shades"
    },
    {
      feature: "Contrast Borders", 
      detail: "Solid colour borders with simple motifs"
    },
    {
      feature: "Soft Finish",
      detail: "Easier to drape than stiffer silks like Kanchipuram"
    },
    {
      feature: "Muted Gold Zari",
      detail: "Gives a royal, antique look, not a flashy shine"
    },
    {
      feature: "Feel & Weight",
      detail: "Soft fall and medium weight – neither too heavy nor too light"
    },
    {
      feature: "Price Transparency",
      detail: "Genuine sarees cannot be extremely cheap due to pure silk and tested zari"
    }
  ];

  return (
    <div className="space-y-8">
      {/* Value Proposition */}
      <Card className="bg-card/50 border-border/20 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-heading text-2xl text-primary">Our Promise</CardTitle>
          <CardDescription className="text-muted-foreground">
            SILKART's Unique Value Proposition
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {differentiators.map((item, index) => (
              <div key={index} className="flex items-start gap-3 p-4 rounded-lg bg-gradient-subtle border border-border/10">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Authenticity Standards */}
      <Card className="bg-card/50 border-border/20 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-heading text-2xl text-primary">The SILKART Standard</CardTitle>
          <CardDescription className="text-muted-foreground">
            Identifying Authentic Dharmavaram Sarees
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {authenticityPoints.map((point, index) => (
              <div key={index} className="flex flex-col gap-2 p-3 rounded-lg bg-muted/20 border border-border/10">
                <Badge variant="outline" className="w-fit text-xs border-primary/30 text-primary">
                  {point.feature}
                </Badge>
                <p className="text-sm text-muted-foreground">{point.detail}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Authentication Features */}
      <Card className="bg-card/50 border-border/20 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-heading text-2xl text-primary">Building Unwavering Confidence</CardTitle>
          <CardDescription className="text-muted-foreground">
            Authenticity Proof for the SILKART Platform
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {authenticityFeatures.map((feature, index) => (
              <div key={index}>
                <div className="flex items-start gap-4 p-4 rounded-lg bg-gradient-subtle border border-border/10">
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 flex-shrink-0">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                </div>
                {index < authenticityFeatures.length - 1 && (
                  <Separator className="my-4 bg-border/30" />
                )}
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 rounded-lg bg-primary/5 border border-primary/20">
            <p className="text-sm text-foreground font-medium text-center">
              These measures ensure complete transparency and trust, setting us apart from the market.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Why SILKART Stands Apart */}
      <Card className="bg-card/50 border-border/20 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-heading text-2xl text-primary">Why SILKART Stands Apart</CardTitle>
          <CardDescription className="text-muted-foreground">
            Our Differentiators Against Big Malls & Generic Retailers
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-foreground leading-relaxed">
            At SILKART, we're not just selling sarees; we're selling trust, culture, and unwavering authenticity. 
            Unlike general retailers or malls that mix stock from various origins, every single saree on our platform 
            comes with undeniable proof of its Dharmavaram origin.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            This direct manufacturer-to-customer pricing model means you receive exceptional value for a genuine product. 
            You're not paying for inflated middleman costs or deceptive marketing; you're investing in true artisanship and heritage.
          </p>
          <p className="text-foreground leading-relaxed">
            We bridge the gap between discerning customers and the skilled weavers, ensuring fair trade and transparent transactions.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};