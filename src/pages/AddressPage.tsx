import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, MapPin, Plus } from "lucide-react";

interface AddressFormData {
  fullName: string;
  mobile: string;
  pincode: string;
  address: string;
  locality: string;
  city: string;
  state: string;
  landmark?: string;
  addressType: 'home' | 'work';
}

import { useNavigate } from "react-router-dom";

export const AddressPage = () => {
  const [selectedAddress, setSelectedAddress] = useState<number | null>(null);
  const [showNewAddressForm, setShowNewAddressForm] = useState(false);
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors }, reset } = useForm<AddressFormData>();

  // Mock saved addresses
  const savedAddresses = [
    {
      id: 1,
      fullName: "John Doe",
      mobile: "9876543210",
      address: "123 MG Road, Bangalore",
      locality: "MG Road",
      city: "Bangalore",
      state: "Karnataka",
      pincode: "560001",
      addressType: "home" as const
    }
  ];

  const onBack = () => navigate('/cart');

  const onSubmit = (data: AddressFormData) => {
    navigate('/payment');
  };

  const handleUseAddress = (addressId: number) => {
    const address = savedAddresses.find(addr => addr.id === addressId);
    if (address) {
      navigate('/payment');
    }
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
        <h1 className="text-2xl font-bold text-foreground">Delivery Address</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {/* Saved Addresses */}
          {savedAddresses.length > 0 && (
            <Card className="border-border/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <MapPin className="h-5 w-5" />
                  Saved Addresses
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {savedAddresses.map((address) => (
                  <div
                    key={address.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      selectedAddress === address.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-border/60"
                    }`}
                    onClick={() => setSelectedAddress(address.id)}
                  >
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold text-foreground">{address.fullName}</h4>
                          <span className="text-xs bg-muted px-2 py-1 rounded text-muted-foreground capitalize">
                            {address.addressType}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">{address.mobile}</p>
                        <p className="text-sm text-foreground">{address.address}</p>
                        <p className="text-sm text-muted-foreground">
                          {address.city}, {address.state} - {address.pincode}
                        </p>
                      </div>
                    </div>
                    {selectedAddress === address.id && (
                      <Button
                        onClick={() => handleUseAddress(address.id)}
                        className="mt-3 bg-primary hover:bg-primary/90"
                        size="sm"
                      >
                        Deliver Here
                      </Button>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Add New Address */}
          <Card className="border-border/20">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-foreground">Add New Address</CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowNewAddressForm(!showNewAddressForm)}
                  className="flex items-center gap-2"
                >
                  <Plus className="h-4 w-4" />
                  {showNewAddressForm ? "Cancel" : "Add New"}
                </Button>
              </div>
            </CardHeader>

            {showNewAddressForm && (
              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="fullName">Full Name *</Label>
                      <Input
                        id="fullName"
                        {...register("fullName", { required: "Full name is required" })}
                        className="border-border/50 focus:border-primary"
                      />
                      {errors.fullName && (
                        <p className="text-sm text-destructive">{errors.fullName.message}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="mobile">Mobile Number *</Label>
                      <Input
                        id="mobile"
                        {...register("mobile", { 
                          required: "Mobile number is required",
                          pattern: {
                            value: /^[6-9]\d{9}$/,
                            message: "Please enter a valid mobile number"
                          }
                        })}
                        className="border-border/50 focus:border-primary"
                      />
                      {errors.mobile && (
                        <p className="text-sm text-destructive">{errors.mobile.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="pincode">Pincode *</Label>
                      <Input
                        id="pincode"
                        {...register("pincode", { required: "Pincode is required" })}
                        className="border-border/50 focus:border-primary"
                      />
                      {errors.pincode && (
                        <p className="text-sm text-destructive">{errors.pincode.message}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="locality">Locality *</Label>
                      <Input
                        id="locality"
                        {...register("locality", { required: "Locality is required" })}
                        className="border-border/50 focus:border-primary"
                      />
                      {errors.locality && (
                        <p className="text-sm text-destructive">{errors.locality.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Address (House No, Building, Street, Area) *</Label>
                    <Textarea
                      id="address"
                      rows={3}
                      {...register("address", { required: "Address is required" })}
                      className="border-border/50 focus:border-primary resize-none"
                    />
                    {errors.address && (
                      <p className="text-sm text-destructive">{errors.address.message}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="city">City/District *</Label>
                      <Input
                        id="city"
                        {...register("city", { required: "City is required" })}
                        className="border-border/50 focus:border-primary"
                      />
                      {errors.city && (
                        <p className="text-sm text-destructive">{errors.city.message}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="state">State *</Label>
                      <Input
                        id="state"
                        {...register("state", { required: "State is required" })}
                        className="border-border/50 focus:border-primary"
                      />
                      {errors.state && (
                        <p className="text-sm text-destructive">{errors.state.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="landmark">Landmark (Optional)</Label>
                    <Input
                      id="landmark"
                      {...register("landmark")}
                      className="border-border/50 focus:border-primary"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Address Type</Label>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2">
                        <input
                          type="radio"
                          value="home"
                          {...register("addressType", { required: true })}
                          className="text-primary focus:ring-primary"
                        />
                        <span className="text-sm text-foreground">Home</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="radio"
                          value="work"
                          {...register("addressType", { required: true })}
                          className="text-primary focus:ring-primary"
                        />
                        <span className="text-sm text-foreground">Work</span>
                      </label>
                    </div>
                  </div>

                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                    Save Address & Continue
                  </Button>
                </form>
              </CardContent>
            )}
          </Card>
        </div>

        {/* Order Summary Sidebar */}
        <div>
          <Card className="border-border/20 sticky top-4">
            <CardContent className="p-6">
              <h3 className="font-semibold text-foreground mb-4">Delivery Options</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3 p-3 border border-border rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <div>
                    <p className="font-medium text-foreground">Standard Delivery</p>
                    <p className="text-muted-foreground">5-7 business days</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 border border-border rounded-lg">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <div>
                    <p className="font-medium text-foreground">Express Delivery</p>
                    <p className="text-muted-foreground">2-3 business days (+₹200)</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};