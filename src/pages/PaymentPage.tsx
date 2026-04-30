import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ArrowLeft, CreditCard, Smartphone, Banknote, Shield, CheckCircle } from "lucide-react";

import { useStore } from "@/store";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

interface PaymentFormData {
  paymentMethod: 'card' | 'upi' | 'cod';
  cardNumber?: string;
  expiryMonth?: string;
  expiryYear?: string;
  cvv?: string;
  cardholderName?: string;
  upiId?: string;
}

export const PaymentPage = () => {
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'cod'>('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const { cart, clearCart } = useStore();
  const navigate = useNavigate();

  const subtotal = cart.reduce((sum, item) => sum + (item.saree.price * item.quantity), 0);
  const shipping = subtotal > 50000 ? 0 : 500;
  const tax = Math.round(subtotal * 0.18);
  const orderAmount = subtotal + shipping + tax;

  const { register, handleSubmit, formState: { errors } } = useForm<PaymentFormData>();

  const onBack = () => navigate('/address');

  const onSubmit = async (data: PaymentFormData) => {
    setIsProcessing(true);
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsProcessing(false);
    
    toast.success("Order placed successfully! 🚀");
    clearCart();
    navigate('/profile');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={onBack}
          className="text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="text-2xl font-bold text-foreground">Payment</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="border-border/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <Shield className="h-5 w-5" />
                Secure Payment
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Payment Method Selection */}
              <div className="space-y-4">
                <Label className="text-base font-medium text-foreground">Choose Payment Method</Label>
                <RadioGroup
                  value={paymentMethod}
                  onValueChange={(value) => setPaymentMethod(value as 'card' | 'upi' | 'cod')}
                  className="space-y-3"
                >
                  <div className="flex items-center space-x-3 p-4 border border-border rounded-lg hover:border-border/60">
                    <RadioGroupItem value="card" id="card" />
                    <Label htmlFor="card" className="flex items-center gap-3 cursor-pointer flex-1">
                      <CreditCard className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium text-foreground">Credit/Debit Card</p>
                        <p className="text-sm text-muted-foreground">Visa, Mastercard, RuPay</p>
                      </div>
                    </Label>
                  </div>

                  <div className="flex items-center space-x-3 p-4 border border-border rounded-lg hover:border-border/60">
                    <RadioGroupItem value="upi" id="upi" />
                    <Label htmlFor="upi" className="flex items-center gap-3 cursor-pointer flex-1">
                      <Smartphone className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium text-foreground">UPI Payment</p>
                        <p className="text-sm text-muted-foreground">Pay using UPI ID or QR code</p>
                      </div>
                    </Label>
                  </div>

                  <div className="flex items-center space-x-3 p-4 border border-border rounded-lg hover:border-border/60">
                    <RadioGroupItem value="cod" id="cod" />
                    <Label htmlFor="cod" className="flex items-center gap-3 cursor-pointer flex-1">
                      <Banknote className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium text-foreground">Cash on Delivery</p>
                        <p className="text-sm text-muted-foreground">Pay when you receive the product</p>
                      </div>
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Card Payment Form */}
                {paymentMethod === 'card' && (
                  <div className="space-y-4 p-4 bg-muted/20 rounded-lg">
                    <div className="space-y-2">
                      <Label htmlFor="cardNumber">Card Number *</Label>
                      <Input
                        id="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        {...register("cardNumber", { 
                          required: "Card number is required",
                          pattern: {
                            value: /^[0-9\s]{13,19}$/,
                            message: "Please enter a valid card number"
                          }
                        })}
                        className="border-border/50 focus:border-primary"
                      />
                      {errors.cardNumber && (
                        <p className="text-sm text-destructive">{errors.cardNumber.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="cardholderName">Cardholder Name *</Label>
                      <Input
                        id="cardholderName"
                        placeholder="John Doe"
                        {...register("cardholderName", { required: "Cardholder name is required" })}
                        className="border-border/50 focus:border-primary"
                      />
                      {errors.cardholderName && (
                        <p className="text-sm text-destructive">{errors.cardholderName.message}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="expiryMonth">Month *</Label>
                        <Input
                          id="expiryMonth"
                          placeholder="MM"
                          {...register("expiryMonth", { required: "Month is required" })}
                          className="border-border/50 focus:border-primary"
                        />
                        {errors.expiryMonth && (
                          <p className="text-sm text-destructive">{errors.expiryMonth.message}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="expiryYear">Year *</Label>
                        <Input
                          id="expiryYear"
                          placeholder="YYYY"
                          {...register("expiryYear", { required: "Year is required" })}
                          className="border-border/50 focus:border-primary"
                        />
                        {errors.expiryYear && (
                          <p className="text-sm text-destructive">{errors.expiryYear.message}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="cvv">CVV *</Label>
                        <Input
                          id="cvv"
                          placeholder="123"
                          {...register("cvv", { required: "CVV is required" })}
                          className="border-border/50 focus:border-primary"
                        />
                        {errors.cvv && (
                          <p className="text-sm text-destructive">{errors.cvv.message}</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* UPI Payment Form */}
                {paymentMethod === 'upi' && (
                  <div className="space-y-4 p-4 bg-muted/20 rounded-lg">
                    <div className="space-y-2">
                      <Label htmlFor="upiId">UPI ID *</Label>
                      <Input
                        id="upiId"
                        placeholder="yourname@paytm"
                        {...register("upiId", { 
                          required: "UPI ID is required",
                          pattern: {
                            value: /^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}$/,
                            message: "Please enter a valid UPI ID"
                          }
                        })}
                        className="border-border/50 focus:border-primary"
                      />
                      {errors.upiId && (
                        <p className="text-sm text-destructive">{errors.upiId.message}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      UPI payments are processed instantly and securely
                    </div>
                  </div>
                )}

                {/* COD Information */}
                {paymentMethod === 'cod' && (
                  <div className="p-4 bg-muted/20 rounded-lg">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                      <div className="space-y-2">
                        <p className="font-medium text-foreground">Cash on Delivery Selected</p>
                        <p className="text-sm text-muted-foreground">
                          You can pay in cash when the product is delivered to your address. 
                          Please keep exact change ready for a smooth delivery experience.
                        </p>
                        <p className="text-sm text-amber-600">
                          Additional charges: ₹50 for COD orders
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <Button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-primary/90" 
                  size="lg"
                  disabled={isProcessing}
                >
                  {isProcessing ? "Processing..." : `Pay ₹${orderAmount.toLocaleString()}`}
                </Button>
              </form>

              <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                <Shield className="h-3 w-3" />
                Your payment information is encrypted and secure
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Order Summary */}
        <div>
          <Card className="border-border/20 sticky top-4">
            <CardContent className="p-6 space-y-4">
              <h3 className="font-semibold text-foreground">Payment Summary</h3>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-foreground">₹{(orderAmount - 50).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    {paymentMethod === 'cod' ? 'COD Charges' : 'Processing Fee'}
                  </span>
                  <span className="text-foreground">₹50</span>
                </div>
                <div className="border-t border-border pt-2">
                  <div className="flex justify-between font-semibold">
                    <span className="text-foreground">Total Amount</span>
                    <span className="text-primary">₹{orderAmount.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="text-xs text-muted-foreground space-y-1">
                <p>✓ Free returns within 7 days</p>
                <p>✓ Authenticity guaranteed</p>
                <p>✓ Secure packaging</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};