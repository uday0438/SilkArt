import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ShoppingCart, CreditCard, Share2 } from "lucide-react";
import QRCode from "qrcode";

interface Saree {
  id: number;
  name: string;
  price: string;
  image: string;
  description: string;
}

interface SareeDetailModalProps {
  saree: Saree | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (saree: Saree) => void;
  onBuyNow: (saree: Saree) => void;
}

export const SareeDetailModal = ({ saree, isOpen, onClose, onAddToCart, onBuyNow }: SareeDetailModalProps) => {
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');

  useEffect(() => {
    if (saree && isOpen) {
      // Generate QR code that links to saree detail page
      const detailUrl = `${window.location.origin}/saree/${saree.id}`;
      QRCode.toDataURL(detailUrl, {
        width: 150,
        margin: 2,
        color: {
          dark: '#8B1538', // Primary color
          light: '#FFFFFF'
        }
      }).then(setQrCodeUrl);
    }
  }, [saree, isOpen]);

  if (!saree) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-primary">{saree.name}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Saree Image */}
          <div className="relative">
            <img
              src={saree.image}
              alt={saree.name}
              className="w-full h-64 object-cover rounded-lg shadow-md"
            />
          </div>

          {/* Price and Description */}
          <div className="space-y-2">
            <div className="text-2xl font-bold text-primary">{saree.price}</div>
            <p className="text-muted-foreground">{saree.description}</p>
          </div>

          {/* QR Code */}
          <div className="text-center space-y-2">
            <h4 className="font-semibold text-foreground">Scan for Process Details</h4>
            {qrCodeUrl && (
              <img
                src={qrCodeUrl}
                alt="QR Code"
                className="mx-auto border border-border rounded-lg p-2"
              />
            )}
            <p className="text-xs text-muted-foreground">
              Scan to see weaving process photos & videos
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button
              onClick={() => onAddToCart(saree)}
              className="flex-1 flex items-center gap-2 bg-primary hover:bg-primary/90"
            >
              <ShoppingCart className="h-4 w-4" />
              Add to Cart
            </Button>
            <Button
              onClick={() => onBuyNow(saree)}
              variant="outline"
              className="flex-1 flex items-center gap-2 border-primary text-primary hover:bg-primary/10"
            >
              <CreditCard className="h-4 w-4" />
              Buy Now
            </Button>
          </div>

          {/* Share Button */}
          <Button
            variant="ghost"
            className="w-full flex items-center gap-2 text-muted-foreground hover:text-foreground"
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: saree.name,
                  text: `Check out this beautiful ${saree.name} on Silkart`,
                  url: `${window.location.origin}/saree/${saree.id}`
                });
              }
            }}
          >
            <Share2 className="h-4 w-4" />
            Share this saree
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};