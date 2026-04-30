import { useEffect } from "react";
import { useStore } from "@/store";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { User, Package, MapPin, LogOut } from "lucide-react";
import { toast } from "sonner";

export const ProfilePage = () => {
  const { user, isAuthenticated, logout } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      toast.error("Please login to view your profile");
      navigate("/");
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated || !user) return null;

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/");
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-8 space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">My Profile</h1>
        <Button variant="outline" onClick={handleLogout} className="text-destructive border-destructive hover:bg-destructive/10">
          <LogOut className="h-4 w-4 mr-2" />
          Logout
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-1 border-border/20 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              Account Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Name</p>
              <p className="font-medium">{user.name}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-medium">{user.email}</p>
            </div>
            <Button variant="outline" className="w-full text-primary border-primary hover:bg-primary/10">
              Edit Profile
            </Button>
          </CardContent>
        </Card>

        <Card className="md:col-span-2 border-border/20 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Package className="h-5 w-5 text-primary" />
              Recent Orders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center py-8 text-center space-y-3 bg-muted/20 rounded-lg">
              <Package className="h-10 w-10 text-muted-foreground opacity-50" />
              <p className="text-muted-foreground">You haven't placed any orders yet.</p>
              <Button onClick={() => navigate("/")} className="bg-primary hover:bg-primary/90">
                Start Shopping
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-3 border-border/20 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              Saved Addresses
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Dummy Address */}
              <div className="p-4 border border-border rounded-lg space-y-2">
                <div className="flex justify-between items-start">
                  <span className="bg-primary/10 text-primary text-xs px-2 py-1 rounded font-medium">Default Home</span>
                  <div className="flex gap-2">
                    <button className="text-xs text-primary hover:underline">Edit</button>
                    <button className="text-xs text-destructive hover:underline">Delete</button>
                  </div>
                </div>
                <p className="font-medium">{user.name}</p>
                <p className="text-sm text-muted-foreground">123 Silk Road, Handloom District</p>
                <p className="text-sm text-muted-foreground">Dharmavaram, Andhra Pradesh - 515671</p>
                <p className="text-sm text-muted-foreground">Phone: +91 9876543210</p>
              </div>
              
              {/* Add New Address */}
              <button className="p-4 border border-dashed border-border hover:border-primary flex flex-col items-center justify-center rounded-lg space-y-2 text-muted-foreground hover:text-primary transition-colors min-h-[160px]">
                <MapPin className="h-6 w-6" />
                <span>Add New Address</span>
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ProfilePage;
