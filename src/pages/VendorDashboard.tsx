import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, DollarSign, TrendingUp, Upload, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";

export const VendorDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Weaver Dashboard | SilkArt Connect</title>
      </Helmet>

      {/* Vendor Header */}
      <div className="bg-card border-b border-border/20">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center border border-primary/20 text-primary font-bold text-xl">
              SK
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Sri Kanchi Silks</h1>
              <p className="text-sm text-green-600 font-medium flex items-center gap-1">
                <CheckCircle2 className="h-4 w-4" /> Verified SilkArt Partner
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">View Public Store</Button>
            <Button className="gap-2"><Upload className="h-4 w-4" /> Upload New Saree</Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Sidebar Navigation */}
        <div className="space-y-2">
          <Button 
            variant={activeTab === "overview" ? "secondary" : "ghost"} 
            className="w-full justify-start"
            onClick={() => setActiveTab("overview")}
          >
            Dashboard Overview
          </Button>
          <Button 
            variant={activeTab === "inventory" ? "secondary" : "ghost"} 
            className="w-full justify-start"
            onClick={() => setActiveTab("inventory")}
          >
            My Inventory (14)
          </Button>
          <Button 
            variant={activeTab === "orders" ? "secondary" : "ghost"} 
            className="w-full justify-start"
            onClick={() => setActiveTab("orders")}
          >
            Orders & Shipping
          </Button>
          <Button 
            variant={activeTab === "payments" ? "secondary" : "ghost"} 
            className="w-full justify-start"
            onClick={() => setActiveTab("payments")}
          >
            Payouts (Stripe Connect)
          </Button>
        </div>

        {/* Main Content Area */}
        <div className="md:col-span-3 space-y-6">
          {activeTab === "overview" && (
            <>
              <h2 className="text-xl font-bold text-foreground mb-4">Performance Overview</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm text-muted-foreground font-medium flex justify-between items-center">
                      Total Revenue <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">₹1,42,500</div>
                    <p className="text-xs text-green-500 flex items-center mt-1">
                      <TrendingUp className="h-3 w-3 mr-1" /> +12% from last month
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm text-muted-foreground font-medium flex justify-between items-center">
                      Active Listings <Package className="h-4 w-4 text-muted-foreground" />
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">14</div>
                    <p className="text-xs text-muted-foreground mt-1">2 low in stock</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm text-muted-foreground font-medium flex justify-between items-center">
                      SilkArt Commission
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-primary">15%</div>
                    <p className="text-xs text-muted-foreground mt-1">Automated via Stripe</p>
                  </CardContent>
                </Card>
              </div>

              <div className="mt-8">
                <h3 className="text-lg font-bold text-foreground mb-4">Recent Orders (Fulfillment by SilkArt)</h3>
                <div className="bg-card border border-border/20 rounded-xl overflow-hidden">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-muted/50 text-muted-foreground">
                      <tr>
                        <th className="px-6 py-3 font-medium">Order ID</th>
                        <th className="px-6 py-3 font-medium">Product</th>
                        <th className="px-6 py-3 font-medium">Status</th>
                        <th className="px-6 py-3 font-medium">Your Payout</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/20">
                      <tr className="hover:bg-muted/10">
                        <td className="px-6 py-4 font-medium">#ORD-9021</td>
                        <td className="px-6 py-4">Emerald Green Banarasi</td>
                        <td className="px-6 py-4"><span className="bg-green-500/10 text-green-600 px-2 py-1 rounded text-xs font-medium">Shipped by SilkArt</span></td>
                        <td className="px-6 py-4 font-medium">₹10,625</td>
                      </tr>
                      <tr className="hover:bg-muted/10">
                        <td className="px-6 py-4 font-medium">#ORD-8842</td>
                        <td className="px-6 py-4">Burgundy Zari Work</td>
                        <td className="px-6 py-4"><span className="bg-blue-500/10 text-blue-600 px-2 py-1 rounded text-xs font-medium">Processing</span></td>
                        <td className="px-6 py-4 font-medium">₹12,325</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {activeTab !== "overview" && (
            <div className="text-center py-20 text-muted-foreground bg-card rounded-xl border border-border/20">
              <Package className="h-12 w-12 mx-auto text-muted-foreground/30 mb-4" />
              <p>This module is currently in development.</p>
              <Button variant="link" onClick={() => setActiveTab("overview")}>Back to Overview</Button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
