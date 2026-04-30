import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ArrowLeft, ShoppingCart, CreditCard, Play, ExternalLink, Sparkles, Upload, Camera } from "lucide-react";
import { toast } from "sonner";
import QRCode from "qrcode";
import saree1 from "@/assets/saree-1.jpg";
import saree2 from "@/assets/saree-2.jpg";
import saree3 from "@/assets/saree-3.jpg";
import saree4 from "@/assets/saree-4.jpg";
import saree5 from "@/assets/saree_5.png";
import saree6 from "@/assets/saree_6.png";
import saree7 from "@/assets/saree_7.png";
import saree8 from "@/assets/saree_8.png";
import { useStore } from "@/store";

// Generate sarees to match carousel data
const generateSarees = () => {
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
  
  const sarees: any = {};
  for (let i = 0; i < 50; i++) {
    const baseIndex = i % 8;
    const price = 8999 + (i * 500) + Math.floor(Math.random() * 2000);
    sarees[i + 1] = {
      id: i + 1,
      name: `${baseNames[baseIndex]} - Design ${i + 1}`,
      price: `₹${price.toLocaleString()}`,
      description: descriptions[baseIndex],
      images: [baseImages[baseIndex], baseImages[(baseIndex + 1) % 8], baseImages[(baseIndex + 2) % 8]],
      processImages: [
        "https://images.unsplash.com/photo-1594736797933-d0f8b6a7a8f6?w=400",
        "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400",
        "https://images.unsplash.com/photo-1596558450255-7c0b7be9d100?w=400"
      ],
      processVideos: [
        {
          title: "Traditional Silk Weaving Process",
          thumbnail: "https://images.unsplash.com/photo-1594736797933-d0f8b6a7a8f6?w=400",
          duration: "2:30"
        },
        {
          title: "Zari Work and Finishing",
          thumbnail: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400",
          duration: "1:45"
        }
      ],
      specifications: {
        fabric: "Pure Dharmavaram Silk",
        work: "Traditional Zari Work",
        length: "5.5 meters + 0.8m blouse",
        origin: "Dharmavaram, Andhra Pradesh",
        weight: "700 grams",
        washCare: "Dry clean only"
      },
      artisan: {
        name: "Raghava Reddy",
        experience: "25+ years",
        location: "Dharmavaram"
      }
    };
  }
  return sarees;
};

const sareeDetails = generateSarees();

export const SareeDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showVirtualTryOn, setShowVirtualTryOn] = useState(false);
  const [qrCodeUrl, setQrCodeUrl] = useState("");
  
  const saree = sareeDetails[Number(id) as keyof typeof sareeDetails];

  useEffect(() => {
    if (id) {
      const authenticityUrl = `${window.location.origin}/authenticity/${id}`;
      QRCode.toDataURL(authenticityUrl, { width: 200, margin: 2 })
        .then(url => setQrCodeUrl(url))
        .catch(err => console.error(err));
    }
  }, [id]);

  useEffect(() => {
    if (!saree) {
      navigate('/');
    }
  }, [saree, navigate]);

  const { addToCart } = useStore();

  if (!saree) {
    return null;
  }

  const handleAddToCart = () => {
    addToCart({
      id: saree.id,
      name: saree.name,
      price: parseInt(saree.price.replace(/\D/g, '')), // Assuming price is "₹8,999" format
      image: saree.images[0],
      material: saree.specifications.fabric,
    });
    toast.success("Added to cart!");
  };

  const handleBuyNow = () => {
    toast.info("Redirecting to checkout...");
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-6 py-4">
        {/* Back Button */}
        <Button
          onClick={() => navigate('/')}
          variant="ghost"
          className="mb-6 flex items-center gap-2 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Silkart
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden border border-border/20 group cursor-zoom-in">
              <img
                src={saree.images[currentImageIndex]}
                alt={saree.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-150 origin-center"
              />
            </div>
            <div className="flex gap-2">
              {saree.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-20 h-24 rounded-lg overflow-hidden border-2 transition-colors ${
                    currentImageIndex === index ? 'border-primary' : 'border-border/20'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${saree.name} view ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">{saree.name}</h1>
              <p className="text-2xl font-bold text-primary">{saree.price}</p>
              <p className="text-muted-foreground mt-2">{saree.description}</p>
            </div>

            {/* Specifications */}
            <Card className="border-border/20">
              <CardContent className="p-4">
                <h3 className="font-semibold text-foreground mb-3">Specifications</h3>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  {Object.entries(saree.specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between">
                      <span className="text-muted-foreground capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}:</span>
                      <span className="text-foreground text-right">{String(value)}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Artisan Info */}
            <Card className="border-border/20">
              <CardContent className="p-4">
                <h3 className="font-semibold text-foreground mb-3">Meet the Artisan</h3>
                <div className="space-y-1 text-sm">
                  <p><span className="text-muted-foreground">Name:</span> <span className="text-foreground">{saree.artisan.name}</span></p>
                  <p><span className="text-muted-foreground">Experience:</span> <span className="text-foreground">{saree.artisan.experience}</span></p>
                  <p><span className="text-muted-foreground">Location:</span> <span className="text-foreground">{saree.artisan.location}</span></p>
                </div>
              </CardContent>
            </Card>

            {/* QR Code for Authenticity */}
            <Card className="border-border/20">
              <CardContent className="p-4 text-center">
                <h3 className="font-semibold text-foreground mb-3">Scan for Authenticity</h3>
                {qrCodeUrl && (
                  <img src={qrCodeUrl} alt="Authenticity QR Code" className="mx-auto mb-2" />
                )}
                <p className="text-xs text-muted-foreground">
                  Scan to verify authenticity and see weaver details
                </p>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button 
                onClick={() => setShowVirtualTryOn(true)}
                className="w-full flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              >
                <Sparkles className="h-4 w-4" />
                Virtual Try-On (AI)
              </Button>
              <div className="flex gap-3">
                <Button 
                  onClick={handleAddToCart}
                  className="flex-1 flex items-center gap-2 bg-primary hover:bg-primary/90"
                >
                  <ShoppingCart className="h-4 w-4" />
                  Add to Cart
                </Button>
                <Button 
                  onClick={handleBuyNow}
                  variant="outline" 
                  className="flex-1 flex items-center gap-2 border-primary text-primary hover:bg-primary/10"
                >
                  <CreditCard className="h-4 w-4" />
                  Buy Now
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Virtual Try-On Modal */}
        <Dialog open={showVirtualTryOn} onOpenChange={setShowVirtualTryOn}>
          <DialogContent className="sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-center flex items-center justify-center gap-2">
                <Sparkles className="h-5 w-5 text-purple-600" />
                AI Virtual Try-On
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <p className="text-center text-muted-foreground">
                Upload your photo or take a selfie to see how this beautiful Dharmavaram saree looks on you!
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                <Button
                  variant="outline"
                  className="h-32 flex flex-col items-center justify-center gap-3 border-2 border-dashed hover:border-primary"
                  onClick={() => toast.info("Photo upload feature coming soon!")}
                >
                  <Upload className="h-8 w-8 text-primary" />
                  <span>Upload Photo</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-32 flex flex-col items-center justify-center gap-3 border-2 border-dashed hover:border-primary"
                  onClick={() => toast.info("Camera feature coming soon!")}
                >
                  <Camera className="h-8 w-8 text-primary" />
                  <span>Take Selfie</span>
                </Button>
              </div>

              <div className="bg-muted/30 rounded-lg p-6 space-y-2">
                <h4 className="font-semibold text-foreground">How it works:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Upload a clear, front-facing photo</li>
                  <li>• Our AI will realistically drape the saree on your image</li>
                  <li>• See the exact colors, texture, and fall of the fabric</li>
                  <li>• Try multiple sarees before making your choice</li>
                </ul>
              </div>

              <div className="text-center">
                <p className="text-xs text-muted-foreground">
                  Your photos are processed securely and not stored on our servers
                </p>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Weaving Process Section */}
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-foreground">Traditional Weaving Process</h2>
            <p className="text-muted-foreground">Discover the artistry behind your saree</p>
          </div>

          {/* Process Images */}
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-4">Behind the Scenes</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {saree.processImages.map((image, index) => (
                <Card key={index} className="border-border/20 overflow-hidden">
                  <div className="aspect-video">
                    <img
                      src={image}
                      alt={`Weaving process step ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardContent className="p-3">
                    <p className="text-sm text-muted-foreground">
                      Step {index + 1}: Traditional handweaving techniques passed down through generations
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Process Videos */}
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-4">Watch the Process</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {saree.processVideos.map((video, index) => (
                <Card key={index} className="border-border/20 overflow-hidden cursor-pointer hover:shadow-lg transition-shadow">
                  <div className="relative aspect-video">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <div className="bg-white/90 rounded-full p-3">
                        <Play className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                      {video.duration}
                    </div>
                  </div>
                  <CardContent className="p-3">
                    <h4 className="font-medium text-foreground">{video.title}</h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      Experience the traditional craftsmanship
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Frequently Bought Together (Amazon Style) */}
          <div className="pt-8 border-t border-border/10">
            <h3 className="text-xl font-bold text-foreground mb-4">Frequently Bought Together</h3>
            <div className="bg-card border border-border/20 rounded-xl p-6 shadow-sm">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="flex items-center gap-4">
                  <img src={saree.images[0]} alt="Saree" className="w-24 h-32 object-cover rounded-md border border-border/20" />
                  <span className="text-2xl font-light text-muted-foreground">+</span>
                  <img src="https://images.unsplash.com/photo-1599643478524-fb66f7f25906?w=400" alt="Matching Jewelry" className="w-24 h-32 object-cover rounded-md border border-border/20" />
                  <span className="text-2xl font-light text-muted-foreground">+</span>
                  <img src="https://images.unsplash.com/photo-1605022600390-071c6f969dc8?w=400" alt="Premium Silk Petticoat" className="w-24 h-32 object-cover rounded-md border border-border/20" />
                </div>
                
                <div className="flex-1 space-y-4">
                  <div>
                    <p className="font-semibold text-lg text-foreground">Total Price: ₹{parseInt(saree.price.replace(/\D/g, '')) + 2999 + 899}</p>
                    <p className="text-sm text-green-600 font-medium">Save 15% when bought together</p>
                  </div>
                  <Button 
                    className="w-full md:w-auto bg-primary hover:bg-primary/90 gap-2"
                    onClick={() => {
                      toast.success("Added all 3 items to cart!");
                    }}
                  >
                    <ShoppingCart className="h-4 w-4" />
                    Add all 3 to Cart
                  </Button>
                </div>
              </div>
              <div className="mt-6 space-y-2 text-sm text-muted-foreground">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" defaultChecked className="accent-primary" />
                  <span className="font-medium text-foreground">This item:</span> {saree.name}
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" defaultChecked className="accent-primary" />
                  <span>Kundan Gold-Plated Bridal Necklace Set (₹2,999)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" defaultChecked className="accent-primary" />
                  <span>Premium Matching Silk Petticoat (₹899)</span>
                </label>
              </div>
            </div>
          </div>

          {/* Customer Reviews & Q&A */}
          <div className="pt-8 border-t border-border/10 grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Reviews Section */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-foreground">Customer Reviews</h3>
                <Button variant="outline" size="sm">Write a Review</Button>
              </div>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">A</div>
                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-semibold text-foreground text-sm">Ananya S.</h4>
                        <span className="text-xs text-green-600 font-medium flex items-center gap-1">
                          <span className="w-1.5 h-1.5 bg-green-600 rounded-full"></span> Verified Purchase
                        </span>
                      </div>
                      <div className="flex text-yellow-500 text-sm">★★★★★</div>
                    </div>
                    <h5 className="font-medium text-sm">Absolutely stunning quality!</h5>
                    <p className="text-sm text-muted-foreground">Wore this for my cousin's wedding. The zari work is incredibly authentic and shines beautifully in the evening light. Worth every penny.</p>
                    <div className="flex gap-2 mt-2">
                      <img src="https://images.unsplash.com/photo-1610030469983-98e550d61dc0?w=200" alt="Customer review" className="w-16 h-20 object-cover rounded border border-border/20 cursor-zoom-in" />
                      <img src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=200" alt="Customer review" className="w-16 h-20 object-cover rounded border border-border/20 cursor-zoom-in" />
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="h-10 w-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-600 font-bold">P</div>
                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-semibold text-foreground text-sm">Priya M.</h4>
                        <span className="text-xs text-green-600 font-medium flex items-center gap-1">
                          <span className="w-1.5 h-1.5 bg-green-600 rounded-full"></span> Verified Purchase
                        </span>
                      </div>
                      <div className="flex text-yellow-500 text-sm">★★★★☆</div>
                    </div>
                    <h5 className="font-medium text-sm">Beautiful but slightly heavy.</h5>
                    <p className="text-sm text-muted-foreground">The silk is pure and thick. It is a bit heavier than I expected, which proves the authenticity, but makes it hard to wear all day.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Q&A Section */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-foreground">Questions & Answers</h3>
                <div className="relative w-1/2">
                  <Input placeholder="Have a question?" className="h-8 text-sm" />
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-muted/20 p-4 rounded-lg space-y-2">
                  <p className="text-sm font-medium"><span className="text-foreground">Q:</span> Does this saree come with an attached blouse piece?</p>
                  <p className="text-sm text-muted-foreground"><span className="text-primary font-medium">A:</span> Yes, it comes with an unstitched 0.8 meter matching blouse piece as shown in the last image.</p>
                  <p className="text-xs text-muted-foreground pt-1">- Answered by SilkArt Admin</p>
                </div>

                <div className="bg-muted/20 p-4 rounded-lg space-y-2">
                  <p className="text-sm font-medium"><span className="text-foreground">Q:</span> Can I wash this at home?</p>
                  <p className="text-sm text-muted-foreground"><span className="text-foreground font-medium">A:</span> No, since this is pure Dharmavaram silk with real zari, we strictly recommend dry cleaning only to maintain the luster.</p>
                  <p className="text-xs text-muted-foreground pt-1">- Answered by verified buyer Ananya</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};