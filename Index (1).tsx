import { useState } from "react";
import { Header } from "@/components/Header";
import { SareeCarousel, Saree } from "@/components/SareeCarousel";
import { ContactSidebar } from "@/components/ContactSidebar";
import { AuthenticitySection } from "@/components/AuthenticitySection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { Footer } from "@/components/Footer";
import { CartPage } from "@/components/CartPage";
import { AddressPage } from "@/components/AddressPage";
import { PaymentPage } from "@/components/PaymentPage";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface CartItem extends Saree {
  quantity: number;
}

type PageView = 'home' | 'cart' | 'address' | 'payment';

const Index = () => {
  const [showFullContent, setShowFullContent] = useState(false);
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const handleAddToCart = (saree: Saree) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === saree.id);
      if (existingItem) {
        toast({ title: "Updated cart", description: `Increased quantity of ${saree.name}` });
        return prev.map(item => 
          item.id === saree.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        toast({ title: "Added to cart", description: `${saree.name} added to your cart` });
        return [...prev, { ...saree, quantity: 1 }];
      }
    });
  };

  const handleBuyNow = (saree: Saree) => {
    setCartItems([{ ...saree, quantity: 1 }]);
    setCurrentPage('cart');
  };

  const handleUpdateQuantity = (id: number, quantity: number) => {
    if (quantity === 0) {
      handleRemoveItem(id);
      return;
    }
    setCartItems(prev => prev.map(item => 
      item.id === id ? { ...item, quantity } : item
    ));
  };

  const handleRemoveItem = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
    toast({ title: "Removed from cart", description: "Item removed successfully" });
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
    <div className="min-h-screen bg-background floral-pattern">
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Container with backdrop */}
        <div className="bg-gradient-overlay rounded-2xl p-8 shadow-elegant border border-border/10 backdrop-blur-sm">
          <Header 
            cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
            onCartClick={() => setCurrentPage('cart')}
          />
          
          <main className="space-y-8">
            {currentPage === 'home' && (
              <div className="w-full">
                <SareeCarousel 
                  onAddToCart={handleAddToCart}
                  onBuyNow={handleBuyNow}
                />
              
              {/* Challenge We Address - Always Visible */}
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

              {/* Expandable Content */}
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

              {/* Expandable Sections */}
              {showFullContent && (
                <div className="mt-8 space-y-8 animate-fade-in">
                  <AuthenticitySection />
                  <FeaturesSection />
                </div>
              )}
              
              {/* Contact Section */}
              <div className="mt-8">
                <ContactSidebar />
              </div>
            </div>
            )}

            {currentPage === 'cart' && (
              <CartPage
                cartItems={cartItems}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                onContinueShopping={() => setCurrentPage('home')}
                onProceedToCheckout={() => setCurrentPage('address')}
              />
            )}

            {currentPage === 'address' && (
              <AddressPage
                onBack={() => setCurrentPage('cart')}
                onContinue={() => setCurrentPage('payment')}
              />
            )}

            {currentPage === 'payment' && (
              <PaymentPage
                onBack={() => setCurrentPage('address')}
                onPaymentComplete={() => {
                  toast({ title: "Order placed!", description: "Thank you for your purchase!" });
                  setCartItems([]);
                  setCurrentPage('home');
                }}
                orderAmount={cartItems.reduce((sum, item) => sum + (item.numericPrice * item.quantity), 0) + 50}
              />
            )}
          </main>
          
          <Footer />
          
          {/* PPT Download Button */}
          <div className="mt-8 text-center">
            <Button 
              onClick={handleDownloadPPT}
              variant="outline"
              className="border-primary/30 text-primary hover:bg-primary/10"
            >
              <Download className="h-4 w-4 mr-2" />
              Download SilkArt Presentation
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
