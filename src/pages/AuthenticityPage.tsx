import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, CheckCircle, Award, Video, Image as ImageIcon, FileText } from "lucide-react";

// Mock authenticity data
const authenticityData = {
  1: {
    sareeId: "SILK-DHM-2025-001",
    name: "Royal Burgundy Silk Saree",
    weaver: {
      name: "Raghava Reddy",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop",
      village: "Dharmavaram, Andhra Pradesh",
      experience: "25+ years of traditional weaving",
      story: "Born into a family of weavers, I learned the art of Dharmavaram silk weaving from my grandfather. Each saree I create carries the legacy of our ancestors and the pride of our craft."
    },
    processVideo: {
      url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      thumbnail: "https://images.unsplash.com/photo-1594736797933-d0f8b6a7a8f6?w=600",
      duration: "3:45",
      title: "Complete Weaving Process - From Thread to Saree"
    },
    specifications: {
      silkType: "Pure Mulberry Silk",
      zariType: "Real Zari (Gold & Silver threads)",
      dyeType: "Natural vegetable dyes",
      weavingTime: "42 hours",
      threadCount: "300 threads per inch",
      dateOfManufacture: "15th January 2025",
      weight: "700 grams"
    },
    certificate: {
      issueDate: "20th January 2025",
      certificateNumber: "SILKART-AUTH-2025-001",
      verifiedBy: "SILKART Quality Control Team"
    },
    weaverMessage: "This saree was woven with love and dedication over 42 hours. Each thread tells a story of tradition and craftsmanship. Thank you for supporting our heritage craft and helping keep our traditions alive.",
    careInstructions: [
      "Dry clean only - avoid washing with water",
      "Store in a cool, dry place away from direct sunlight",
      "Fold along natural creases to maintain the silk texture",
      "Air the saree every 2-3 months to prevent moisture buildup",
      "Keep away from perfumes and deodorants"
    ],
    story: "Dharmavaram silk sarees have been woven for over 200 years in the town of Dharmavaram. Known for their rich colors, contrasting borders, and heavy gold zari work, these sarees are a symbol of South Indian heritage. The unique two-tone effect and thick borders make each Dharmavaram saree a masterpiece of traditional Indian textile art."
  }
};

export const AuthenticityPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const data = authenticityData[Number(id) as keyof typeof authenticityData];

  if (!data) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <Card className="max-w-md">
          <CardContent className="p-6 text-center space-y-4">
            <h2 className="text-xl font-bold text-foreground">Product Not Found</h2>
            <p className="text-muted-foreground">This authenticity page doesn't exist.</p>
            <Button onClick={() => navigate('/')} className="bg-primary hover:bg-primary/90">
              Return to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto px-6 py-4">
        {/* Header */}
        <Button
          onClick={() => navigate('/')}
          variant="ghost"
          className="mb-6 flex items-center gap-2 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Silkart
        </Button>

        {/* Authenticity Badge */}
        <div className="text-center mb-8 space-y-4">
          <div className="flex justify-center">
            <Badge className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 text-lg">
              <CheckCircle className="h-5 w-5 mr-2" />
              100% Authentic
            </Badge>
          </div>
          <h1 className="text-3xl font-bold text-foreground">{data.name}</h1>
          <p className="text-muted-foreground">Saree ID: {data.sareeId}</p>
        </div>

        {/* Weaver Details */}
        <Card className="mb-8 border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-start gap-2 mb-4">
              <Award className="h-5 w-5 text-primary mt-1" />
              <h2 className="text-2xl font-bold text-foreground">Meet Your Weaver</h2>
            </div>
            <div className="grid md:grid-cols-[200px,1fr] gap-6">
              <div className="space-y-3">
                <img 
                  src={data.weaver.photo} 
                  alt={data.weaver.name}
                  className="w-full aspect-square rounded-lg object-cover border-2 border-primary/20"
                />
                <div className="text-center">
                  <p className="font-semibold text-foreground text-lg">{data.weaver.name}</p>
                  <p className="text-sm text-muted-foreground">{data.weaver.experience}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Location</p>
                  <p className="font-medium text-foreground">{data.weaver.village}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Weaver's Story</p>
                  <p className="text-foreground leading-relaxed">{data.weaver.story}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Process Video */}
        <Card className="mb-8 border-border/20">
          <CardContent className="p-6">
            <div className="flex items-start gap-2 mb-4">
              <Video className="h-5 w-5 text-primary mt-1" />
              <h2 className="text-2xl font-bold text-foreground">Watch the Weaving Process</h2>
            </div>
            <div className="aspect-video rounded-lg overflow-hidden bg-muted mb-3">
              <iframe
                width="100%"
                height="100%"
                src={data.processVideo.url}
                title={data.processVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="border-0"
              />
            </div>
            <p className="text-sm text-muted-foreground">{data.processVideo.title}</p>
          </CardContent>
        </Card>

        {/* Behind the Scenes Gallery */}
        <Card className="mb-8 border-border/20">
          <CardContent className="p-6">
            <div className="flex items-start gap-2 mb-4">
              <ImageIcon className="h-5 w-5 text-primary mt-1" />
              <h2 className="text-2xl font-bold text-foreground">Behind the Scenes</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                "https://images.unsplash.com/photo-1594736797933-d0f8b6a7a8f6?w=300",
                "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300",
                "https://images.unsplash.com/photo-1596558450255-7c0b7be9d100?w=300",
                "https://images.unsplash.com/photo-1610701009262-ce3d1e8293f2?w=300"
              ].map((img, idx) => (
                <div key={idx} className="aspect-square rounded-lg overflow-hidden">
                  <img src={img} alt={`Process step ${idx + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Specifications */}
        <Card className="mb-8 border-border/20">
          <CardContent className="p-6">
            <div className="flex items-start gap-2 mb-4">
              <FileText className="h-5 w-5 text-primary mt-1" />
              <h2 className="text-2xl font-bold text-foreground">Saree Specifications</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-3">
              {Object.entries(data.specifications).map(([key, value]) => (
                <div key={key} className="flex justify-between p-3 bg-muted/30 rounded-lg">
                  <span className="text-muted-foreground capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}:
                  </span>
                  <span className="text-foreground font-medium text-right">{value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Certificate of Authenticity */}
        <Card className="mb-8 border-primary/30 bg-gradient-to-br from-primary/5 to-background">
          <CardContent className="p-6">
            <div className="text-center space-y-4 py-6">
              <Award className="h-16 w-16 text-primary mx-auto" />
              <h2 className="text-2xl font-bold text-foreground">Certificate of Authenticity</h2>
              <div className="max-w-2xl mx-auto space-y-2">
                <p className="text-foreground">
                  This certificate verifies that this saree is a <strong>100% genuine Dharmavaram silk saree</strong>, 
                  directly from the registered weaver.
                </p>
                <div className="text-sm space-y-1 text-muted-foreground mt-4">
                  <p>Certificate Number: <span className="text-foreground font-mono">{data.certificate.certificateNumber}</span></p>
                  <p>Issue Date: <span className="text-foreground">{data.certificate.issueDate}</span></p>
                  <p>Verified By: <span className="text-foreground">{data.certificate.verifiedBy}</span></p>
                </div>
              </div>
              <div className="pt-4">
                <Badge className="bg-primary/10 text-primary border border-primary/20 px-6 py-2">
                  SILKART Verified
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Weaver's Message */}
        <Card className="mb-8 border-border/20 bg-muted/20">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-foreground mb-3">A Message from Your Weaver</h2>
            <p className="text-foreground italic leading-relaxed">
              "{data.weaverMessage}"
            </p>
            <p className="text-right text-muted-foreground mt-3">— {data.weaver.name}</p>
          </CardContent>
        </Card>

        {/* Care Instructions */}
        <Card className="mb-8 border-border/20">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-foreground mb-4">Care Instructions</h2>
            <ul className="space-y-2">
              {data.careInstructions.map((instruction, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">{instruction}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Heritage Story */}
        <Card className="mb-8 border-primary/20">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-foreground mb-3">The Dharmavaram Heritage</h2>
            <p className="text-foreground leading-relaxed">{data.story}</p>
          </CardContent>
        </Card>

        {/* CTA */}
        <div className="text-center pb-8">
          <Button 
            onClick={() => navigate('/')}
            className="bg-primary hover:bg-primary/90 px-8 py-6 text-lg"
          >
            Explore More Authentic Sarees
          </Button>
        </div>
      </div>
    </div>
  );
};