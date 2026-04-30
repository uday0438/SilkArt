import { useState } from "react";
import { Header } from "@/components/Header";
import { SareeCarousel, Saree } from "@/components/SareeCarousel";
import { ContactSidebar } from "@/components/ContactSidebar";
import { AuthenticitySection } from "@/components/AuthenticitySection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { Footer } from "@/components/Footer";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useStore } from "@/store";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const Index = () => {
  const [showFullContent, setShowFullContent] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  const { cart, addToCart } = useStore();
  const navigate = useNavigate();

  const handleAddToCart = (saree: Saree) => {
    addToCart({
      id: saree.id,
      name: saree.name,
      price: saree.numericPrice,
      image: saree.image,
    });
    toast({ title: "Added to cart", description: `${saree.name} added to your cart` });
  };

  const handleBuyNow = (saree: Saree) => {
    handleAddToCart(saree);
    navigate('/cart');
  };

  const handleDownloadPPT = () => {
    const link = document.createElement('a');
    link.href = '/SILKART.pptx';
    link.download = 'SILKART-Presentation.pptx';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast({ title: "Download started", description: "SilkArt presentation is downloading" });
  };

  if (isLoading) {
    return <LoadingScreen onLoadingComplete={() => setIsLoading(false)} />;
  }

  return (
    <div className="space-y-8">
      <Helmet>
        <title>SilkArt - Authentic Dharmavaram Sarees Online</title>
        <meta name="description" content="Shop authentic, pure Dharmavaram silk sarees. SilkArt offers premium handwoven sarees with guaranteed authenticity directly from the weavers." />
      </Helmet>
      <div className="w-full">
        <SareeCarousel
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
        />

        <div className="mt-8 p-6 rounded-xl bg-card/30 border border-border/20 backdrop-blur-sm">
          <h3 className="font-heading text-xl font-bold text-primary mb-4">The Challenge We Address</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20">
              <h4 className="font-semibold text-foreground mb-2">Fake & Misleading Sales</h4>
              <p className="text-muted-foreground">Many malls mislabel other silks as "Dharmavaram," charging premium prices for inauthentic products.</p>
            </div>
            <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20">
              <h4 className="font-semibold text-foreground mb-2">Weaver Exploitation</h4>
              <p className="text-muted-foreground">Genuine weavers don't receive fair compensation due to layers of middlemen.</p>
            </div>
            <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20">
              <h4 className="font-semibold text-foreground mb-2">Lack of Customer Awareness</h4>
              <p className="text-muted-foreground">Customers lack knowledge to distinguish authentic Dharmavaram from imitations.</p>
            </div>
          </div>
          <p className="text-primary text-center mt-4 font-medium">
            These challenges inspired the creation of SILKART, preserving the integrity of Dharmavaram silks.
          </p>
        </div>

        <div className="mt-6 text-center">
          <Button
            onClick={() => setShowFullContent(!showFullContent)}
            variant="outline"
            className="border-primary/30 text-primary hover:bg-primary/10"
          >
            {showFullContent ? (
              <>
                <ChevronUp className="h-4 w-4 mr-2" />
                Show Less
              </>
            ) : (
              <>
                <ChevronDown className="h-4 w-4 mr-2" />
                Learn More About SILKART
              </>
            )}
          </Button>
        </div>

        {showFullContent && (
          <div className="mt-8 space-y-8 animate-fade-in">
            <AuthenticitySection />
            <FeaturesSection />
          </div>
        )}

        <div className="mt-8">
          <ContactSidebar />
        </div>
      </div>
    </div>
  );
};

export default Index;
