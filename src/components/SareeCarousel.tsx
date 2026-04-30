import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "@/store";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, ShoppingCart, CreditCard, Heart } from "lucide-react";
import saree1 from "@/assets/saree-1.jpg";
import saree2 from "@/assets/saree-2.jpg";
import saree3 from "@/assets/saree-3.jpg";
import saree4 from "@/assets/saree-4.jpg";
import saree5 from "@/assets/saree_5.png";
import saree6 from "@/assets/saree_6.png";
import saree7 from "@/assets/saree_7.png";
import saree8 from "@/assets/saree_8.png";

export interface Saree {
  id: number;
  name: string;
  price: string;
  numericPrice: number;
  image: string;
  description: string;
}

// Generate 50 sarees across 5 slides (10 per slide)
const generateSarees = (): Saree[] => {
  const baseImages = [saree1, saree2, saree3, saree4, saree5, saree6, saree7, saree8];
  const baseNames = [
    "Burgundy Silk Saree with Golden Zari Work",
    "Emerald Green Silk Saree with Golden Embroidery", 
    "Royal Blue Silk Saree with Traditional Motifs",
    "Magenta Kanjeevaram Silk Saree",
    "Vivid Royal Blue & Gold High-Fashion Silk",
    "Crimson Red Kanjeevaram with Rich Zari",
    "Modern Emerald Green Banarasi Elegance",
    "Exquisite Pastel Pink Dharmavaram Silk"
  ];
  const descriptions = [
    "Handwoven Dharmavaram silk with intricate golden zari work and traditional motifs",
    "Pure silk saree featuring delicate embroidery and rich color combinations",
    "Classic design with authentic Dharmavaram weaving techniques and premium silk",
    "Traditional Kanjeevaram style with contemporary appeal and lustrous finish",
    "A stunning royal blue and gold piece, perfect for elite wedding events.",
    "Deep crimson red Kanjeevaram saree that screams traditional grandeur.",
    "A gorgeous emerald Banarasi styled for the modern Indian woman.",
    "Soft pastel pink tones matched with traditional golden borders."
  ];
  
  const sarees: Saree[] = [];
  for (let i = 0; i < 50; i++) {
    const baseIndex = i % 8;
    const price = 8999 + (i * 500) + Math.floor(Math.random() * 2000);
    sarees.push({
      id: i + 1,
      name: `${baseNames[baseIndex]} - Design ${i + 1}`,
      price: `₹${price.toLocaleString()}`,
      numericPrice: price,
      image: baseImages[baseIndex],
      description: descriptions[baseIndex]
    });
  }
  return sarees;
};

const allSarees = generateSarees();

interface SareeCarouselProps {
  onAddToCart: (saree: Saree) => void;
  onBuyNow: (saree: Saree) => void;
}

export const SareeCarousel = ({ onAddToCart, onBuyNow }: SareeCarouselProps) => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const { wishlist, toggleWishlist } = useStore();

  const handleToggleWishlist = (e: any, saree: any) => {
    e.stopPropagation();
    toggleWishlist(saree);
  };
  
  const totalSlides = 4;
  const sareesPerSlide = 12;

  // Auto-advance slides
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 8000);

    return () => clearInterval(interval);
  }, [totalSlides]);

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const handleSareeClick = (saree: Saree) => {
    navigate(`/saree/${saree.id}`);
  };

  const currentSarees = allSarees.slice(
    currentSlide * sareesPerSlide,
    (currentSlide + 1) * sareesPerSlide
  );

  return (
    <section className="space-y-4">
      <div>
        <h2 className="font-heading text-3xl font-bold text-foreground mb-2">
          Sarees That Define You
        </h2>
        <p className="text-sm text-muted-foreground tracking-wider uppercase">
          Woven in Tradition, Wrapped in Trust
        </p>
      </div>

      {/* Sarees Grid */}
      <div className="relative">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 min-h-[400px]">
          {currentSarees.map((saree) => (
            <div
              key={saree.id}
              className="group bg-card rounded-xl border border-border/20 shadow-sm hover:shadow-elegant transition-all duration-300 overflow-hidden cursor-pointer"
            >
              <div 
                className="relative aspect-[3/4] overflow-hidden"
                onClick={() => handleSareeClick(saree)}
              >
                <img
                  src={saree.image}
                  alt={saree.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <Button
                  size="icon"
                  variant="ghost"
                  className="absolute top-2 right-2 bg-background/50 backdrop-blur-md border border-white/20 hover:bg-background/80 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  onClick={(e) => handleToggleWishlist(e, saree)}
                >
                  <Heart className={`h-4 w-4 ${wishlist.some(item => item.id === saree.id) ? 'fill-red-500 text-red-500' : 'text-foreground'}`} />
                </Button>
              </div>
              
              <div className="p-3 space-y-2">
                <h3
                  className="font-medium text-foreground text-sm leading-tight cursor-pointer hover:text-primary transition-colors"
                  onClick={() => handleSareeClick(saree)}
                >
                  {saree.name.length > 40 ? `${saree.name.substring(0, 40)}...` : saree.name}
                </h3>
                <p className="text-primary font-semibold">{saree.price}</p>
                
                <div className="flex gap-2 pt-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={(e) => {
                      e.stopPropagation();
                      onAddToCart(saree);
                    }}
                    className="flex-1 flex items-center gap-1 text-xs border-primary/30 text-primary hover:bg-primary/10"
                  >
                    <ShoppingCart className="h-3 w-3" />
                    Cart
                  </Button>
                  <Button
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      onBuyNow(saree);
                    }}
                    className="flex-1 flex items-center gap-1 text-xs bg-primary hover:bg-primary/90"
                  >
                    <CreditCard className="h-3 w-3" />
                    Buy
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Buttons */}
        <Button
          variant="ghost"
          size="icon"
          onClick={goToPrevious}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/20 hover:bg-black/40 text-white backdrop-blur-sm"
        >
          <ChevronLeft className="h-6 w-6" />
        </Button>
        
        <Button
          variant="ghost"
          size="icon"
          onClick={goToNext}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/20 hover:bg-black/40 text-white backdrop-blur-sm"
        >
          <ChevronRight className="h-6 w-6" />
        </Button>
      </div>

      {/* Slide Navigation */}
      <div className="flex justify-center gap-2">
        {Array.from({ length: totalSlides }, (_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-8 h-8 rounded-full transition-all duration-300 font-medium text-sm ${
              index === currentSlide 
                ? 'bg-primary text-primary-foreground shadow-gold scale-110' 
                : 'bg-muted-foreground/20 text-muted-foreground hover:bg-muted-foreground/40 hover:text-foreground'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          >
            {index + 1}
          </button>
        ))}
      </div>

      {/* Navigation Controls */}
      <div className="flex justify-between items-center">
        <p className="text-xs text-muted-foreground">
          Showing slide {currentSlide + 1} of {totalSlides} • {allSarees.length} premium Dharmavaram sarees
        </p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={goToPrevious}>
            <ChevronLeft className="h-4 w-4 mr-1" />
            Prev
          </Button>
          <Button variant="outline" size="sm" onClick={goToNext}>
            Next
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      </div>

    </section>
  );
};