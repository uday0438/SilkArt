import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Trash2, Plus, Minus, ArrowLeft } from "lucide-react";
import { useStore } from "@/store";
import { useNavigate } from "react-router-dom";

export const CartPage = () => {
  const { cart: cartItems, updateQuantity, removeFromCart } = useStore();
  const navigate = useNavigate();

  const subtotal = cartItems.reduce((sum, item) => sum + (item.saree.price * item.quantity), 0);
  const shipping = subtotal > 50000 ? 0 : 500; // Free shipping above ₹50,000
  const tax = Math.round(subtotal * 0.18); // 18% GST
  const total = subtotal + shipping + tax;

  const handleContinueShopping = () => navigate('/');
  const handleProceedToCheckout = () => navigate('/address');

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-foreground">Your cart is empty</h2>
          <p className="text-muted-foreground">Add some beautiful sarees to get started!</p>
        </div>
        <Button onClick={handleContinueShopping} className="flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" />
          Continue Shopping
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-6xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">Shopping Cart</h1>
        <Button 
          variant="ghost" 
          onClick={handleContinueShopping}
          className="flex items-center gap-2 text-primary hover:text-primary/80"
        >
          <ArrowLeft className="h-4 w-4" />
          Continue Shopping
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <Card key={item.saree.id} className="border-border/20">
              <CardContent className="p-4">
                <div className="flex gap-4">
                  <img
                    src={item.saree.image}
                    alt={item.saree.name}
                    className="w-20 h-24 object-cover rounded-lg"
                  />
                  <div className="flex-1 space-y-2">
                    <h3 className="font-semibold text-foreground">{item.saree.name}</h3>
                    <p className="text-primary font-medium">₹{item.saree.price.toLocaleString()}</p>
                    
                    <div className="flex items-center justify-between">
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.saree.id, Math.max(1, item.quantity - 1))}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-8 text-center text-foreground">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.saree.id, item.quantity + 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>

                      {/* Remove Button */}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFromCart(item.saree.id)}
                        className="text-destructive hover:text-destructive/80 hover:bg-destructive/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Order Summary */}
        <div>
          <Card className="border-border/20 sticky top-4">
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold text-foreground">Order Summary</h3>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal ({cartItems.length} items)</span>
                  <span className="text-foreground">₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-foreground">
                    {shipping === 0 ? "Free" : `₹${shipping.toLocaleString()}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax (GST 18%)</span>
                  <span className="text-foreground">₹{tax.toLocaleString()}</span>
                </div>
                <div className="border-t border-border pt-2">
                  <div className="flex justify-between font-semibold">
                    <span className="text-foreground">Total</span>
                    <span className="text-primary">₹{total.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {shipping > 0 && (
                <p className="text-xs text-muted-foreground bg-muted/30 p-2 rounded">
                  💝 Add ₹{(50000 - subtotal).toLocaleString()} more for FREE shipping!
                </p>
              )}

              <Button 
                onClick={handleProceedToCheckout}
                className="w-full bg-primary hover:bg-primary/90"
                size="lg"
              >
                Proceed to Checkout
              </Button>

              <div className="text-xs text-center text-muted-foreground">
                🔒 Secure checkout powered by SSL encryption
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};